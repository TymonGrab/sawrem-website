// "Sort & filter" panel that drops down from a page's filter bar.
// Used on the Projects and References pages. Needs i18n.js (t) loaded first.
//
// createToolbar(nav, { fields, onChange }) where each field is one of:
//   { type: 'search', key, placeholder: () => text }
//   { type: 'select', key, label: () => text, options: () => [{ value, label }] }   first option = default
//   { type: 'check',  key, label: () => text }
// onChange(state) runs whenever anything changes. Returns { state, render, setStatus }.

const TB_ICON = `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 5h9M16 5h1M3 10h3M10 10h7M3 15h7M14 15h3" stroke="currentColor" stroke-width="1.5" fill="none"/><circle cx="14" cy="5" r="2" stroke="currentColor" stroke-width="1.5" fill="none"/><circle cx="8" cy="10" r="2" stroke="currentColor" stroke-width="1.5" fill="none"/><circle cx="12" cy="15" r="2" stroke="currentColor" stroke-width="1.5" fill="none"/></svg>`;

function createToolbar(nav, { fields, onChange }) {
  const defaults = {};
  fields.forEach((f) => { defaults[f.key] = f.type === 'check' ? false : f.type === 'search' ? '' : f.options()[0].value; });
  const state = { ...defaults };
  let status = '';

  nav.insertAdjacentHTML('beforeend', `
    <button class="tb-toggle" type="button" aria-expanded="false" aria-controls="tb-panel"></button>
    <div class="tb-panel" id="tb-panel" data-lenis-prevent></div>`);
  const toggle = nav.querySelector('.tb-toggle');
  const panel = nav.querySelector('.tb-panel');

  const activeCount = () => fields.filter((f) => state[f.key] !== defaults[f.key]).length;

  function render() {
    const n = activeCount();
    toggle.innerHTML = `${TB_ICON}<span>${t('tb.button')}</span>${n ? `<b class="tb-badge">${n}</b>` : ''}`;
    panel.innerHTML = `
      <div class="tb-fields">
        ${fields.map((f) => {
          if (f.type === 'search') return `
            <label class="tb-field tb-search"><span>${t('tb.search')}</span>
              <input type="search" data-key="${f.key}" value="${state[f.key].replace(/"/g, '&quot;')}" placeholder="${f.placeholder()}" autocomplete="off"></label>`;
          if (f.type === 'select') return `
            <label class="tb-field"><span>${f.label()}</span>
              <select data-key="${f.key}">${f.options().map((o) =>
                `<option value="${o.value}"${o.value === state[f.key] ? ' selected' : ''}>${o.label}</option>`).join('')}</select></label>`;
          return `
            <label class="tb-check"><input type="checkbox" data-key="${f.key}"${state[f.key] ? ' checked' : ''}><i></i><span>${f.label()}</span></label>`;
        }).join('')}
      </div>
      <div class="tb-foot">
        <span class="tb-status" aria-live="polite">${status}</span>
        <button type="button" class="tb-clear"${activeCount() ? '' : ' disabled'}>${t('tb.clear')}</button>
      </div>`;
  }

  function changed() {
    // refresh the badge and the clear button without rebuilding inputs (keeps focus while typing)
    const n = activeCount();
    toggle.innerHTML = `${TB_ICON}<span>${t('tb.button')}</span>${n ? `<b class="tb-badge">${n}</b>` : ''}`;
    panel.querySelector('.tb-clear').disabled = !n;
    onChange(state);
  }

  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('tb-open');
    toggle.setAttribute('aria-expanded', open);
    if (open) setTimeout(() => panel.querySelector('input[type=search]')?.focus({ preventScroll: true }), 250);
  });
  panel.addEventListener('input', (e) => {
    const k = e.target.dataset.key; if (!k) return;
    state[k] = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    changed();
  });
  panel.addEventListener('click', (e) => {
    if (!e.target.closest('.tb-clear')) return;
    Object.assign(state, defaults);
    render(); onChange(state);
  });

  render();
  return {
    state,
    render,
    setStatus(text) { status = text; const s = panel.querySelector('.tb-status'); if (s) s.textContent = text; },
  };
}

// Case- and accent-insensitive "contains" for the search box (so "lodz" finds "Łódź")
function tbMatch(haystack, needle) {
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l');
  return !needle.trim() || norm(haystack).includes(norm(needle.trim()));
}
