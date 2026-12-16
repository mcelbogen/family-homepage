// Elbogen custom: stop dinner-plan changes from reverting.
// 1) The whole dinner plan used to be saved as one block, so a device showing an
//    older plan (iPad, phone, kitchen display) put the old dinners back whenever
//    it changed any day. Now only the days that actually changed are saved.
// 2) A device that was saving when an update arrived could miss that update and
//    keep showing (and later re-saving) an old copy. Now it re-reads after saving.
// 3) A failed save no longer overwrites the whole family with this device's copy.
// 4) Recipes merge one by one too (see mergeRecipes).
(function () {
  if (typeof saveToFirebase !== 'function') return;
  let _missedRemote = false;

  function applyRemoteDoc(doc, first) {
    if (!doc || !doc.exists) return;
    const remote = doc.data();
    SYNC_FIELDS.forEach(f => { if (remote[f] !== undefined) _lastSynced[f] = JSON.stringify(remote[f]); });
    const pick = src => JSON.stringify(SYNC_FIELDS.map(f => src[f]));
    if (pick(remote) !== pick(data)) {
      const blank = emptyData();
      SYNC_FIELDS.forEach(f => { data[f] = remote[f] || blank[f]; });
      persistLocal();
      applyBranding(); applyIntegrations();
      refreshCurrentView();
      if (fridgeOpen()) renderFridgeMode();
    } else if (first) refreshAfterFirstSnapshot();
  }

  async function catchUp() {
    if (!_missedRemote || savePending || !db || !familyCode) return;
    _missedRemote = false;
    try { const doc = await db.collection(FAMILIES).doc(familyCode).get({ source: 'server' }); if (!savePending) applyRemoteDoc(doc, false); else _missedRemote = true; }
    catch (e) { _missedRemote = true; }
  }

  startListeningNow = function () {
    if (unsubscribe) unsubscribe();
    unsubscribe = db.collection(FAMILIES).doc(familyCode).onSnapshot(doc => {
      _listenRetry = 0;
      if (!doc.exists) return;
      const first = !_snapshotSeen;
      _snapshotSeen = true;
      if (savePending) { _missedRemote = true; return; } // re-read once the save lands
      applyRemoteDoc(doc, first);
    }, err => {
      console.log('Listen error:', err);
      _listenRetry = Math.min((_listenRetry || 0) + 1, 6);
      setTimeout(() => { if (familyCode) startListening(); }, 2000 * Math.pow(2, _listenRetry));
    });
  };

  saveToFirebase = async function () {
    if (!firebaseReady || !familyCode || !db) return;
    await authReady();
    const docRef = db.collection(FAMILIES).doc(familyCode);
    const FV = firebase.firestore.FieldValue, FP = firebase.firestore.FieldPath;
    const args = [];
    let recipesChanged = false;
    SYNC_FIELDS.forEach(f => {
      const val = _syncFieldValue(f);
      const str = JSON.stringify(val);
      if (_lastSynced[f] === str) return;
      if (f === 'recipes' && _lastSynced[f]) { recipesChanged = true; return; }
      if (f === 'mealPlan' && _lastSynced[f]) {
        // Only the days that changed on this device
        let prev = {}; try { prev = JSON.parse(_lastSynced[f]) || {}; } catch (e) {}
        const keys = new Set([...Object.keys(prev), ...Object.keys(val)]);
        keys.forEach(k => {
          if (JSON.stringify(prev[k]) === JSON.stringify(val[k])) return;
          args.push(new FP('mealPlan', k), val[k] === undefined ? FV.delete() : val[k]);
        });
      } else {
        args.push(f, val);
      }
    });
    if (recipesChanged) {
      // 4) Recipes: merge only the recipes this device added, edited, or deleted into
      //    the latest server list, so an older copy on another device can't wipe them.
      try { await mergeRecipes(docRef, FV); }
      catch (e) {
        console.log('Recipe save failed:', e);
        if (!_saveFailToasted) { _saveFailToasted = true; toast("Couldn't save to the family database. Changes are kept on this device."); }
        return;
      }
    }
    if (!args.length) { _lastSynced.recipes = JSON.stringify(_syncFieldValue('recipes')); return; }
    args.push('updatedAt', FV.serverTimestamp());
    try {
      await docRef.update(...args);
    } catch (e) {
      if (e && e.code === 'not-found') {
        try {
          const full = {};
          SYNC_FIELDS.forEach(f => { full[f] = _syncFieldValue(f); });
          full.updatedAt = FV.serverTimestamp();
          await docRef.set(full);
        } catch (e2) { console.log('Save failed:', e2); }
      } else {
        console.log('Save failed:', e);
        if (!_saveFailToasted) { _saveFailToasted = true; toast("Couldn't save to the family database. Changes are kept on this device."); }
        return;
      }
    }
    SYNC_FIELDS.forEach(f => { _lastSynced[f] = JSON.stringify(_syncFieldValue(f)); });
  };

  async function mergeRecipes(docRef, FV) {
    let prev = []; try { prev = JSON.parse(_lastSynced.recipes) || []; } catch (e) {}
    const local = _syncFieldValue('recipes');
    const prevById = {}; prev.forEach(r => { if (r && r.id) prevById[r.id] = JSON.stringify(r); });
    const localIds = new Set(local.filter(r => r && r.id).map(r => r.id));
    const changed = local.filter(r => r && r.id && prevById[r.id] !== JSON.stringify(r));
    const deleted = new Set(Object.keys(prevById).filter(id => !localIds.has(id)));
    if (!changed.length && !deleted.size) return;
    await db.runTransaction(async tx => {
      const snap = await tx.get(docRef);
      const server = (snap.exists && Array.isArray(snap.data().recipes)) ? snap.data().recipes : [];
      const byId = {}; changed.forEach(r => { byId[r.id] = r; });
      const merged = server.filter(r => !(r && deleted.has(r.id))).map(r => (r && byId[r.id]) ? byId[r.id] : r);
      const have = new Set(merged.map(r => r && r.id));
      changed.forEach(r => { if (!have.has(r.id)) merged.push(r); });
      tx.update(docRef, { recipes: merged, updatedAt: FV.serverTimestamp() });
    });
  }

  persist = function () {
    persistLocal();
    savePending = true;
    if (saveTimer) clearTimeout(saveTimer);
    saveTimer = setTimeout(async () => {
      try { await saveToFirebase(); } finally { savePending = false; _missedRemote = true; catchUp(); }
    }, 600);
  };

  // Reopening the app: always pull the latest copy
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') { _missedRemote = true; catchUp(); }
  });

  // Swap in the fixed listener if the app already started one
  try { if (unsubscribe && familyCode && db) startListeningNow(); } catch (e) {}
})();
