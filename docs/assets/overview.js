/* Overview pages (owner Dec 11, option B): a small picture on every Components card (drawn live by the kit), a picture per Foundations tile,
   a sketch per Patterns tile. Decoration only: aria-hidden and inert; the card text carries the meaning. */
(() => {
  const h = React.createElement, which = document.body.dataset.overview;

  if (which === 'components') {
    class Boundary extends React.Component { constructor(p) { super(p); this.state = { bad: false }; } static getDerivedStateFromError() { return { bad: true }; } render() { return this.state.bad ? null : this.props.children; } }
    const I = IFS, w = (k, el) => h('div', { style: { inlineSize: k } }, el), n = () => {};
    const opts = [{ value: 'a', label: 'Option 1' }, { value: 'b', label: 'Option 2' }];
    const PIC = {
      Button: () => h(I.Button, { type: 'primary' }, 'Button'),
      LinkButton: () => h(I.LinkButton, null, 'Link'),
      IconButton: () => h(React.Fragment, null, h(I.IconButton, { icon: 'system-search', label: 'Search' }), h(I.IconButton, { icon: 'system-settings', label: 'Settings', type: 'secondary' })),
      SplitButton: () => h(I.SplitButton, { size: 'm', items: [{ label: 'Item 1' }] }, 'Split button'),
      MenuButton: () => h(I.Menu, { label: 'Menu button', trigger: h(I.Button, { type: 'secondary', iconRight: 'arrow-chevron-down' }, 'Menu button'), items: [{ label: 'Item 1' }, { label: 'Item 2' }] }), // the button-plus-menu pairing (no IFS.MenuButton)
      TextField: () => w('14rem', h(I.TextField, { label: 'Project name', defaultValue: 'Fleet renewal' })),
      NumberField: () => w('10rem', h(I.NumberField, { label: 'Budget', format: 'currency', currency: 'USD', defaultValue: 1200000 })),
      TextArea: () => w('11rem', h(I.TextArea, { label: 'Description', defaultValue: 'Replace 40 delivery vans with electric models.', rows: 2 })),
      PhoneField: () => w('14rem', h(I.PhoneField, { label: 'Phone' })),
      Select: () => w('12rem', h(I.Select, { label: 'Status', options: opts, defaultValue: 'a', clearable: false })),
      MultiSelect: () => w('14rem', h(I.MultiSelect, { label: 'Teams', options: opts, defaultValue: ['a', 'b'] })),
      Combobox: () => w('12rem', h(I.Combobox, { label: 'Owner', options: opts, defaultValue: 'a' })),
      DatePicker: () => w('12rem', h(I.DatePicker, { label: 'Start date' })),
      TimePicker: () => w('10rem', h(I.TimePicker, { label: 'Start time' })),
      Checkbox: () => h(I.Checkbox, { defaultChecked: true }, 'Checkbox'),
      Radio: () => h(I.Radio, { checked: true, onChange: n }, 'Radio'),
      Switch: () => h(I.Switch, { defaultChecked: true }, 'Switch'),
      SegmentedControl: () => h(I.SegmentedControl, { defaultValue: 'm', options: [{ value: 'd', label: 'Option 1' }, { value: 'm', label: 'Option 2' }, { value: 'y', label: 'Option 3' }] }),
      Slider: () => w('14rem', h(I.Slider, { label: 'Risk tolerance', defaultValue: 40 })),
      Chip: () => h(I.Chip, null, 'Chip 1'),
      ChipRow: () => h(I.ChipRow || 'div', null, h(I.Chip, null, 'Chip 1'), h(I.Chip, null, 'Chip 2')),
      Calendar: () => h(I.Calendar, null),
      IconPicker: () => w('12rem', h(I.IconPicker, { bare: true })),
      RequiredNote: () => h(I.RequiredNote),
      Search: () => w('14rem', h(I.Search, { placeholder: 'Search' })),
      SmartSearch: () => w('16rem', h(I.Search, { cooper: true, placeholder: 'Ask or search' })),
      // Owner Dec 16: the pages without a spec file (Card, RadarChart, HomeRowList) get their picture here too.
      Card: () => w('16rem', h(I.Card, { title: 'Fleet renewal', description: 'Replace 40 delivery vans with electric models.' })),
      RadarChart: () => w('18rem', h(I.RadarChart, { title: 'Project comparison', data: ['Cost', 'Risk', 'Benefit', 'Effort', 'Time'].map((label, i) => ({ label, a: [4, 2, 5, 3, 4][i], b: [3, 4, 3, 4, 2][i] })), series: [{ key: 'a', label: 'Fleet renewal' }, { key: 'b', label: 'Office upgrade' }], max: 5 })),
      HomeRowList: () => w('20rem', h(I.HomeRowList, { items: [{ id: 1, title: 'Fleet renewal', badge: 'In review', metrics: [{ value: '$1.2M', label: 'Budget' }] }, { id: 2, title: 'Office upgrade', metrics: [{ value: '$480K', label: 'Budget' }] }, { id: 3, title: 'Data platform', metrics: [{ value: '$2.1M', label: 'Budget' }] }] })),
    };
    /* Owner Dec 16: every card gets a picture. The hand-made ones above first; any other card shows its own page's "Try it" example
       (S.try.render in data/pages/<page>.js), loaded when the card comes near and one at a time (each spec sets window.CATALYST_PAGE). */
    const specUrl = li => { const a = li.querySelector('.d-comp__link'); const m = a && (a.getAttribute('href') || '').match(/^([a-z0-9-]+)\.html$/); return m ? `../data/pages/${m[1]}.js` : null; };
    let queue = Promise.resolve();
    const loadSpec = url => (queue = queue.then(() => new Promise(done => {
      delete window.CATALYST_PAGE;
      const sc = document.createElement('script'); sc.src = url;
      const t = setTimeout(() => done(null), 5000); // a missing or slow spec never holds up the cards after it
      sc.onload = () => { clearTimeout(t); const S = window.CATALYST_PAGE; delete window.CATALYST_PAGE; done(S); };
      sc.onerror = () => { clearTimeout(t); done(null); };
      document.head.append(sc);
    })));
    const pictureFor = el => {
      if (PIC[el.dataset.name]) return Promise.resolve(PIC[el.dataset.name]);
      const url = specUrl(el.closest('.d-comp'));
      return url ? loadSpec(url).then(S => (S && S.try && S.try.render ? () => S.try.render() : null)) : Promise.resolve(null);
    };
    const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; io.unobserve(e.target); const el = e.target;
      const slot = el.querySelector('.ov-pic__one'); pictureFor(el).then(Pic => { if (!Pic) { el.remove(); return; }
        // Owner Dec 16: draw it hidden, fit it to the card, then fade it in, so it never shows at full size first and then shrinks.
        slot.style.opacity = '0';
        ReactDOM.createRoot(slot).render(h(Boundary, null, h(Pic)));
        const fit = () => { const box = el.getBoundingClientRect(); if (slot.offsetWidth < 4) slot.style.inlineSize = `${box.width - 32}px`; /* full-width examples need a width to fill */ const w = slot.offsetWidth, ht = slot.offsetHeight; /* unscaled size */ if (w && ht) slot.style.transform = `scale(${Math.min(1, (box.width - 32) / w, (box.height - 24) / ht)})`; };
        let tries = 0;
        const show = () => { if (slot.offsetWidth < 1 && slot.offsetHeight < 1 && ++tries < 30) { requestAnimationFrame(show); return; } fit(); slot.style.opacity = ''; slot.classList.add('ov-pic__one--in'); setTimeout(fit, 400); /* charts settle their size a moment later */ };
        requestAnimationFrame(() => requestAnimationFrame(show)); });
    }), { rootMargin: '400px' });
    document.querySelectorAll('.d-comp').forEach(li => { if (!PIC[li.dataset.name] && !specUrl(li)) return; const pic = document.createElement('div'); pic.className = 'ov-pic ov-pic--center'; pic.dataset.name = li.dataset.name; pic.setAttribute('aria-hidden', 'true'); pic.inert = true;
      pic.innerHTML = '<div class="ov-pic__one" data-sample></div>'; li.querySelector('.d-comp__link').prepend(pic); io.observe(pic);
      pic.addEventListener('click', e => { if (!e.isTrusted) e.preventDefault(); }); /* a sample that clicks itself in code (RoleFilter) must not open the card's link; a real click still does */ });
  }

  const cat = n => `var(--color-data-viz-categorical-${n})`;
  if (which === 'foundations') {
    const pics = {
      'colour': `<div class="ov-pic ov-pic--center">${['--color-surface-primary', '--color-surface-raised', '--color-text', '--color-icon-success', '--color-icon-warning', '--color-icon-danger'].map(v => `<i class="ov-sw" style="background:var(${v}, ${cat(1)})"></i>`).join('')}</div>`,
      'typography': `<div class="ov-pic ov-pic--center"><span class="ov-aa">Aa</span><span class="ov-lines" style="inline-size:40%"><i></i><i style="inline-size:80%"></i><i style="inline-size:60%"></i></span></div>`,
      'layout': `<div class="ov-pic ov-pic--center"><div class="ov-cols">${'<i></i>'.repeat(6)}</div></div>`,
      'shape': `<div class="ov-pic ov-pic--center">${['--radius-control', '--radius-card', '--radius-pill, 999px'].map(r => `<i class="ov-shape" style="border-radius:var(${r})"></i>`).join('')}</div>`,
      'motion': `<div class="ov-pic ov-pic--center"><svg viewBox="0 0 120 60" width="55%" aria-hidden="true"><path d="M5 55 C 45 55, 55 5, 115 5" fill="none" stroke="var(--color-text)" stroke-width="2"/><circle cx="115" cy="5" r="4" fill="${cat(1)}"/></svg></div>`,
      'icons': `<div class="ov-pic ov-pic--center" data-icons></div>`,
      'interaction': `<div class="ov-pic ov-pic--center" data-interaction></div>`,
      'content': `<div class="ov-pic ov-pic--center"><span class="ov-chip">Save changes</span><span class="ov-chip" style="text-decoration:line-through;opacity:.6">SAVE CHANGES</span></div>`,
      'a11y': `<div class="ov-pic ov-pic--center"><span class="ov-chip">4.5 : 1</span><span class="ov-chip">3 : 1</span></div>`,
      'dataviz': `<div class="ov-pic ov-pic--center"><div class="ov-bars">${[60, 90, 45, 75, 30].map((v, i) => `<i style="block-size:${v}%;background:${cat(i * 2 + 1)}"></i>`).join('')}</div></div>`,
      'system': `<div class="ov-pic ov-pic--center"><span class="ov-chip">Dark</span><span class="ov-chip">Light</span><span class="ov-chip">Compact</span></div>`,
      'tokens': `<div class="ov-pic ov-pic--center"><span class="ov-chip">--color-text</span><span class="ov-chip">--space-300</span></div>`,
    };
    document.querySelectorAll('.d-tile').forEach(t => { const id = ((t.getAttribute('href') || t.dataset.href || '').match(/([a-z0-9-]+)\.html$/) || [])[1]; if (pics[id]) t.insertAdjacentHTML('afterbegin', pics[id]); });
    const ic = document.querySelector('[data-icons]'); if (ic && IFS.Icon) ReactDOM.createRoot(ic).render(h(React.Fragment, null, ['system-search', 'system-settings', 'arrow-bar-left', 'system-notification'].map(n => h(IFS.Icon, { key: n, name: n, size: 24 }))));
    const ix = document.querySelector('[data-interaction]'); if (ix) ReactDOM.createRoot(ix).render(h(React.Fragment, null, h(IFS.Button, { type: 'secondary', 'data-state': 'hover', tabIndex: -1 }, 'Hover'), h(IFS.Button, { type: 'secondary', 'data-state': 'focus', tabIndex: -1 }, 'Focus')));
  }

  if (which === 'patterns') {
    const wire = (cols, rows, cells) => `<div class="ov-pic" aria-hidden="true"><div class="ov-wire" style="grid-template-columns:${cols};grid-template-rows:${rows}">${cells}</div></div>`;
    const pics = {
      'app-shell': wire('1fr 4fr', '1fr 5fr', '<i class="ov-acc" style="grid-column:1/3"></i><i></i><i style="background:transparent"></i>'),
      'page-headers': wire('1fr', '2fr 1fr 4fr', '<i class="ov-acc"></i><i></i><i style="background:transparent"></i>'),
      'tables': wire('1fr', 'repeat(6,1fr)', '<i class="ov-acc"></i>' + '<i></i>'.repeat(5)),
      'explore': wire('3fr 1fr', '1fr 5fr', '<i style="grid-column:1/3"></i><i style="background:' + cat(5) + ';opacity:.35"></i><i></i>'),
      'cooper': wire('3fr 2fr', '1fr', '<i style="background:transparent"></i><i class="ov-acc"></i>'),
      // Dec 17: the other patterns (same wire style; tiles without a picture looked unfinished)
      'notifications': wire('3fr 2fr', 'repeat(4,1fr)', '<i style="background:transparent"></i><i class="ov-acc"></i><i style="background:transparent"></i><i></i><i style="background:transparent"></i><i></i><i style="background:transparent"></i><i style="background:transparent"></i>'),
      'global-search': wire('1fr 3fr 1fr', '1fr repeat(4,1fr)', '<i style="background:transparent"></i><i class="ov-acc"></i><i style="background:transparent"></i>' + '<i style="background:transparent"></i><i></i><i style="background:transparent"></i>'.repeat(4)),
      'forms': wire('1fr 2fr', 'repeat(5,1fr)', '<i class="ov-acc" style="grid-column:1/3"></i>' + '<i style="background:transparent"></i><i></i>'.repeat(4)),
      'documents': wire('1fr 1fr 1fr', '1fr 2fr 2fr', '<i class="ov-acc" style="grid-column:1/4"></i>' + '<i></i>'.repeat(6)),
      'activity': wire('3fr 2fr', 'repeat(5,1fr)', ('<i style="background:transparent"></i><i></i>').repeat(4) + '<i style="background:transparent"></i><i class="ov-acc"></i>'),
      'workflow': wire('repeat(4,1fr)', '1fr 4fr', '<i class="ov-acc"></i><i class="ov-acc"></i><i></i><i></i><i style="grid-column:1/5"></i>'),
      'comments': wire('3fr 1fr', '1fr 1fr 1fr', '<i style="grid-row:1/4"></i><i class="ov-acc"></i><i></i><i></i>'),
      'collaboration': wire('repeat(4,1fr)', '1fr 3fr', '<i class="ov-acc"></i><i class="ov-acc"></i><i class="ov-acc"></i><i style="background:transparent"></i><i style="grid-column:1/5"></i>'),
      'canvas': wire('1fr 1fr 1fr', '1fr 1fr 1fr', '<i class="ov-acc"></i><i style="background:transparent"></i><i></i><i style="background:transparent"></i><i></i><i style="background:transparent"></i><i></i><i style="background:transparent"></i><i class="ov-acc"></i>'),
      'widget-builder': wire('2fr 1fr', '1fr 1fr', '<i class="ov-acc"></i><i></i><i></i><i></i>'),
      'readiness-panel': wire('3fr 2fr', 'repeat(4,1fr)', ('<i style="background:transparent"></i><i></i>').repeat(1) + '<i style="background:transparent"></i><i class="ov-acc"></i>' + ('<i style="background:transparent"></i><i></i>').repeat(2)),
      'evidence-chain': wire('2fr 3fr', 'repeat(4,1fr)', '<i class="ov-acc"></i><i style="background:transparent"></i>' + ('<i></i><i style="background:transparent"></i>').repeat(3)),
    };
    document.querySelectorAll('.d-tile').forEach(t => { const id = ((t.getAttribute('href') || t.dataset.href || '').match(/([a-z0-9-]+)\.html$/) || [])[1]; if (pics[id]) t.insertAdjacentHTML('afterbegin', pics[id]); });
  }
})();
