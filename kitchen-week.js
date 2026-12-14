// Kitchen display: week lookahead in place of the kids' fun fact bar (Elbogen custom)
(function(){var s=document.createElement('style');s.textContent="#fridgeMode .fm-weekahead { background: none; border: none; padding: 0; border-radius: 0; }\n#fridgeMode .fm-weekahead h4 { color: var(--text-secondary); margin: 0 0 10px 4px; }\n#fridgeMode .fm-wk-grid { display: flex; gap: 14px; }\n#fridgeMode .fm-wk-day { flex: 1; min-width: 0; background: var(--surface); border: 1px solid var(--glass-border); border-radius: 16px; padding: 14px 12px; }\n#fridgeMode .fm-wk-next { border-color: var(--accent); }\n#fridgeMode .fm-wk-name { font-size: 15px; font-weight: 600; text-transform: uppercase; letter-spacing: .5px; color: var(--text-secondary); text-align: center; margin-bottom: 8px; }\n#fridgeMode .fm-wk-next .fm-wk-name { color: var(--accent); }\n#fridgeMode .fm-wk-ev { font-size: 15px; line-height: 1.3; margin-bottom: 6px; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }\n#fridgeMode .fm-wk-t { font-weight: 700; }\n#fridgeMode .fm-wk-none { font-size: 15px; color: var(--text-secondary); text-align: center; }\n#fridgeMode .fm-wk-more { font-size: 14px; color: var(--text-secondary); }\n";document.head.appendChild(s);})();
// Week lookahead strip (replaces the kids' fun fact bar on the kitchen display)
function renderFridgeWeekAhead() {
  const el = document.getElementById('fmFact'); if (!el) return;
  const DAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const cols = [];
  for (let i = 1; i <= 7; i++) {
    const d = new Date(); d.setHours(12,0,0,0); d.setDate(d.getDate() + i);
    const k = dateKey(d);
    const evs = (gcalEvents || []).filter(ev => (ev.start || '').substring(0, 10) === k)
      .sort((a, b) => (a.allDay === b.allDay ? (a.start > b.start ? 1 : -1) : (a.allDay ? -1 : 1)));
    const shown = evs.slice(0, 3).map(ev => {
      const t = ev.allDay ? '' : new Date(ev.start).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }).replace(':00', '').replace(' ', '').toLowerCase();
      const title = (ev.title || '').replace(/^Spirit Week:\s*/i, '').replace(/\s*\(.*?\)\s*$/, '');
      return `<div class="fm-wk-ev">${t ? '<span class="fm-wk-t">' + esc(t) + '</span> ' : ''}${esc(title)}</div>`;
    }).join('');
    const more = evs.length > 3 ? `<div class="fm-wk-more">+${evs.length - 3} more</div>` : '';
    cols.push(`<div class="fm-wk-day${i === 1 ? ' fm-wk-next' : ''}">
      <div class="fm-wk-name">${i === 1 ? 'Tomorrow' : DAYS[d.getDay()] + ' ' + d.getDate()}</div>
      ${shown || '<div class="fm-wk-none">—</div>'}${more}</div>`);
  }
  el.style.display = 'block';
  el.className = 'fm-fact fm-weekahead';
  el.innerHTML = `<h4>📅 The week ahead</h4><div class="fm-wk-grid">${cols.join('')}</div>`;
}

refreshFridgeFact = function () { renderFridgeWeekAhead(); };
try { if (typeof fridgeOpen === 'function' && fridgeOpen()) renderFridgeWeekAhead(); } catch (e) {}
