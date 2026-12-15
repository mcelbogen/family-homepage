// Kitchen display: fixed layout that always fits one landscape iPad screen (Elbogen custom)
// - No more rotating right column: Today + Add to grocery always shown
// - Slimmer tonight's-dinner card with Start cooking inline
// - "Dinners this week" always shown under tonight's dinner
(function(){var s=document.createElement('style');s.textContent=[
"#fridgeMode .fm-top { align-items: flex-end; }",
"#fridgeMode .fm-top-right { display: flex; flex-direction: column; align-items: flex-end; gap: 10px; }",
"#fridgeMode .fm-chiprow { display: flex; justify-content: flex-end; gap: 10px; flex-wrap: wrap; margin: 0 !important; }",
"#fridgeMode .fm-forecast { margin: 14px 0 12px; }",
"#fridgeMode .fm-weather-hero > svg, #fridgeMode .fm-weather-hero > img, #fridgeMode .fm-weather-hero > div:first-child:not(:last-child) { width: 72px !important; height: 72px !important; }",
"#fridgeMode .fm-wh-temp { font-size: 52px; }",
"#fridgeMode .fm-wh-cond { font-size: 17px; margin-top: 2px; }",
"#fridgeMode .fm-wh-hl { font-size: 15px; }",
"#fridgeMode .fm-grid { flex: 1 1 auto; min-height: 0; grid-template-columns: 1.55fr 1fr; grid-template-rows: minmax(0,1fr) auto; gap: 12px; }",
"#fridgeMode .fm-card { padding: 14px 20px; min-height: 0; overflow: hidden; }",
"#fridgeMode .fm-card h4 { margin-bottom: 8px; }",
"#fridgeMode .fm-dinner { grid-row: 1; grid-column: 1; display: grid; grid-template-columns: minmax(0,1fr) auto; column-gap: 20px; align-content: center; }",
"#fridgeMode .fm-dinner > * { grid-column: 1; }",
"#fridgeMode .fm-dinner .fm-dish { font-size: 32px; }",
"#fridgeMode .fm-dinner .fm-dish-sub, #fridgeMode .fm-dinner .fm-dish-meta { font-size: 16px; margin-top: 6px; }",
"#fridgeMode .fm-dinner .fm-cook-btn { grid-column: 2; grid-row: 1 / span 5; align-self: center; margin: 0; white-space: nowrap; }",
"#fridgeMode .fm-lay-today { grid-row: 1; grid-column: 2; }",
"#fridgeMode .fm-lay-today .fm-list { font-size: 18px; line-height: 1.5; }",
"#fridgeMode .fm-lay-today .fm-list > div { margin-bottom: 6px; }",
"#fridgeMode .fm-lay-grocery { grid-row: 2; grid-column: 2; justify-content: center; }",
"#fridgeMode .fm-lay-grocery .fm-add-row input { padding: 11px 14px; font-size: 18px; }",
"#fridgeMode .fm-lay-grocery .fm-grocery-recent { margin-top: 8px; }",
"#fridgeMode .fm-lay-grocery .fm-grocery-recent:empty, #fridgeMode .fm-lay-grocery .fm-grocery-recent:has(.fm-hint) { display: none; }",
"#fridgeMode .fm-lay-week { grid-row: 2; grid-column: 1; }",
"#fridgeMode .fm-dw-grid { display: grid; grid-template-columns: repeat(4, minmax(0,1fr)); gap: 10px; }",
"#fridgeMode .fm-dw-day { background: #f5ebe2; border: 1px solid #ecdccd; border-radius: 12px; padding: 7px 12px 8px; min-width: 0; }",
"#fridgeMode .fm-dw-tap { cursor: pointer; -webkit-tap-highlight-color: transparent; transition: transform .12s ease, background .12s ease; }",
"#fridgeMode .fm-dw-tap:active { transform: scale(.97); background: #f0dfd1; }",
"#fridgeMode .fm-dw-tag { font-size: 12px; font-weight: 600; color: var(--accent); margin-top: 3px; }",
"#fmRecipePop { display: none; position: fixed; inset: 0; z-index: 2700; background: rgba(40,30,20,.35); align-items: center; justify-content: center; padding: 30px; }",
"#fmRecipePop.open { display: flex; }",
"#fmRecipePop .rp-card { background: var(--bg); border-radius: 22px; width: min(760px, 100%); max-height: 100%; display: flex; flex-direction: column; box-shadow: 0 20px 60px rgba(0,0,0,.25); overflow: hidden; }",
"#fmRecipePop .rp-head { display: flex; align-items: flex-start; gap: 16px; padding: 22px 26px 14px; border-bottom: 1px solid var(--glass-border); }",
"#fmRecipePop .rp-day { font-size: 13px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; color: var(--accent); }",
"#fmRecipePop .rp-name { font-family: var(--serif); font-size: 30px; font-weight: 600; line-height: 1.15; margin-top: 4px; }",
"#fmRecipePop .rp-meta { font-size: 15px; color: var(--text-secondary); margin-top: 6px; }",
"#fmRecipePop .rp-x { margin-left: auto; background: none; border: none; font-size: 30px; line-height: 1; color: var(--text-secondary); padding: 4px 8px; }",
"#fmRecipePop .rp-body { overflow-y: auto; -webkit-overflow-scrolling: touch; padding: 16px 26px; display: grid; grid-template-columns: minmax(0,1fr) minmax(0,1.4fr); gap: 24px; }",
"#fmRecipePop h5 { font-size: 13px; text-transform: uppercase; letter-spacing: 1px; color: var(--text-secondary); margin: 0 0 8px; }",
"#fmRecipePop ul { margin: 0; padding-left: 18px; font-size: 16px; line-height: 1.5; }",
"#fmRecipePop ol { margin: 0; padding-left: 20px; font-size: 16px; line-height: 1.5; }",
"#fmRecipePop li { margin-bottom: 6px; }",
"#fmRecipePop .rp-foot { display: flex; gap: 12px; justify-content: flex-end; padding: 14px 26px 20px; border-top: 1px solid var(--glass-border); }",
"#fmRecipePop .rp-cook { background: var(--accent); color: #fff; border: none; border-radius: 999px; padding: 13px 24px; font-size: 17px; font-weight: 600; }",
"#fmRecipePop .rp-close { background: none; border: 1px solid var(--glass-border); border-radius: 999px; padding: 13px 22px; font-size: 16px; font-weight: 600; color: var(--text-secondary); }",
"@media (max-width: 700px) { #fmRecipePop .rp-body { grid-template-columns: 1fr; } }",
"#fridgeMode .fm-dw-name { font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: .5px; color: var(--text-secondary); }",
"#fridgeMode .fm-dw-dish { font-family: var(--serif); font-size: 16px; font-weight: 600; line-height: 1.2; margin-top: 4px; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }",
"#fridgeMode .fm-dw-none { color: var(--text-secondary); font-weight: 400; }",
"#fridgeMode .fm-fact { margin-top: 12px; }",
"@media (orientation: landscape) and (max-height: 900px) {",
"  #fridgeMode { padding: 18px 32px 20px; }",
"  #fridgeMode .fm-fc { padding: 12px 10px; }",
"  #fridgeMode .fm-fc > div[style*=\"margin:8px\"] { margin: 6px 0 !important; }",
"  #fridgeMode .fm-wk-day { padding: 9px 10px; }",
"  #fridgeMode .fm-wk-name { font-size: 13px; margin-bottom: 5px; }",
"  #fridgeMode .fm-wk-ev { font-size: 14px; margin-bottom: 4px; }",
"  #fridgeMode .fm-weekahead h4 { margin-bottom: 6px; }",
"}",
"@media (orientation: portrait), (max-width: 820px) {",
"  #fridgeMode .fm-grid { grid-template-columns: 1fr; grid-template-rows: none; }",
"  #fridgeMode .fm-dinner, #fridgeMode .fm-lay-today, #fridgeMode .fm-lay-grocery, #fridgeMode .fm-lay-week { grid-row: auto; grid-column: auto; }",
"  #fridgeMode .fm-dinner { min-height: 0; }",
"}"
].join("\n");document.head.appendChild(s);})();

function elbogenDinnersWeekHtml() {
  const DAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  let html = '';
  for (let i = 1; i <= 4; i++) {
    const d = new Date(); d.setHours(12,0,0,0); d.setDate(d.getDate() + i);
    const k = dateKey(d);
    const dayMeals = (data.mealPlan && data.mealPlan[k]) || [];
    const rec = dayMeals.length ? data.recipes.find(r => r.id === dayMeals[0].recipeId) : null;
    const dd = ((data.doordash || { orders: [] }).orders || []).find(o => o.date === k);
    let dish = '', tag = '', tap = '';
    if (dd) {
      dish = dd.restaurant || (dd.mode === 'eatingout' ? 'Eating out' : 'DoorDash');
      tag = dd.mode === 'eatingout' ? '🍽️ Eating out' : '🛵 DoorDash';
    } else if (rec) {
      dish = rec.name;
      tap = ` fm-dw-tap" onclick="elbogenShowMeal('${rec.id}','${k}')`;
    }
    html += `<div class="fm-dw-day${tap}"><div class="fm-dw-name">${DAYS[d.getDay()]}</div>
      <div class="fm-dw-dish">${dish ? esc(dish) : '<span class="fm-dw-none">—</span>'}</div>${tag ? '<div class="fm-dw-tag">' + tag + '</div>' : ''}</div>`;
  }
  return html;
}

function elbogenShowMeal(id, k) {
  const r = (data.recipes || []).find(x => x.id === id); if (!r) return;
  let pop = document.getElementById('fmRecipePop');
  if (!pop) {
    pop = document.createElement('div'); pop.id = 'fmRecipePop';
    pop.addEventListener('click', e => { if (e.target === pop) elbogenCloseMeal(); });
    document.body.appendChild(pop);
  }
  const d = new Date(k + 'T12:00:00');
  const dayLabel = d.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
  let mins = 0; try { mins = estimateCookMinutes(r) || 0; } catch (e) {}
  const meta = [r.cuisine ? esc(r.cuisine) : '', mins ? '⏱ ' + mins + ' min' : '', r.servings ? 'Serves ' + esc(r.servings) : ''].filter(Boolean).join(' · ');
  const ings = (r.ingredients || []).map(i => `<li>${esc((i.quantity ? i.quantity + ' ' : '') + (i.name || ''))}</li>`).join('');
  let steps = [];
  if ((r.notes || "").trim()) { try { steps = parseCookSteps(r) || []; } catch (e) {} }
  if (!steps.length && r.notes) steps = String(r.notes).split(/\n+/).filter(s => s.trim());
  const stepsHtml = steps.map(s => `<li>${esc(String(s).replace(/^\s*\d+[.)]\s*/, ''))}</li>`).join('');
  pop.innerHTML = `<div class="rp-card">
    <div class="rp-head"><div><div class="rp-day">${esc(dayLabel)}</div><div class="rp-name">${esc(r.name)}</div>${meta ? '<div class="rp-meta">' + meta + '</div>' : ''}</div>
      <button class="rp-x" onclick="elbogenCloseMeal()" aria-label="Close">&times;</button></div>
    <div class="rp-body">
      <div><h5>Ingredients</h5>${ings ? '<ul>' + ings + '</ul>' : '<div class="rp-meta">No ingredients saved</div>'}</div>
      <div><h5>Steps</h5>${stepsHtml ? '<ol>' + stepsHtml + '</ol>' : '<div class="rp-meta">No steps saved yet</div>'}</div>
    </div>
    <div class="rp-foot"><button class="rp-close" onclick="elbogenCloseMeal()">Close</button>
      <button class="rp-cook" onclick="elbogenCloseMeal();openCookMode('${r.id}')">👨‍🍳 Start cooking</button></div>
  </div>`;
  pop.classList.add('open');
}
function elbogenCloseMeal() { const p = document.getElementById('fmRecipePop'); if (p) p.classList.remove('open'); }

function elbogenKitchenLayout() {
  const fm = document.getElementById('fridgeMode'); if (!fm) return;
  // Buttons row moves up beside the weather
  const top = fm.querySelector('.fm-top');
  const hero = document.getElementById('fmWeatherHero');
  const chipRow = document.getElementById('fmAppChip') ? document.getElementById('fmAppChip').parentElement : null;
  if (top && hero && chipRow && !fm.querySelector('.fm-top-right')) {
    const right = document.createElement('div'); right.className = 'fm-top-right';
    hero.parentNode.insertBefore(right, hero);
    right.appendChild(hero);
    chipRow.classList.add('fm-chiprow');
    right.appendChild(chipRow);
  }
  // Fixed grid: dinner | today, dinners this week | grocery
  const grid = document.getElementById('fmGrid'); if (!grid) return;
  grid.querySelectorAll(':scope > .fm-card').forEach(c => {
    const h = (c.querySelector('h4') || {}).textContent || '';
    if (c.classList.contains('fm-dinner')) return;
    if (/^today/i.test(h)) c.classList.add('fm-lay-today');
    else if (/grocery/i.test(h)) c.classList.add('fm-lay-grocery');
    else if (/this week/i.test(h)) c.remove();
  });
  const wk = document.createElement('div');
  wk.className = 'fm-card fm-lay-week';
  wk.innerHTML = `<h4>Dinners this week</h4><div class="fm-dw-grid">${elbogenDinnersWeekHtml()}</div>`;
  grid.appendChild(wk);
}

(function () {
  if (typeof renderFridgeMode !== 'function') return;
  const orig = renderFridgeMode;
  renderFridgeMode = function () {
    try { _fmRotIdx = 0; _fmAnimateNext = false; } catch (e) {}
    orig.apply(this, arguments);
    try { elbogenKitchenLayout(); } catch (e) { console.warn('kitchen layout', e); }
  };
  rotateFridgeCards = function () {};
  try { if (document.getElementById('fridgeMode').classList.contains('open')) renderFridgeMode(); } catch (e) {}
})();
