/* Pattern pages, component-page layout (Dec 17 night, owner): the pattern extras on top of component-page.js. Reads the page's spec
   (window.CATALYST_PAGE.page, data/patterns/<id>.js):
   - [data-pat-anatomy]  the anatomy picture without pins: page.anatomy.render(), or the row named page.anatomy.visual
   - [data-pat-dd="i"]   the picture of do / don't pair i: page.dd[i].render()
   - .d-pat-try iframe   the prototype follows the site's Dark / Light switch (the prototypes read ~light / ~dark in the address) */
(function () {
  const S = window.CATALYST_PAGE || {};
  const P = S.page || {};
  const h = React.createElement;
  class Boundary extends React.Component {
    constructor(p) { super(p); this.state = { error: null }; }
    static getDerivedStateFromError(error) { return { error }; }
    render() { return this.state.error ? h('p', { className: 'd-soft' }, 'This example could not be drawn here.') : this.props.children; }
  }
  const draw = (el, fn) => { if (el && fn) ReactDOM.createRoot(el).render(h(Boundary, null, fn())); };
  const rowFn = name => { for (const k of Object.keys(S.rows || {})) { const r = S.rows[k].find(x => x.name === name); if (r) return r.render; } return null; };

  // Anatomy: the picture, then a numbered mark at the start edge of each part (page.anatomy.marks: one selector per part, in list order;
  // a part without a selector, or not found, gets no mark).
  const A = P.anatomy || {};
  const an = document.querySelector('[data-pat-anatomy]');
  if (an) {
    const pic = document.createElement('div'); pic.className = 'd-pat-anat__pic'; an.appendChild(pic);
    draw(pic, A.render || rowFn(A.visual));
    const place = () => {
      an.querySelectorAll('.d-pat-mark').forEach(m => m.remove());
      const box = an.getBoundingClientRect(), rtl = getComputedStyle(an).direction === 'rtl';
      (A.marks || []).forEach((sel, i) => { // page.anatomy.edge: optional selector of the outer box the marks line up beside
        const el = sel && pic.querySelector(sel); if (!el) return;
        const r = el.getBoundingClientRect(); if (!r.width && !r.height) return;
        // marks line up just outside the start edge of page.anatomy.edge (the panel or card), else at the part's own start edge
        const edge = (A.edge && el.closest(A.edge)) || null, er = edge ? edge.getBoundingClientRect() : r, gap = edge ? 16 : 0; // gap: picture geometry
        const m = document.createElement('span'); m.className = 'd-pat-mark'; m.setAttribute('aria-hidden', 'true'); m.textContent = i + 1;
        m.style.insetInlineStart = (rtl ? box.right - er.right - gap : er.left - box.left - gap) + 'px';
        m.style.insetBlockStart = (r.top - box.top + Math.min(r.height, 40) / 2) + 'px';
        an.appendChild(m);
      });
    };
    setTimeout(place, 400);
    new ResizeObserver(() => place()).observe(an);
    window.addEventListener('docs-density', () => setTimeout(place, 120));
  }
  document.querySelectorAll('[data-pat-dd]').forEach(el => { const d = (P.dd || [])[+el.dataset.patDd]; draw(el, d && d.render); });

  // The prototype in Try it, in the site's theme. A query change reloads the frame (a hash change alone would not).
  const frame = document.querySelector('.d-pat-try iframe[data-proto]');
  if (frame) {
    const base = frame.dataset.proto;
    const themed = t => { const [u, hash = ''] = base.split('#'); return `${u}?theme=${t}#${hash.split('~')[0]}~${t}`; };
    const now = () => document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    let shown = null;
    const set = t => { if (t !== shown) { shown = t; frame.src = themed(t); } };
    set(now());
    window.addEventListener('docs-theme', e => set(e.detail === 'light' ? 'light' : 'dark'));
  }

  // All parts (owner Dec 18): each part shows its examples, live: its variants and states from data/pages/<slug>.js (the spec of its
  // old component page). Each spec sets window.CATALYST_PAGE, so it runs here with its own window.
  // A part whose example is wider than the picture column (a panel, a modal, a screen) gets full-width rows instead.
  const fitWide = host => setTimeout(() => { const box = host.querySelector('.cp-rows'); if (!box) return;
    if ([...box.querySelectorAll('.cp-row__visual')].some(v => v.scrollWidth > v.clientWidth + 4 || [...v.querySelectorAll('*')].some(e => e.getBoundingClientRect().right > v.getBoundingClientRect().right + 4))) box.classList.add('cp-rows--wide'); }, 600);
  const partHosts = [...document.querySelectorAll('[data-part-spec]')];
  const loadPart = async host => {
    try {
      const src = await (await fetch(`../data/pages/${host.dataset.partSpec}.js`)).text();
      const win = {}; new Function('window', src)(win);
      const T = win.CATALYST_PAGE || {}, R = T.rows || {};
      const rows = [].concat((R.variants || []).map(r => [r, false]), (R.sizes || []).map(r => [r, false]), (R.states || []).map(r => [r, true]));
      if (!rows.length && T.try) rows.push([{ name: 'Example', render: T.try.render, code: '' }, false]);
      host.innerHTML = '';
      if (!rows.length) return;
      draw(host, () => h('div', { className: 'cp-rows' }, rows.map(([r, st], k) => h('div', { key: k, className: 'cp-row' },
        h('div', { className: 'cp-row__visual', 'data-sample': '', inert: st ? '' : undefined }, h(Boundary, null, r.render())),
        h('div', { className: 'cp-row__text' },
          h('span', { className: 'cp-row__name' }, r.name, r.code ? ' ' : null, r.code ? h('code', null, r.code) : null),
          r.text ? h('p', null, r.text) : null)))));
      fitWide(host);
    } catch (e) { host.innerHTML = '<p class="d-softer">The examples could not be drawn here.</p>'; }
  };
  // A part with no spec of its own (a panel shown only in this pattern): the pattern's own examples that use it.
  document.querySelectorAll('[data-part-name]').forEach(async host => {
    let R = S.rows || {};
    const from = host.dataset.partFrom, here = (location.pathname.match(/([\w-]+)\.html$/) || [])[1];
    if (from && from !== here) { try { const win = {}; new Function('window', await (await fetch(`../data/patterns/${from}.js`)).text())(win); R = (win.CATALYST_PAGE || {}).rows || {}; } catch (e) { R = {}; } }
    const tag = 'IFS.' + host.dataset.partName;
    const rows = [].concat(...Object.keys(R).map(k => R[k])).filter(r => r.code && new RegExp(tag.replace('.', '\\.') + '\\b').test(r.code));
    if (!rows.length) return;
    draw(host, () => h('div', { className: 'cp-rows' }, rows.map((r, k) => h('div', { key: k, className: 'cp-row' },
      h('div', { className: 'cp-row__visual', 'data-sample': '' }, h(Boundary, null, r.render())),
      h('div', { className: 'cp-row__text' }, h('span', { className: 'cp-row__name' }, r.name), r.text ? h('p', null, r.text) : null)))));
    fitWide(host);
  });
  if (partHosts.length) { // every part, one after another once the page is up (a hidden tab or pane never reports what is on screen)
    const done = new Set(), once = x => { if (done.has(x)) return Promise.resolve(); done.add(x); return loadPart(x); };
    const hashPart = () => { const t = location.hash && document.getElementById(location.hash.slice(1)); const x = t && t.querySelector('[data-part-spec]'); if (x) once(x).then(() => t.scrollIntoView()); };
    hashPart(); window.addEventListener('hashchange', hashPart);
    setTimeout(async () => { for (const x of partHosts) { await once(x); await new Promise(r => setTimeout(r, 30)); } }, 400);
  }
})();
