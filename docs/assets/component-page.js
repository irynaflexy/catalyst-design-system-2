/* Component page template runtime, draft Dec 9 (Button first). Draws the live parts of a component page from its spec
   (window.CATALYST_PAGE, data/pages/<slug>.js). Everything is the real kit (IFS.*); the words stay in the HTML so the
   page reads and indexes without JavaScript.
   Pages without a spec use only the generic parts:
   - [data-cp-gallery-play]  the generic demo: the kit's gallery example in Dark and Light side by side, one of its rows at a time
   - [data-playground]      the playground: controls from spec.playground.controls, the component in Dark and Light side by side
   - [data-live="key"]       any live visual: spec.live[key]()
   - [data-states]           the states strip, with its own variant pick: spec.states
   - [data-anatomy]          the anatomy picture with numbered pins: spec.anatomy
   - [data-cp-dd]            Do / Don't pairs: spec.dd
   Tokens it uses: components.js reads them from the demo's Dark stage (DOCS.showTokensFrom). */
(function () {
  const { h, ROOT, byName } = window.DOCS;
  const S = window.CATALYST_PAGE || {};

  class Boundary extends React.Component {
    constructor(p) { super(p); this.state = { error: null }; }
    static getDerivedStateFromError(error) { return { error }; }
    render() { return this.state.error ? h('p', { className: 'd-soft' }, 'This example could not be drawn here.') : this.props.children; }
  }
  const draw = (el, node) => ReactDOM.createRoot(el).render(h(Boundary, null, node));
  const tokensFrom = el => { if (el && window.DOCS.showTokensFrom) setTimeout(() => window.DOCS.showTokensFrom(el), 80); };
  const THEMES = [['dark', 'Dark'], ['light', 'Light']];

  /* ---------- generic demo: the gallery example, one row at a time ---------- */
  // Rows of the example; a row of only labels is a column header (matrix examples): it always shows and is not picked.
  const allRows = el => el ? [...el.querySelectorAll('.g-row')].filter(r => !r.parentElement.closest('.g-row')) : [];
  const isHead = r => [...r.children].every(k => k.classList.contains('g-label'));
  const topRows = el => allRows(el).filter(r => !isHead(r));
  const nameOf = (r, i) => { const t = (r.querySelector(':scope > .g-label') || {}).textContent || ''; const s = t.trim(); return s ? s.charAt(0).toUpperCase() + s.slice(1) : `Example ${i + 1}`; };
  function GalleryPlay({ entry, name }) {
    const dark = React.useRef(null), light = React.useRef(null);
    const [rows, setRows] = React.useState([]);
    const [pick, setPick] = React.useState('0');
    const [matrix, setMatrix] = React.useState(false);
    const [stacked, setStacked] = React.useState(false);
    React.useEffect(() => {
      const t = setTimeout(() => {
        const el = dark.current;
        setRows(topRows(el).map(nameOf));
        const m = allRows(el).some(isHead);
        setMatrix(m);
        if (m) setStacked(true); // a grid of columns needs the full width
        tokensFrom(el);
      }, 60);
      return () => clearTimeout(t);
    }, []);
    // Too wide for half the column (tables, charts, headers): Dark above Light, each full width.
    React.useLayoutEffect(() => { const el = dark.current; if (el && !stacked && el.scrollWidth > el.clientWidth + 2) setStacked(true); }, [pick, rows]);
    React.useEffect(() => {
      [dark.current, light.current].forEach(el => topRows(el).forEach((r, i) => { r.style.display = rows.length > 1 && String(i) !== pick ? 'none' : ''; }));
    }, [pick, rows]);
    const options = rows.map((label, i) => ({ value: String(i), label }));
    const short = rows.length <= 5 && rows.join('').length <= 64;
    return h('div', { className: 'cp-play' + (rows.length > 1 && !matrix ? ' cp-play--picked' : '') + (matrix ? ' cp-play--matrix' : '') },
      rows.length > 1 ? h('div', { className: 'cp-play__controls' },
        h('div', { className: 'cp-play__control' },
          h('span', { className: 'cp-label', id: 'pg-row' }, 'Show'),
          short ? h(IFS.SegmentedControl, { size: 's', value: pick, 'aria-labelledby': 'pg-row', onChange: setPick, options })
            : h('div', { className: 'cp-play__select' }, h(IFS.Select, { clearable: false, value: pick, onChange: v => setPick(String(v)), options, 'aria-labelledby': 'pg-row' })))) : null,
      h('div', { className: 'cp-play__pair' + (stacked ? ' cp-play__pair--stacked' : '') }, THEMES.map(([t, label]) =>
        h('div', { key: t, className: 'cp-play__col' },
          h('span', { className: 'cp-label' }, label),
          h('div', { ref: t === 'dark' ? dark : light, className: 'cp-stage cp-play__stage cp-play__stage--gallery', 'data-theme': t, 'data-sample': '', role: 'region', 'aria-label': `${name} demo, ${label}` },
            h(Boundary, null, h(entry.render)))))));
  }
  const gp = document.querySelector('[data-cp-gallery-play]');
  const gEntry = gp && ((window.CATALYST_GALLERY || {})[gp.dataset.gallery] || [])[+gp.dataset.index];
  if (gEntry) { gp.innerHTML = ''; draw(gp, h(GalleryPlay, { entry: gEntry, name: gp.dataset.name })); }

  /* ---------- Try it controls from the rows (owner Dec 17: every page lets you try each variant, size and state) ----------
     Each row draws the real kit; Try it finds the component's element in the picked rows, merges what each row changes
     (variant, then size, then state) into the Try it example, and draws that. A row drawn some other way shows on its own. */
  const KIT = new Set(Object.values(IFS).filter(v => typeof v === 'function' || (v && typeof v === 'object' && v.$$typeof)));
  const firstKit = (n, depth) => {
    if (!n || typeof n !== 'object' || (depth || 0) > 12) return null;
    if (Array.isArray(n)) { for (const c of n) { const f = firstKit(c, (depth || 0) + 1); if (f) return f; } return null; }
    if (KIT.has(n.type)) return n.type;
    return n.props ? firstKit(n.props.children, (depth || 0) + 1) : null;
  };
  // the page's component; a page named after a part (Radio → RadioGroup) uses the first kit component in its example
  const hasType = (n, t, d) => { if (!n || typeof n !== 'object' || (d || 0) > 12) return false; if (Array.isArray(n)) return n.some(c => hasType(c, t, (d || 0) + 1)); return n.type === t || (n.props ? hasType(n.props.children, t, (d || 0) + 1) : false); };
  let target = IFS[S.name];
  try { const ex = S.try && S.try.render(); if (ex && !(target && hasType(ex, target))) target = firstKit(ex) || target; } catch (e) { /* keep */ }
  const findEl = (n, depth) => {
    if (!n || typeof n !== 'object' || (depth || 0) > 12) return null;
    if (Array.isArray(n)) { for (const c of n) { const f = findEl(c, (depth || 0) + 1); if (f) return f; } return null; }
    if (n.type === target) return n;
    return n.props ? findEl(n.props.children, (depth || 0) + 1) : null;
  };
  const swapEl = (n, props) => {
    if (!n || typeof n !== 'object') return n;
    if (Array.isArray(n)) return n.map(c => swapEl(c, props));
    if (n.type === target) return h(target, Object.assign({ key: n.key }, props));
    if (!n.props || n.props.children == null) return n;
    return React.cloneElement(n, null, ...[].concat(swapEl(n.props.children, props)));
  };
  const same = (a, b) => { if (typeof a === 'function' || typeof b === 'function') return a === b || (typeof a === 'function' && typeof b === 'function'); try { return JSON.stringify(a) === JSON.stringify(b); } catch (e) { return a === b; } };
  const safe = f => { try { return f(); } catch (e) { return null; } };
  const GROUPS = [['variants', 'Variant'], ['sizes', 'Size'], ['states', 'State']];
  const tryGroups = () => {
    if (!S.try || !S.rows) return [];
    // no kit component to merge into (a page's own example): each pick shows that row as it is
    const base = target ? findEl(safe(S.try.render)) : null;
    return GROUPS.map(([k, label]) => {
      const rows = (S.rows[k] || []).filter(r => r.render);
      if (rows.length < 2) return null;
      const opts = rows.map((r, i) => {
        const el = base ? findEl(safe(r.render)) : null;
        const delta = {};
        if (el) for (const [pk, pv] of Object.entries(el.props)) if (pk !== 'key' && !same(pv, base.props[pk])) delta[pk] = pv;
        return { value: String(i), label: r.name, row: r, el, delta };
      });
      // the row the example already is: no change from it, else Default / Rest / M, else the first
      const quiet = opts.find(o => o.el && !Object.keys(o.delta).length) || opts.find(o => /^(default|rest|m|medium)$/i.test(o.label)) || opts[0];
      return { k, label, opts, start: quiet.value };
    }).filter(Boolean);
  };
  const attrName = c => (c.match(/^\s*([\w-]+)/) || [])[1];
  const tryCode = (picked) => {
    let code = S.try.code || '';
    picked.forEach(o => {
      if (!o.row.code || o.start) return;
      const n = attrName(o.row.code);
      if (n && !/[\[{(…]/.test(n)) code = code.replace(new RegExp('\\s' + n + '(=("[^"]*"|\\{[^}]*\\}))?(?=[\\s/>])'), '');
      code = code.replace(/(<IFS\.\w+)/, '$1 ' + o.row.code);
    });
    return code;
  };

  /* ---------- An open list that stays put (owner Dec 17) ----------
     A row drawn open (defaultOpen) keeps its list right under its own field, never flipped above it, hidden while the field is
     scrolled out of view, and opens again if a click elsewhere closed it: the open look never moves or disappears. */
  function StayOpen({ children }) {
    const ref = React.useRef(null);
    const [k, setK] = React.useState(0);
    React.useEffect(() => {
      let raf = 0, reopen = 0, alive = true, seenOpen = false;
      const tick = () => {
        if (!alive) return;
        const root = ref.current;
        const trig = root && (root.querySelector('[aria-expanded="true"]') || root.querySelector('[aria-expanded]'));
        if (trig && trig.getAttribute('aria-expanded') === 'true') seenOpen = true;
        if (trig) {
          const id = trig.getAttribute('aria-controls');
          const list = id && document.getElementById(id);
          const fl = list && list.closest('.ifs-floating');
          if (fl) {
            const r = (trig.closest('.ifs-field, .ifs-select, .ifs-combobox, .ifs-date-picker') || trig).getBoundingClientRect();
            const box = root.closest('.cp-row__visual, .cp-play__stage') || root;
            const b = box.getBoundingClientRect();
            fl.dataset.pinned = '';
            fl.style.setProperty('--pin-top', (r.bottom + 4) + 'px');
            fl.toggleAttribute('data-pin-hidden', r.bottom < 56 || r.bottom > window.innerHeight || b.bottom < 56);
          } else if (seenOpen && trig.getAttribute('aria-expanded') === 'false' && !reopen) {
            reopen = setTimeout(() => { reopen = 0; if (alive) setK(x => x + 1); }, 500);
          }
        }
      };
      // a timer, not animation frames: frames stop in a hidden pane; one resize makes the kit place a list it has not placed yet
      raf = setInterval(tick, 60); setTimeout(() => window.dispatchEvent(new Event('resize')), 50);
      const onScroll = () => tick(); window.addEventListener('scroll', onScroll, true);
      return () => { alive = false; clearInterval(raf); clearTimeout(reopen); window.removeEventListener('scroll', onScroll, true); };
    }, [k]);
    return h('div', { ref, className: 'cp-stay-open' }, h(React.Fragment, { key: k }, children));
  }
  const opensList = r => { try { return /defaultOpen\s*:\s*true/.test(String(r.render)); } catch (e) { return false; } };
  const rowPic = r => opensList(r) ? h(StayOpen, null, r.render()) : r.render();

  /* ---------- playground ---------- */
  function Playground() {
    const P = S.playground;
    const [v, setV] = React.useState(Object.fromEntries(P.controls.map(c => [c.prop, c.default])));
    const [log, setLog] = React.useState('');
    const set = (k, val) => setV(o => ({ ...o, [k]: val }));
    const onAction = text => { setLog(text); IFS.announce && IFS.announce(text); };
    const seg = P.controls.filter(c => c.kind === 'segmented');
    const sw = P.controls.filter(c => c.kind === 'switch');
    const code = P.code(v);
    const darkStage = React.useRef(null);
    React.useEffect(() => { tokensFrom(darkStage.current); }, []);
    // owner Dec 17: every Try it lets you pick each state too; a playground without a State control gets one from the State rows
    const stG = React.useMemo(() => {
      const rows = ((S.rows || {}).states || []).filter(r => r.render);
      if (rows.length < 2 || /^(Button|LinkButton|SplitButton|MenuButton)$/.test(S.name) || P.controls.some(c => /state/i.test(c.label))) return null;
      const els = rows.map(r => findEl(safe(r.render)));
      const si = Math.max(0, rows.findIndex(r => /^(rest|default|enabled|closed|idle)$/i.test(r.name)));
      const opts = rows.map((r, i) => { const delta = {}; const el = els[i], b = els[si];
        if (el && b) for (const [k, val] of Object.entries(el.props)) if (k !== 'key' && !same(val, b.props[k])) delta[k] = val;
        if (el && b) for (const k of Object.keys(b.props)) if (!(k in el.props) && k !== 'key' && k !== 'children') delta[k] = undefined;
        return { value: String(i), label: r.name, row: r, el, delta }; });
      return { opts, start: String(si) };
    }, []);
    const [st, setSt] = React.useState(stG ? stG.start : null);
    const stPick = stG && st !== stG.start ? stG.opts.find(o => o.value === st) : null;
    const drawn = () => {
      const out = P.render(v, onAction);
      if (!stPick) return out;
      if (!stPick.el || !findEl(out)) return stPick.row.render();
      return swapEl(out, Object.assign({}, findEl(out).props, stPick.delta));
    };
    return h('div', { className: 'cp-play' },
      h('div', { className: 'cp-play__controls' },
        seg.map(c => h('div', { key: c.prop, className: 'cp-play__control' },
          h('span', { className: 'cp-label', id: 'pg-' + c.prop }, c.label),
          h(IFS.SegmentedControl, { size: 's', value: v[c.prop], 'aria-labelledby': 'pg-' + c.prop,
            onChange: val => set(c.prop, val), options: c.options }))),
        stG ? h('div', { className: 'cp-play__control' }, h('span', { className: 'cp-label', id: 'pg-state' }, 'State'),
          stG.opts.length <= 5 && stG.opts.every(o => o.label.length <= 14)
            ? h(IFS.SegmentedControl, { size: 's', value: st, 'aria-labelledby': 'pg-state', onChange: x => setSt(String(x)), options: stG.opts.map(o => ({ value: o.value, label: o.label })) })
            : h('div', { className: 'cp-play__select' }, h(IFS.Select, { clearable: false, value: st, 'aria-labelledby': 'pg-state', onChange: x => setSt(String(x)), options: stG.opts.map(o => ({ value: o.value, label: o.label })) }))) : null,
        h('div', { className: 'cp-play__switches' }, sw.map(c => h(IFS.Switch, { key: c.prop, checked: !!v[c.prop], onChange: val => set(c.prop, !!val) }, c.label)))),
      h('div', { className: 'cp-play__pair' }, [['dark', 'Dark'], ['light', 'Light']].map(([t, label]) =>
        h('div', { key: t, className: 'cp-play__col' },
          h('span', { className: 'cp-label' }, label),
          h('div', { ref: t === 'dark' ? darkStage : null, className: 'cp-stage cp-play__stage', 'data-theme': t, 'data-sample': '', role: 'region', 'aria-label': `${S.name} playground, ${label}` },
            h(Boundary, { key: JSON.stringify(v) + st }, drawn()))))),
      h('div', { className: 'cp-play__foot' },
        h('div', { className: 'cp-play__code' }, h('code', null, code), h(window.DOCS.CopyButton, { text: code, label: 'Copy code' })),
        h('span', { className: 'cp-play__log', 'aria-hidden': 'true' }, log)));
  }
  const pg = document.querySelector('[data-playground]');
  if (pg && S.playground) draw(pg, h(Playground));

  /* ---------- Try it without controls (Dec 11): one example, Dark and Light side by side, with its code ---------- */
  function TryPair() {
    const darkStage = React.useRef(null);
    const groups = React.useMemo(tryGroups, []);
    const [pick, setPick] = React.useState(() => Object.fromEntries(groups.map(g => [g.k, g.start])));
    const [last, setLast] = React.useState(null);
    React.useEffect(() => { tokensFrom(darkStage.current); }, []);
    const picked = groups.map(g => Object.assign({}, g.opts.find(o => o.value === pick[g.k]), { start: pick[g.k] === g.start }));
    const lone = picked.find(o => !o.start && !o.el);
    const drawn = () => {
      if (!groups.length || picked.every(o => o.start)) return S.try.render();
      if (lone) { const l = picked.find(o => o.row === (last || lone.row)) || lone; return rowPic(l.row); }
      const tree = S.try.render();
      const base = findEl(tree);
      if (!base) return tree;
      const props = Object.assign({}, base.props, ...picked.filter(o => !o.start).map(o => o.delta));
      const out = swapEl(tree, props);
      return props.defaultOpen ? h(StayOpen, null, out) : out;
    };
    const code = groups.length ? (lone ? (lone.row.code ? (S.try.code || '').replace(/(<IFS\.\w+)/, '$1 ' + lone.row.code) : S.try.code || '') : tryCode(picked)) : (S.try.code || '');
    return h('div', { className: 'cp-play' },
      groups.length ? h('div', { className: 'cp-play__controls' }, groups.map(g => h('div', { key: g.k, className: 'cp-play__control' },
        h('span', { className: 'cp-label', id: 'tp-' + g.k }, g.label),
        g.opts.length <= 5 && g.opts.every(o => o.label.length <= 14)
          ? h(IFS.SegmentedControl, { size: 's', value: pick[g.k], 'aria-labelledby': 'tp-' + g.k, onChange: v => { setPick(o => ({ ...o, [g.k]: String(v) })); setLast(g.opts.find(o => o.value === String(v)).row); }, options: g.opts.map(o => ({ value: o.value, label: o.label })) })
          : h('div', { className: 'cp-play__select' }, h(IFS.Select, { clearable: false, value: pick[g.k], 'aria-labelledby': 'tp-' + g.k, onChange: v => { setPick(o => ({ ...o, [g.k]: String(v) })); setLast(g.opts.find(o => o.value === String(v)).row); }, options: g.opts.map(o => ({ value: o.value, label: o.label })) }))))) : null,
      h('div', { className: 'cp-play__pair' + (S.try.wide ? ' cp-play__pair--stacked' : '') }, THEMES.map(([t, label]) =>
        h('div', { key: t, className: 'cp-play__col' },
          h('span', { className: 'cp-label' }, label),
          h('div', { ref: t === 'dark' ? darkStage : null, className: 'cp-stage cp-play__stage', 'data-theme': t, 'data-sample': '', role: 'region', 'aria-label': `${S.name} example, ${label}` },
            h(Boundary, { key: JSON.stringify(pick) }, drawn()))))),
      code ? h('div', { className: 'cp-play__foot' }, h('div', { className: 'cp-play__code' }, h('code', null, code), h(window.DOCS.CopyButton, { text: code, label: 'Copy code' }))) : null);
  }
  const tp = document.querySelector('[data-spec-try]');
  if (tp && S.try) draw(tp, h(TryPair));

  /* ---------- Code tab from the spec (Dec 11): the example in Try it, then each row's prop ---------- */
  const sc = document.querySelector('[data-spec-code]');
  if (sc && S.try) {
    const lists = [['Variants', 'variants'], ['Sizes', 'sizes'], ['States', 'states']].map(([t, k]) => [t, ((S.rows || {})[k] || []).filter(r => r.code)]).filter(x => x[1].length);
    draw(sc, h(React.Fragment, null,
      h('div', { className: 'cp-play__code' }, h('code', null, S.try.code || ''), h(window.DOCS.CopyButton, { text: S.try.code || '', label: 'Copy code' })),
      lists.map(([t, rows]) => h(React.Fragment, { key: t }, h('h3', null, t),
        h('ul', null, rows.map(r => h('li', { key: r.name }, h('b', null, r.name), ' ', h('code', null, r.code))))))));
  }

  // A row is its picture, then its words; spec rowsTextFirst: true puts the words first, on screen and in reading order.
  const rowParts = (visual, text) => S.rowsTextFirst ? [text, visual] : [visual, text];

  /* ---------- a part from the spec (Dec 11): one named example ---------- */
  document.querySelectorAll('[data-spec-part]').forEach(host => {
    const r = (S.parts || {})[host.dataset.specPart];
    if (!r) return;
    draw(host, h('div', { className: 'cp-rows' + (S.rowsWide ? ' cp-rows--wide' : '') }, h('div', { className: 'cp-row' },
      ...rowParts(
        h('div', { className: 'cp-row__visual', 'data-sample': '' }, h(Boundary, null, rowPic(r))),
        h('div', { className: 'cp-row__text' },
          h('span', { className: 'cp-row__name' }, r.name || host.dataset.specPart, r.code ? ' ' : null, r.code ? h('code', null, r.code) : null),
          r.text ? h('p', null, r.text) : null)))));
  });

  /* ---------- Variants / Sizes / States rows from the spec (Dec 11): each row named, with its prop and one line ---------- */
  document.querySelectorAll('[data-spec-rows]').forEach(host => {
    const rows = (S.rows || {})[host.dataset.specRows] || [];
    draw(host, h('div', { className: 'cp-rows' + (S.rowsWide ? ' cp-rows--wide' : '') }, rows.map(r => h('div', { key: r.name, className: 'cp-row' },
      ...rowParts(
        h('div', { className: 'cp-row__visual', 'data-sample': '', inert: host.dataset.specRows === 'states' ? '' : undefined }, h(Boundary, null, rowPic(r))),
        h('div', { className: 'cp-row__text' },
          h('span', { className: 'cp-row__name' }, r.name, r.code ? ' ' : null, r.code ? h('code', null, r.code) : null),
          r.text ? h('p', null, r.text) : null))))));
  });

  /* ---------- live visuals ---------- */
  // fam-* keys: the button family table every button page shares (assets/button-family.js, Dec 10).
  const LIVE = Object.assign({}, window.CATALYST_FAMILY_LIVE || {}, S.live || {});
  document.querySelectorAll('[data-live]').forEach(el => {
    const f = LIVE[el.dataset.live];
    if (f) { el.innerHTML = ''; draw(el, f()); }
  });

  // Small kit icons in headings (When to use / When not to use)
  document.querySelectorAll('[data-live-icon]').forEach(el => draw(el, h(IFS.Icon, { name: el.dataset.liveIcon === 'yes' ? 'status-success-filled' : 'status-error-filled', size: 16 })));

  /* ---------- states strip ---------- */
  function States() {
    const st = S.states;
    const [t, setT] = React.useState(st.default);
    // Dec 10: States is its own section (its h2 is in the page); the strip keeps its own variant pick.
    return h(React.Fragment, null,
      st.variants && st.variants.length > 1 ? h('div', { className: 'cp-sub-head' },
        h('span', { className: 'cp-label', id: 'states-of' }, 'Show the states of'),
        h(IFS.SegmentedControl, { size: 's', value: t, onChange: setT, 'aria-labelledby': 'states-of', options: st.variants })) : null,
      h('div', { className: 'cp-states', 'data-sample': '' }, st.items.map(s => h('div', { key: s.name, className: 'cp-state' },
        h('div', { className: 'cp-state__visual', inert: '' }, h(Boundary, null, s.render(t))),
        h('div', { className: 'cp-state__text' }, h('b', null, s.name), h('span', null, s.text))))));
  }
  const stHost = document.querySelector('[data-states]');
  if (stHost && S.states) draw(stHost, h(States));

  /* ---------- anatomy: pins measured from the real parts ---------- */
  const an = document.querySelector('[data-anatomy]');
  if (an && S.anatomy) {
    const zoom = document.createElement('div');
    zoom.className = 'cp-anat__zoom';
    an.appendChild(zoom);
    draw(zoom, S.anatomy.render());
    const place = () => {
      an.querySelectorAll('.cp-anat__pin').forEach(p => p.remove());
      const box = an.getBoundingClientRect();
      const rtl = getComputedStyle(an).direction === 'rtl';
      const gap = 32; // pin line length: picture geometry, not a token
      const whole = an.querySelector(S.anatomy.parts[0].selector);
      const top = whole ? whole.getBoundingClientRect().top - gap : 0; // every pin above the component sits on one line
      S.anatomy.parts.forEach((part, i) => {
        const el = an.querySelector(part.selector);
        if (!el) return;
        const r = el.getBoundingClientRect();
        const x = part.at === 'start' ? (rtl ? r.right - 12 : r.left + 12) : r.left + r.width / 2;
        const pin = document.createElement('span');
        pin.className = 'cp-anat__pin' + (part.below ? ' cp-anat__pin--below' : '');
        pin.innerHTML = `<b aria-hidden="true">${i + 1}</b><i></i>`;
        pin.style.insetInlineStart = (rtl ? box.right - x : x - box.left) + 'px';
        if (part.below) { pin.style.insetBlockStart = (r.bottom - box.top) + 'px'; pin.style.blockSize = gap + 'px'; }
        else { pin.style.insetBlockStart = (top - box.top) + 'px'; pin.style.blockSize = (r.top - top) + 'px'; }
        an.appendChild(pin);
      });
    };
    requestAnimationFrame(() => setTimeout(place, 80));
    new ResizeObserver(() => place()).observe(an);
    window.addEventListener('docs-density', () => setTimeout(place, 80));
  }

  /* ---------- kit anatomy (Dec 10): charts and chat panels, pinned on the kit's own render ----------
     data-kit-anatomy = { root, parts: [{ name, sel, own }] } (gen-components.mjs KIT_ANATOMY). The main picture is the root (card or
     panel) of the gallery example with the most parts; each own part (the tooltip, the loading and empty states) gets its own
     picture. Parts the component doesn't have leave the list, and the rest are numbered in order. */
  const ka = document.querySelector('[data-kit-anatomy]');
  const kaEntry = ka && ((window.CATALYST_GALLERY || {})[ka.dataset.gallery] || [])[+ka.dataset.index];
  if (kaEntry) {
    const spec = JSON.parse(ka.dataset.kitAnatomy);
    const list = ka.parentElement.querySelector('.cp-anat__list');
    const wait = ms => new Promise(r => setTimeout(r, ms));
    // Keep one element of the render: hide its siblings at every level up to the picture.
    const isolate = (pic, keep) => { for (let n = keep; n && n !== pic && n.parentElement; n = n.parentElement) [...n.parentElement.children].forEach(x => { if (x !== n) x.style.display = 'none'; }); };
    const picture = async () => {
      const pic = document.createElement('div');
      pic.className = 'cp-stage cp-anat__kit';
      pic.setAttribute('data-sample', '');
      pic.inert = true;
      ka.appendChild(pic);
      const host = document.createElement('div');
      pic.appendChild(host);
      draw(host, h(kaEntry.render));
      await wait(300);
      return pic;
    };
    const pinIn = (pic, root, items) => { // items: [{ el, n }]
      pic.querySelectorAll(':scope > .cp-anat__pin').forEach(p => p.remove());
      const box = pic.getBoundingClientRect(), rtl = getComputedStyle(pic).direction === 'rtl';
      const gap = 32, apart = 28; // pin line length and the least distance between two pins: picture geometry, not tokens
      const top = root.getBoundingClientRect().top - gap;
      const xs = [];
      items.forEach(({ el, n }) => {
        const r = el.getBoundingClientRect();
        if (!r.width && !r.height) return;
        let x = r.left + r.width / 2; // the middle of the part; pins that would touch move apart
        while (xs.some(v => Math.abs(v - x) < apart)) x += apart;
        xs.push(x);
        const pin = document.createElement('span');
        pin.className = 'cp-anat__pin';
        pin.innerHTML = `<b aria-hidden="true">${n}</b><i></i>`;
        pin.style.insetInlineStart = (rtl ? box.right - x : x - box.left) + 'px';
        pin.style.insetBlockStart = (top - box.top) + 'px';
        pin.style.blockSize = Math.max(gap, r.top - top) + 'px';
        pic.appendChild(pin);
      });
    };
    (async () => {
      ka.innerHTML = '';
      const shots = []; // { pic, root, parts: [index] }
      const found = new Set();
      const main = await picture();
      const roots = [...main.querySelectorAll(spec.root)];
      const score = r => spec.parts.filter(p => !p.own && r.querySelector(p.sel)).length;
      const best = roots.reduce((a, r) => (!a || score(r) > score(a) ? r : a), null);
      if (best && score(best)) {
        isolate(main, best);
        // owner Dec 18: an own part inside the main picture (the tooltip covers the chart) is hidden there and gets its own picture.
        spec.parts.forEach(p => { if (p.own) best.querySelectorAll(p.sel).forEach(el => { el.style.display = 'none'; }); });
        const ps = spec.parts.map((p, i) => i).filter(i => !spec.parts[i].own && best.querySelector(spec.parts[i].sel));
        ps.forEach(i => found.add(i));
        shots.push({ pic: main, root: best, parts: ps.map(i => [i, best.querySelector(spec.parts[i].sel)]) });
      } else main.remove();
      for (const [i, p] of spec.parts.entries()) {
        if (found.has(i)) continue;
        for (const sel of p.sel.split(',').map(x => x.trim())) {
          const pic = await picture();
          const el = pic.querySelector(sel);
          if (!el) { pic.remove(); continue; }
          const root = el.closest(spec.root) || el;
          isolate(pic, root);
          found.add(i);
          shots.push({ pic, root, parts: [[i, el]] });
        }
      }
      // Number the parts that are there, in list order; drop the rest from the list.
      const num = new Map();
      spec.parts.forEach((p, i) => { const li = list && list.querySelector(`[data-part="${i}"]`); if (!found.has(i)) { if (li) li.remove(); } else num.set(i, num.size + 1); });
      const place = () => shots.forEach(s => pinIn(s.pic, s.root, s.parts.map(([i, el]) => ({ el, n: num.get(i) }))));
      // Each picture carries its own descriptions beside it (or under it when the column is too narrow), so nobody scrolls between the
      // pins and the list; a part shown in two pictures (the loading and empty states) is described beside both. The shared list goes.
      if (list) {
        shots.forEach(s => {
          const row = document.createElement('div');
          row.className = 'cp-anat__shot';
          s.pic.before(row);
          row.appendChild(s.pic);
          const side = document.createElement('ol');
          side.className = 'cp-anat__list cp-anat__list--side';
          s.parts.forEach(([i]) => { const li = list.querySelector(`[data-part="${i}"]`); if (!li) return; const c = li.cloneNode(true); c.dataset.n = num.get(i); side.appendChild(c); });
          if (side.children.length) row.appendChild(side);
        });
        list.remove();
      }
      requestAnimationFrame(() => setTimeout(place, 80));
      const ro = new ResizeObserver(() => place());
      shots.forEach(s => ro.observe(s.pic));
      window.addEventListener('docs-density', () => setTimeout(place, 80));
    })();
  }

  /* ---------- Do / Don't ---------- */
  const dd = document.querySelector('[data-cp-dd]');
  if (dd && S.dd) draw(dd, h(React.Fragment, null, S.dd.map((p, i) => h('div', { key: i, className: 'd-dd d-dd--' + p.kind },
    h('div', { className: 'd-dd__stage', inert: '', 'data-sample': '' }, h(Boundary, null, p.render())),
    h('div', { className: 'd-dd__label' },
      h('span', { className: 'd-dd__kind' }, h(IFS.Icon, { name: p.kind === 'do' ? 'status-success-filled' : 'status-error-filled', size: 16 }), p.kind === 'do' ? 'Do' : 'Don’t'),
      h('span', { className: 'd-dd__cap' }, p.cap), p.why ? h('span', { className: 'd-dd__why' }, p.why) : null)))));

})();
