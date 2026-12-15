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
"#fridgeMode .fm-dw-day { background: var(--bg); border-radius: 12px; padding: 7px 12px 8px; min-width: 0; }",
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
    const dish = dd
      ? (dd.mode === 'eatingout' ? '🍽️ ' : '🛵 ') + (dd.restaurant || (dd.mode === 'eatingout' ? 'Eating out' : 'DoorDash'))
      : (rec ? rec.name : '');
    html += `<div class="fm-dw-day"><div class="fm-dw-name">${DAYS[d.getDay()]}</div>
      <div class="fm-dw-dish">${dish ? esc(dish) : '<span class="fm-dw-none">—</span>'}</div></div>`;
  }
  return html;
}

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
