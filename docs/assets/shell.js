/* Shared shell for the Alloy docs site: top bar (brand, the seven sections, search, review switch), the
   section's own side nav (every planned page; pages not built yet show "Later", never a broken link),
   "On this page", copy buttons, site search (Pagefind; "/" or Ctrl/Cmd K) and small helpers.
   Rendered with the kit itself (window.IFS + React) where the kit has a component. */
(function () {
  const ROOT = document.body.dataset.root || './';
  const PAGE = document.body.dataset.page || '';
  const h = React.createElement;
  const KIT_URL = 'https://github.com/shinyc01/catalyst-design-system-2';
  // "rule x.y" links open the synced copy of the kit's rules (tools/sync-kit.mjs → kit/guide/), one anchor per rule (#r-7-3).
  const RULES_URL = ROOT + 'kit/guide/rules.html';
  // The release status every page shows. One place: flip it at each release.
  // The kit's own version (IFS.version), so the badge never drifts from the kit the site was built with.
  const KIT_VERSION = (window.IFS && window.IFS.version) || '';
  const STATUS = { label: 'Stable · ' + KIT_VERSION, type: 'success' };
  // Kept for the foundation pages that read it. The site's own links say "Figma library: link at launch" until the
  // library's company-wide address is set (no internal links on the public site).
  const FIGMA_URL = 'https://www.figma.com/design/9lxif60RChvaNlfq4K3TBB';
  // The public copy (the kit's docs/, made by tools/make-public.mjs) sets this to true: the safe, stable site to send to anyone.
  const PUBLIC_SITE = true;
  const IS_LOCAL = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);

  /* ---------- Review mode (internal, temporary): on by default on this machine, remembered ---------- */
  const REVIEW_KEY = 'catalyst-docs-review';
  // The public copy (the kit's docs/, data/components.js public: true) ships no review data, so review mode never turns on there.
  const isPublic = PUBLIC_SITE || !!(window.CATALYST_COMPONENTS && window.CATALYST_COMPONENTS.public);
  const reviewAllowed = !isPublic && (IS_LOCAL || /[?&]review=1\b/.test(location.search));
  function reviewOn() {
    if (!reviewAllowed) return false;
    try { const v = localStorage.getItem(REVIEW_KEY); return v ? v === 'on' : IS_LOCAL; } catch (e) { return IS_LOCAL; }
  }
  document.documentElement.toggleAttribute('data-review', reviewOn());

  /* ---------- Theme (Dec 7): one site-wide switch, remembered, default Dark (the product default) ----------
     Light is the kit's own Light theme (rule 1.5; assets/light.css is a copy of the kit's src/theme-light.css). The page head applies the remembered pick
     before first paint (tools/lib.mjs themeHead); this is the switch. Live examples follow it; a component page's preview
     can pick its own (components.js listens for "docs-theme"). */
  const THEME_KEY = 'catalyst-docs-theme';
  function getTheme() { try { return localStorage.getItem(THEME_KEY) === 'light' ? 'light' : 'dark'; } catch (e) { return 'dark'; } }
  function setTheme(t) {
    if (t === 'light') document.documentElement.setAttribute('data-theme', 'light'); else document.documentElement.removeAttribute('data-theme');
    try { localStorage.setItem(THEME_KEY, t); } catch (e) {}
    window.dispatchEvent(new CustomEvent('docs-theme', { detail: t }));
  }
  if (getTheme() === 'light') document.documentElement.setAttribute('data-theme', 'light');

  /* ---------- Density (Dec 7; owner Dec 11: the site opens at Comfortable, was Spacious) ----------
     The kit scopes density by the data-density attribute on any element (IFS.setDensity sets it on <html>). <html> stays
     Comfortable, so anything the kit opens at the end of <body> (menus, tooltips from an example) keeps product size; the top
     bar, side nav and main column are Spacious; every live example container is set back to Comfortable here, also when it
     is drawn later. A container that sets its own density (the density switches) keeps it. */
  // Site density switch (owner Dec 7): one pick sets the whole site, reading text and every live example alike; remembered.
  const DENSITY_KEY = 'catalyst-docs-density';
  const DENSITIES = ['compact', 'comfortable', 'spacious'];
  function getDensity() { try { const v = localStorage.getItem(DENSITY_KEY); return DENSITIES.includes(v) ? v : 'comfortable'; } catch (e) { return 'comfortable'; } }
  let siteDensity = getDensity();
  const EXAMPLES = '.d-stage, .d-dd__stage, .d-hero__stage, .d-showcase__stage, [data-sample], .d-level__stage, .d-levels, .d-comp__thumb, [data-chart], [data-t], .d-ic-stage, .d-mo-stage, .d-mo-box__stage, .d-mo-dist, .d-mo-arrive, .d-mo-skel, .d-ct-stage, .d-ct-col, .d-ct-cooper, .d-ct-limits, .d-ix-stage, .d-ix-ladder';
  // (the foundation pages' own example hosts: charts, target sizes, icon, motion, content and interaction stages)
  function markExamples(scope) {
    if (scope.matches && scope.matches(EXAMPLES) && !scope.hasAttribute('data-density')) scope.setAttribute('data-density', siteDensity);
    if (scope.querySelectorAll) scope.querySelectorAll(EXAMPLES).forEach(el => { if (!el.hasAttribute('data-density')) el.setAttribute('data-density', siteDensity); });
    if (scope.matches && scope.matches(EXAMPLES) && !scope.hasAttribute('data-font-size')) markFont(scope);
    if (scope.querySelectorAll) scope.querySelectorAll(EXAMPLES).forEach(el => { if (!el.hasAttribute('data-font-size')) markFont(el); });
  }
  /* Font size (owner Dec 15): density used to set text size and spacing together; now text size is its own pick. Small / Medium /
     Large take the type ramp of Compact / Comfortable / Spacious (site.css, [data-font-size]) and leave spacing, control heights
     and table rows to Spacing (the kit's density). It goes wherever the site density goes; a container with its own density
     (data-own, a page's density switch) keeps the kit's own type for that density. First visit after the split: the old
     density pick decides, so nobody's text changes size. */
  const FONT_KEY = 'catalyst-docs-font-size';
  const FONT_SIZES = ['small', 'medium', 'large'];
  const FONT_FOR = { compact: 'small', comfortable: 'medium', spacious: 'large' };
  function getFontSize() { try { const v = localStorage.getItem(FONT_KEY); return FONT_SIZES.includes(v) ? v : FONT_FOR[siteDensity]; } catch (e) { return 'medium'; } }
  let siteFont = getFontSize();
  function markFont(el) { if (el && el.hasAttribute('data-density') && !el.hasAttribute('data-own')) el.setAttribute('data-font-size', siteFont); }
  function applyFont() { markFont(document.documentElement); document.querySelectorAll('[data-density]').forEach(markFont); }
  function setSiteFont(f) {
    siteFont = f;
    applyFont();
    try { localStorage.setItem(FONT_KEY, f); } catch (e) {}
    window.dispatchEvent(new CustomEvent('docs-font-size', { detail: f }));
    window.dispatchEvent(new CustomEvent('docs-density', { detail: siteDensity })); // listeners re-measure after a size change
  }
  function setSiteDensity(d) {
    siteDensity = d;
    document.documentElement.setAttribute('data-density', d); // menus and tooltips the kit opens at the end of <body>
    ['d-top', 'd-nav', 'main'].forEach(id => { const el = document.getElementById(id); if (el) el.setAttribute('data-density', d); });
    document.querySelectorAll(EXAMPLES).forEach(el => el.setAttribute('data-density', d));
    document.querySelectorAll('[data-density]').forEach(el => { if (el !== document.documentElement) el.setAttribute('data-density', d); });
    try { localStorage.setItem(DENSITY_KEY, d); } catch (e) {}
    applyFont();
    window.dispatchEvent(new CustomEvent('docs-density', { detail: d }));
  }
  document.documentElement.setAttribute('data-density', siteDensity);
  ['d-top', 'd-nav', 'main'].forEach(id => { const el = document.getElementById(id); if (el) el.setAttribute('data-density', siteDensity); });
  markExamples(document);
  applyFont();
  new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType === 1) markExamples(n); }))).observe(document.body, { childList: true, subtree: true });

  /* ---------- Site map ---------- */
  const FOUNDATIONS = [
    { sub: 'Visual', items: [
      { id: 'colour', n: 1, label: 'Colour', href: 'foundations/colour.html', built: true },
      { id: 'typography', n: 2, label: 'Typography', href: 'foundations/typography.html', built: true },
      { id: 'layout', n: 3, label: 'Layout and space', href: 'foundations/layout.html', built: true },
      { id: 'shape', n: 4, label: 'Shape and depth', href: 'foundations/shape.html', built: true },
      { id: 'motion', n: 5, label: 'Motion', href: 'foundations/motion.html', built: true },
      { id: 'icons', n: 6, label: 'Iconography and imagery', href: 'foundations/icons.html', built: true },
    ] },
    { sub: 'Behaviour', items: [{ id: 'interaction', n: 7, label: 'Interaction and states', href: 'foundations/interaction.html', built: true }] },
    { sub: 'System-wide', items: [
      { id: 'content', n: 8, label: 'Content', href: 'foundations/content.html', built: true },
      { id: 'a11y', n: 9, label: 'Accessibility', href: 'foundations/a11y.html', built: true },
      { id: 'dataviz', n: 10, label: 'Data visualisation', href: 'foundations/dataviz.html', built: true },
      { id: 'system', n: 11, label: 'Tokens and system', href: 'foundations/system.html', built: true },
      { id: 'tokens', label: 'Token explorer', href: 'tokens.html', built: true, indent: true }, // Dec 7: moved here from its own Tokens section
    ] },
  ];
  // Dec 15: grouped as in the pattern scope sent to the pattern team; patterns without a page yet show as coming (every pattern has a page since Dec 17).
  const PATTERNS = [
    { sub: 'Screen frame', items: [
      { id: 'app-shell', label: 'Nav bar and app shell', href: 'patterns/app-shell.html', built: true },
      { id: 'page-headers', label: 'Page headers', href: 'patterns/page-headers.html', built: true, indent: true },
      { id: 'notifications', label: 'Notifications', href: 'patterns/notifications.html', built: true }, { id: 'global-search', label: 'Global search', href: 'patterns/global-search.html', built: true } ] },
    { sub: 'Records', items: [
      { id: 'tables', label: 'Table', href: 'patterns/tables.html', built: true },
      { id: 'forms', label: 'Forms', href: 'patterns/forms.html', built: true },
      { id: 'documents', label: 'Documents', href: 'patterns/documents.html', built: true }, { id: 'activity', label: 'Activity, versions and Timeline', href: 'patterns/activity.html', built: true },
      { id: 'workflow', label: 'Workflow', href: 'patterns/workflow.html', built: true },
      { id: 'readiness-panel', label: 'Readiness panel', href: 'patterns/readiness-panel.html', built: true, indent: true } ] },
    { sub: 'Working together', items: [{ id: 'comments', label: 'Comments', href: 'patterns/comments.html', built: true }, { id: 'collaboration', label: 'Collaboration', href: 'patterns/collaboration.html', built: true }] },
    { sub: 'Workspaces', items: [
      { id: 'explore', label: 'Explore', href: 'patterns/explore.html', built: true },
      { id: 'canvas', label: 'Canvas', href: 'patterns/canvas.html', built: true }, { id: 'widget-builder', label: 'Widget builder', href: 'patterns/widget-builder.html', built: true } ] },
    { sub: 'Cooper', items: [{ id: 'cooper', label: 'Cooper', href: 'patterns/cooper.html', built: true }, { id: 'evidence-chain', label: 'Evidence chain', href: 'patterns/evidence-chain.html', built: true }] },
  ];
  // The section list. NAV keeps the shape the foundation pages read (a "Foundations" group with subs).
  const NAV = [
    { id: 'home', title: 'Home', href: 'index.html', items: [{ id: 'home', label: 'Home', href: 'index.html', built: true }] },
    { id: 'start', title: 'Get started', href: 'get-started.html', items: [
      { id: 'start', label: 'Overview', href: 'get-started.html', built: true },
      { id: 'start-design', label: 'For designers', href: 'start/design.html', built: true },
      { id: 'start-build', label: 'For developers', href: 'start/build.html', built: true },
      { id: 'start-prototype', label: 'Make a prototype', href: 'start/prototype.html', built: true },
    ] },
    { id: 'foundations', title: 'Foundations', href: 'foundations/index.html', overview: { id: 'foundations', label: 'Overview', href: 'foundations/index.html', built: true }, subs: FOUNDATIONS },
    { id: 'components', title: 'Components', href: 'components/index.html', items: [{ id: 'components', label: 'Overview', href: 'components/index.html', built: true }] },
    // Pattern pages are public since Dec 15 (owner), each marked Draft.
    { id: 'patterns', title: 'Patterns', href: 'patterns/index.html', overview: { id: 'patterns', label: 'Overview', href: 'patterns/index.html', built: true }, subs: PATTERNS },
    { id: 'resources', title: 'Resources', href: 'resources/index.html', items: [
      { id: 'resources', label: 'Overview', href: 'resources/index.html', built: true },
      { id: 'whats-new', label: 'What’s new', href: 'resources/whats-new.html', built: true },
      { id: 'roadmap', label: 'Roadmap', href: 'resources/index.html#roadmap', built: true },
      { id: 'kit', label: 'Kit on GitHub', ext: KIT_URL },
      { id: 'rules', label: 'The rulebook', href: 'kit/guide/rules.html', built: true },
    ] },
  ];
  const foundationIds = FOUNDATIONS.flatMap(s => s.items.map(i => i.id));
  const SECTION = document.body.dataset.section || (foundationIds.includes(PAGE) ? 'foundations' : PAGE === 'home' ? 'home' : '');
  document.body.dataset.section = SECTION;

  /* ---------- Chrome (Dec 10, round 2): the kit's own NavBar and SideNav, drawn by the kit, untouched ----------
     The site only places them: the bar sticks to the top, the side nav sticks below it as tall as the window.
     Below md (1024) the side nav works like the kit AppShell's: a rail that expands over the content (outside click / Esc close it).
     The SideNav has no numbers prop, so the foundation numbers live in each page's eyebrow only. */
  function navRow(it) {
    if (it.ext) return { id: 'ext-' + it.id, href: it.ext, label: it.label };
    if (!it.built) return { id: 'soon-' + it.id, disabled: true, label: it.label + (it.later ? ' (later)' : ' (coming next)') };
    return { id: it.href.includes('#') ? it.id + '#' : it.id, href: ROOT + it.href, label: it.label };
  }
  function sectionItems(sec) {
    if (sec.subs) return (sec.overview ? [navRow(sec.overview)] : []).concat(sec.subs.map(s => ({ type: 'section', id: 'sub-' + s.sub, label: s.sub, items: s.items.map(navRow) })));
    let items = sec.items.map(navRow);
    const C = window.CATALYST_COMPONENTS;
    // Dec 17 (CN-R B, owner Dec 14): the groups hold what a screen places; legacy gets its own group, as on the overview. Chart types
    // (kind sub) are sections of the Charts page; pattern parts are listed on their pattern pages (owner Dec 17), not here.
    const compRow = c => navRow({ id: c.slug, label: c.label || c.name, href: 'components/' + c.slug + '.html', built: true });
    // Owner Dec 18 (cards B): a component with pages under it (Card → each card kind) is a row that opens its page and folds open.
    const withKids = c => { const row = compRow(c); const kids = C.components.filter(k => k.parent === c.slug).map(compRow); return kids.length ? Object.assign(row, { children: kids }) : row; };
    const isCore = c => !c.kind || c.kind === 'core' || c.kind === 'layout';
    if (sec.id === 'components' && C) items = items.concat(C.groups.map(g => ({ id: 'g-' + g.n, label: g.title,
      children: C.components.filter(c => c.group === g.n && isCore(c) && !c.parent).map(withKids).concat((C.extras || []).filter(c => c.group === g.n).map(compRow)) })).filter(g => g.children.length),
      [['legacy', 'Legacy', 'legacy']].map(([id, label, kind]) => ({ id: 'g-' + id, label, children: C.components.filter(c => c.kind === kind).map(compRow) })).filter(g => g.children.length));
    if (sec.id === 'review' && C) items = [navRow({ id: 'review', label: 'All components', href: 'review/index.html', built: true }),
      { type: 'section', id: 'sub-groups', label: 'Groups', items: C.groups.map(g => navRow({ id: 'rg-' + g.n, label: g.title, href: 'review/index.html#g-' + g.n, built: true })) }];
    return items;
  }
  const narrowMq = window.matchMedia('(max-width: 1023.98px)');
  function DocsSideNav({ sec, host }) {
    const [collapsed, setCollapsed] = React.useState(narrowMq.matches);
    React.useEffect(() => { const f = () => setCollapsed(narrowMq.matches); narrowMq.addEventListener('change', f); return () => narrowMq.removeEventListener('change', f); }, []);
    React.useEffect(() => {
      host.querySelectorAll('a.ifs-tree__row[href^="http"]').forEach(a => { a.target = '_blank'; a.rel = 'noopener'; });
      if (collapsed || !narrowMq.matches) return undefined;
      const out = e => { if (!host.contains(e.target)) setCollapsed(true); };
      const esc = e => { if (e.key === 'Escape') setCollapsed(true); };
      document.addEventListener('pointerdown', out); document.addEventListener('keydown', esc);
      return () => { document.removeEventListener('pointerdown', out); document.removeEventListener('keydown', esc); };
    }, [collapsed]);
    // Audit Dec 16 (finding 1): the open groups and the scroll position carry over to the next page of the same section (this tab only)
    const KEY = 'docs-nav:' + sec.id;
    const saved = React.useMemo(() => { try { return JSON.parse(sessionStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }, []);
    const items = React.useMemo(() => sectionItems(sec), []);
    const openNow = React.useMemo(() => { // the groups that hold this page stay open as before
      const out = []; const walk = (list, trail) => (list || []).forEach(it => { const t = it.id ? trail.concat(it.id) : trail;
        if (it.id === PAGE) out.push(...trail);
        if (it.href && it.children && it.children.length) out.push(it.id); // owner Dec 18: a page with pages under it (Card) shows them open
        walk(it.children || it.items, t); }); walk(items, []); return out; }, []);
    const keep = patch => { try { sessionStorage.setItem(KEY, JSON.stringify(Object.assign({}, JSON.parse(sessionStorage.getItem(KEY) || '{}'), patch))); } catch (e) { /* private mode */ } };
    React.useEffect(() => { // the scroll position as it was, else the current row in view
      const cur = host.querySelector('[aria-current="page"]'), box = host.querySelector('.ifs-sidenav');
      if (!box) return undefined;
      if (typeof saved.scroll === 'number') box.scrollTop = saved.scroll;
      if (cur) { const r = cur.getBoundingClientRect(), b = box.getBoundingClientRect(); if (r.bottom > b.bottom - 40 || r.top < b.top) box.scrollTop += r.top - b.top - b.height / 3; }
      // the kit may redraw its list box, so listen on the holder (capture) and read the box afresh
      const now = () => { const b2 = host.querySelector('.ifs-sidenav'); return b2 ? b2.scrollTop : 0; };
      let t = 0; const onScroll = e => { if (!e.target.classList || !e.target.classList.contains('ifs-sidenav')) return; clearTimeout(t); t = setTimeout(() => keep({ scroll: now() }), 120); };
      host.addEventListener('scroll', onScroll, true); const bye = () => keep({ scroll: now() }); window.addEventListener('pagehide', bye);
      return () => { host.removeEventListener('scroll', onScroll, true); window.removeEventListener('pagehide', bye); };
    }, []);
    const nav = { title: sec.title, items, defaultValue: PAGE, collapsed, onCollapsedChange: setCollapsed };
    Object.assign(nav, { defaultExpanded: Array.from(new Set((Array.isArray(saved.expanded) ? saved.expanded : []).concat(openNow))) });
    nav.onExpandedChange = ids => keep({ expanded: ids });
    return h(IFS.SideNav, nav);
  }
  // The page markup has <header id="d-top"> and <nav id="d-nav">; the kit draws its own <header> and <nav>, so these become plain holders.
  const holder = id => { const old = document.getElementById(id); const el = document.createElement('div'); el.id = id; el.className = old.className;
    if (old.dataset.density) el.setAttribute('data-density', old.dataset.density); old.replaceWith(el); return el; };
  const top = holder('d-top');
  const nav = holder('d-nav');
  const sec = NAV.find(s => s.id === SECTION) || (SECTION === 'review' ? { id: 'review', title: 'Review', items: [] } : null);
  const hasSide = sec && SECTION !== 'home';
  if (!hasSide) document.body.classList.add('d-no-nav');
  else ReactDOM.createRoot(nav).render(h(DocsSideNav, { sec, host: nav }));
  // The side nav title cell shows its bottom line only once the list is scrolled (owner Dec 17). The flag sits on the holder, not on the kit's own nodes.
  if (hasSide) nav.addEventListener('scroll', e => { if (e.target.classList && e.target.classList.contains('ifs-sidenav')) nav.toggleAttribute('data-scrolled', e.target.scrollTop > 0); }, true);

  if (reviewAllowed) {
    function ReviewSwitch() {
      const [on, setOn] = React.useState(reviewOn());
      return h(IFS.Switch, { size: 's', checked: on, onChange: v => {
        const next = typeof v === 'boolean' ? v : !on;
        setOn(next); try { localStorage.setItem(REVIEW_KEY, next ? 'on' : 'off'); } catch (e) {}
        location.reload();
      } }, 'Review');
    }
  }

  /* ---------- Search: Pagefind index (built by tools/build-search.sh), "/" or Ctrl/Cmd K ---------- */
  const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  let pagefind = null;
  async function loadPagefind() {
    if (pagefind) return pagefind;
    try { pagefind = await import(ROOT + 'pagefind/pagefind.js'); await pagefind.options({ excerptLength: 18 }); pagefind.init(); }
    catch (e) { pagefind = false; }
    return pagefind;
  }
  function SearchDialog({ onClose }) {
    const [q, setQ] = React.useState('');
    const [res, setRes] = React.useState(null);
    const [active, setActive] = React.useState(0);
    const box = React.useRef(null);
    React.useEffect(() => { const i = box.current && box.current.querySelector('input'); if (i) i.focus(); loadPagefind(); }, []);
    React.useEffect(() => {
      let stop = false;
      if (!q.trim()) { setRes(null); return undefined; }
      const t = setTimeout(async () => {
        const pf = await loadPagefind();
        if (stop) return;
        if (!pf) { setRes({ error: true, items: [] }); return; }
        const s = await pf.debouncedSearch(q, {}, 120);
        if (!s || stop) return;
        const items = await Promise.all(s.results.slice(0, 10).map(r => r.data()));
        if (!stop) { setRes({ items, total: s.results.length }); setActive(0); }
      }, 60);
      return () => { stop = true; clearTimeout(t); };
    }, [q]);
    const tokenHref = ROOT + 'tokens.html?q=' + encodeURIComponent(q.trim());
    const items = res ? res.items : [];
    useAnnounceCount(res ? (res.error ? 'Search is not available here' : `${res.total} results`) : '');
    const go = it => { location.href = it.url; };
    return h('div', { className: 'd-search', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Search the docs', onKeyDown: e => {
      if (e.key === 'Escape' && !e.defaultPrevented) { e.preventDefault(); onClose(); } // a filled field clears first (the kit's Search)
      if (e.key === 'ArrowDown') { e.preventDefault(); setActive(a => Math.min(a + 1, items.length)); }
      if (e.key === 'ArrowUp') { e.preventDefault(); setActive(a => Math.max(a - 1, 0)); }
      if (e.key === 'Enter' && e.target.tagName === 'INPUT') { e.preventDefault(); if (items[active]) go(items[active]); else if (q.trim()) location.href = tokenHref; }
    } },
      h('div', { className: 'd-search__scrim', onClick: onClose }),
      h('div', { className: 'd-search__panel', ref: box },
        h('div', { className: 'd-search__bar' },
          h('div', { className: 'd-search__field' }, h(IFS.Search, { placeholder: 'Search components, foundations, rules, tokens', value: q, onChange: v => setQ(typeof v === 'string' ? v : v.target.value), 'aria-label': 'Search the docs' })),
          h(IFS.Button, { type: 'ghost', size: 'm', onClick: onClose }, 'Close')),
        h('div', { className: 'd-search__body' },
          !q.trim() ? h('p', { className: 'd-softer' }, 'Type to search every page: components, patterns, foundations, rules and tokens.') :
          res && res.error ? h('p', { className: 'd-soft' }, 'Search needs the site index (tools/build-search.sh). ', h('a', { href: tokenHref }, `Search tokens for “${q.trim()}”`)) :
          res && !items.length ? h('p', { className: 'd-soft' }, `No results for “${q.trim()}”. `, h('a', { href: tokenHref }, 'Try the token explorer')) :
          h('ul', { className: 'd-search__list', role: 'listbox', 'aria-label': 'Results' },
            items.map((it, i) => h('li', { key: it.url, role: 'option', 'aria-selected': i === active, className: 'd-search__item' + (i === active ? ' is-active' : ''), onMouseEnter: () => setActive(i) },
              h('a', { href: it.url, tabIndex: -1 }, h('b', null, (it.meta.title || '').replace(/ – Alloy Design System$/, '')),
                h('span', { dangerouslySetInnerHTML: { __html: it.excerpt } })))),
            q.trim() ? h('li', { className: 'd-search__item d-search__item--tokens' + (active === items.length ? ' is-active' : ''), role: 'option', 'aria-selected': active === items.length },
              h('a', { href: tokenHref, tabIndex: -1 }, h('b', null, `Search tokens for “${q.trim()}”`), h('span', null, 'Opens the token explorer'))) : null)),
        h('div', { className: 'd-search__foot d-softer' }, '↑ ↓ to move · Enter to open · Esc to close')));
  }
  const searchHost = document.createElement('div');
  searchHost.setAttribute('data-density', siteDensity); markFont(searchHost);
  document.body.appendChild(searchHost);
  const searchRoot = ReactDOM.createRoot(searchHost);
  let lastFocus = null;
  function openSearch() { lastFocus = document.activeElement; searchRoot.render(h(SearchDialog, { onClose: closeSearch })); document.body.classList.add('d-search-open'); }
  function closeSearch() { searchRoot.render(null); document.body.classList.remove('d-search-open'); if (lastFocus && lastFocus.focus) lastFocus.focus(); }
  /* The bar: IFS.NavBar with the site sections as its stages (links) and the site's controls in its actions slot.
     Theme, font size and spacing (density) sit behind one Settings button that opens a dialog (owner Dec 11), at every width; changes apply as you pick.
     The dialog is portalled to <body>: the bar's blur makes it the containing block for anything fixed inside it. */
  function SettingsDialog() {
    const [open, setOpen] = React.useState(false);
    const [t, setT] = React.useState(getTheme()), [d, setD] = React.useState(siteDensity), [f, setF] = React.useState(siteFont);
    React.useEffect(() => { const f = e => setT(e.detail); window.addEventListener('docs-theme', f); return () => window.removeEventListener('docs-theme', f); }, []);
    React.useEffect(() => { const f = e => setD(e.detail); window.addEventListener('docs-density', f); return () => window.removeEventListener('docs-density', f); }, []);
    React.useEffect(() => { const g = e => setF(e.detail); window.addEventListener('docs-font-size', g); return () => window.removeEventListener('docs-font-size', g); }, []);
    const row = (id, label, ctl) => h('div', { className: 'd-settings__row' }, h('p', { className: 'd-settings__label', id }, label), ctl);
    return h(React.Fragment, null,
      h(IFS.IconButton, { icon: 'system-settings', label: 'Display settings', size: 's', 'aria-haspopup': 'dialog', onClick: () => setOpen(true) }),
      ReactDOM.createPortal(h(IFS.Modal, { open, onOpenChange: setOpen, title: 'Display settings', size: 's', primaryAction: { label: 'Done', onClick: () => setOpen(false) } },
        h('div', { className: 'd-settings' },
          row('d-set-theme', 'Theme', h(IFS.SegmentedControl, { value: t, narrowSelect: false, 'aria-labelledby': 'd-set-theme', onChange: v => { setT(v); setTheme(v); },
            options: [{ value: 'dark', label: 'Dark' }, { value: 'light', label: 'Light' }] })),
          row('d-set-font', 'Font size', h(IFS.SegmentedControl, { value: f, narrowSelect: false, 'aria-labelledby': 'd-set-font', onChange: v => { setF(v); setSiteFont(v); },
            options: [{ value: 'small', label: 'Small' }, { value: 'medium', label: 'Medium' }, { value: 'large', label: 'Large' }] })),
          row('d-set-density', 'Spacing', h(IFS.SegmentedControl, { value: d, narrowSelect: false, 'aria-labelledby': 'd-set-density', onChange: v => { setD(v); setSiteDensity(v); },
            options: [{ value: 'compact', label: 'Compact' }, { value: 'comfortable', label: 'Comfortable' }, { value: 'spacious', label: 'Spacious' }] })))), document.body));
  }
  const stages = NAV.filter(s => s.id !== 'home').map(s => ({ value: s.id, label: s.title, href: ROOT + s.href }))
    .concat(reviewOn() ? [{ value: 'review', label: 'Review', href: ROOT + 'review/index.html' }] : []);
  const logo = h('a', { className: 'd-brand', href: ROOT + 'index.html' }, h('span', { className: 'd-brand__logo' }, h(IFS.Logo, { height: 30, label: 'IFS' })), h('span', null, 'Alloy Design System'));
  const actions = h(React.Fragment, null,
    h(IFS.IconButton, { icon: 'system-search', label: 'Search the docs', size: 's', onClick: openSearch, 'aria-keyshortcuts': isMac ? 'Meta+K /' : 'Control+K /' }),
    h(SettingsDialog),
    reviewAllowed ? h(ReviewSwitch) : null);
  ReactDOM.createRoot(top).render(h(IFS.NavBar, { stages, value: SECTION, logo, actions, collapseBelow: 1180 }));

  /* Link cards (owner Dec 15): a <ul class="d-cards"> of <li><a href>Title</a><span>Description</span></li> shows each item as the
     kit's content card (Card, kind content: title, description, arrow-right, href opens the page), three across. The plain list
     stays in the HTML for search and for anyone without scripts; each item keeps its list semantics. */
  document.querySelectorAll('ul.d-cards > li').forEach(li => {
    const a = li.querySelector('a'), d = li.querySelector(':scope > span');
    if (!a || !IFS.Card) return;
    li.classList.add('d-cards__item');
    ReactDOM.createRoot(li).render(h(IFS.Card, { title: a.textContent.trim(), description: d ? d.textContent.trim() : undefined, href: a.getAttribute('href'), iconRight: 'arrow-right' }));
  });
  document.addEventListener('keydown', e => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable;
    if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) { e.preventDefault(); openSearch(); }
    else if (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) { e.preventDefault(); openSearch(); }
  });

  /* ---------- "On this page": every h2 with an id in the content ---------- */
  // Rebuilt when a component page switches tab (components.js): only the headings that show are listed.
  const toc = document.getElementById('d-toc');
  let tocIo = null;
  function buildToc() {
    if (!toc) return;
    const hs = [...document.querySelectorAll('.d-content h2[id], .d-content .d-group__head h3[id]')].filter(x => !x.closest('[hidden]')); // group headings too (Components overview, owner Dec 11)
    toc.setAttribute('aria-label', 'On this page');
    toc.innerHTML = hs.length ? '<div class="d-toc__title">On this page</div>' + hs.map(x => `<a href="#${x.id}"${x.tagName === 'H3' ? ' class="d-toc__sub"' : ''}>${[...x.childNodes].filter(n => !(n.classList && (n.classList.contains('d-stepnum') || n.classList.contains('d-group__n')))).map(n => n.textContent).join('').trim()}</a>`).join('') : '';
    const links = [...toc.querySelectorAll('a')];
    if (tocIo) tocIo.disconnect();
    tocIo = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + e.target.id)); }), { rootMargin: '0px 0px -70% 0px' });
    hs.forEach(x => tocIo.observe(x));
  }
  buildToc();

  // Copy button (kit IconButton): copies the text, swaps to a check, and says so to screen readers (rule 9.19).
  function CopyButton({ text, label }) {
    const [done, setDone] = React.useState(false);
    return h(IFS.IconButton, { icon: done ? 'system-check' : 'copy', label: done ? 'Copied' : (label || 'Copy ' + text), size: 's',
      onClick: async () => {
        try { await navigator.clipboard.writeText(text); } catch (e) { const t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); } catch (_) {} t.remove(); }
        setDone(true); IFS.announce('Copied ' + (label ? '' : text)); setTimeout(() => setDone(false), 1500);
      } });
  }
  function mountCopy(scope) {
    (scope || document).querySelectorAll('[data-copy]:not([data-mounted])').forEach(el => {
      el.dataset.mounted = '1'; ReactDOM.createRoot(el).render(h(CopyButton, { text: el.dataset.copy }));
    });
    (scope || document).querySelectorAll('[data-copy-code]:not([data-mounted])').forEach(el => {
      el.dataset.mounted = '1'; const code = el.parentElement.querySelector('pre'); ReactDOM.createRoot(el).render(h(CopyButton, { text: code ? code.textContent : '', label: 'Copy code' }));
    });
  }

  // Small helpers for the pages.
  const T = window.CATALYST_TOKENS || { tokens: [], deprecated: [] };
  const byName = new Map(T.tokens.map(t => [t.name, t]));
  function relLum(c) {
    const m = c.match(/^#([0-9a-f]{6})$/i); let r, g, b, a = 1;
    if (m) { const n = parseInt(m[1], 16); r = n >> 16; g = (n >> 8) & 255; b = n & 255; }
    else { const p = c.match(/rgba?\(([^)]+)\)/); if (!p) return null; [r, g, b, a = 1] = p[1].split(',').map(Number); }
    return { r, g, b, a };
  }
  function over(top, base) { // composite a translucent colour over an opaque one
    return { r: top.r * top.a + base.r * (1 - top.a), g: top.g * top.a + base.g * (1 - top.a), b: top.b * top.a + base.b * (1 - top.a), a: 1 };
  }
  function lum({ r, g, b }) { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); }
  function contrast(fg, bg) { const a = lum(fg), b = lum(bg); return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05); }

  // A result count is announced once, after typing or filtering stops (rule 9.19), never on every keystroke.
  function useAnnounceCount(text, delay = 800) {
    const first = React.useRef(true);
    React.useEffect(() => {
      if (first.current) { first.current = false; return undefined; }
      if (!text) return undefined;
      const t = setTimeout(() => IFS.announce(text), delay);
      return () => clearTimeout(t);
    }, [text]);
  }

  // A value written in words, read from the synced token data so prose never drifts from the swatches.
  function tokenWords(name) {
    const a = (byName.get(name) || {}).alias || '';
    const m = a.match(/^--palette-(black|white)-alpha-(\d+)$/);
    return m ? `${m[1]} ${m[2]}` : null;
  }
  document.querySelectorAll('[data-token-words]').forEach(el => { const w = tokenWords(el.dataset.tokenWords); if (w) el.textContent = w; });

  // One footer on every page (owner Dec 17): the IFS Copperleaf logo on the start, the kit line on the end.
  // Inner pages carry a .d-foot, the home page a .lp-foot; both get the same content.
  document.querySelectorAll('.d-foot, .lp-foot__brand').forEach(el => {
    const foot = el.classList.contains('d-foot') ? el : null;
    // The foundation pages' scripts write the kit line into #kit-line: it is kept (hidden), so they don't fail on a missing element.
    if (foot) { const kl = foot.querySelector('#kit-line'); foot.innerHTML = '<div class="d-foot__brand"></div><div>Every example on this site is drawn live by the coded kit.</div>'; if (kl) { kl.hidden = true; foot.append(kl); } }
    const brand = foot ? foot.firstChild : el;
    brand.textContent = '';
    const logo = document.createElement('span'); logo.className = 'd-foot__logo'; brand.append(logo);
    ReactDOM.createRoot(logo).render(h(IFS.Logo, { height: 24 }));
  });

  /* Rule cards (owner Dec 16): each <li> of a <ul class="d-rulelist"> (<a>Rule n</a> then the rule text) shows as the kit's content
     card, stacked: the rule link is the title, the text (with its code and links) the description. The plain list stays in the HTML
     for search and for anyone without scripts. */
  document.querySelectorAll('ul.d-rulelist > li').forEach(li => {
    const a = li.firstElementChild;
    if (!a || a.tagName !== 'A' || !IFS.Card) return;
    const rest = li.cloneNode(true); rest.firstElementChild.remove();
    li.classList.add('d-rulelist__item');
    ReactDOM.createRoot(li).render(h(IFS.Card, {
      title: h('a', { href: a.getAttribute('href') }, a.textContent.trim()),
      description: h('span', { dangerouslySetInnerHTML: { __html: rest.innerHTML.trim() } }) }));
  });

  // What's new (owner Dec 17): both lists come from data/whats-new.js, latest first. The home page's ul.lp-new shows the latest three
  // (its HTML items are only a fallback without scripts); Resources' ul[data-whats-new] shows them all. The home page list uses <time>
  // for the date, Resources a .d-new__date span, as their styles expect.
  document.querySelectorAll('ul[data-whats-new], ul.lp-new').forEach(ul => {
    const all = window.DOCS_WHATS_NEW || []; if (!all.length) return; const n = ul.classList.contains('lp-new') ? 3 : all.length;
    ul.replaceChildren(...all.slice(0, n).map(e => {
      const li = document.createElement('li');
      const d = document.createElement(ul.classList.contains('lp-new') ? 'time' : 'span'); if (d.tagName === 'SPAN') d.className = 'd-new__date'; d.textContent = e.date;
      const b = document.createElement('b'); b.textContent = e.title; const t = document.createElement('span'); t.textContent = e.text;
      li.append(d, b, t); return li;
    }));
  });

  window.DOCS = { h, ROOT, PAGE, SECTION, RULES_URL, KIT_URL, FIGMA_URL, NAV, T, byName, mountCopy, CopyButton, rgba: relLum, over, contrast, tokenWords, useAnnounceCount,
    STATUS, buildToc, getTheme, setTheme, status: () => h(IFS.Indicator, { type: STATUS.type, size: 's' }, STATUS.label), reviewOn, IS_LOCAL, openSearch,
    rule: n => `${RULES_URL}#r-${String(n).replace('.', '-')}`, value: name => (byName.get(name) || {}).values?.comfortable };
  mountCopy();
  // Show the page body once the page's live blocks have mounted (see site.css .d-ready): after load, the Light theme file the
  // foundation tables read, and two frames for React to draw.
  const loaded = document.readyState === 'complete' ? Promise.resolve() : new Promise(r => window.addEventListener('load', r, { once: true }));
  loaded.then(() => Promise.race([Promise.resolve(window.FK && window.FK.lightReady), new Promise(r => setTimeout(r, 1500))]))
    .then(() => new Promise(r => { // then wait until the body's height holds still for 4 frames (blocks that fetch data draw late), at most 1.5 s
      const box = document.querySelector('.d-content'), t0 = performance.now(); let last = -1, still = 0;
      const tick = () => { const hh = box ? box.scrollHeight : 0; still = hh === last ? still + 1 : 0; last = hh;
        if (still >= 4 || performance.now() - t0 > 1500) r(); else requestAnimationFrame(tick); };
      requestAnimationFrame(tick); }))
    .then(() => document.body.classList.add('d-ready'));
})();

/* Audit Dec 16 (finding 10): a list, menu or calendar the kit opens in a floating layer at the end of <body> takes the theme of the
   Dark / Light example it opened from, not the page's. The opener is the field whose aria-controls names the list, else the last
   thing pressed or focused. */
(function () {
  let last = null;
  ['pointerdown', 'focusin', 'keydown'].forEach(ev => document.addEventListener(ev, e => { last = e.target; }, true));
  const themeOf = el => { const t = el && el.closest && el.closest('[data-theme]'); return t && t !== document.documentElement ? t.getAttribute('data-theme') : null; };
  const opener = fl => {
    for (const n of fl.querySelectorAll('[id]')) { const o = document.querySelector(`[aria-controls="${CSS.escape(n.id)}"]`); if (o) return o; }
    return last;
  };
  const adopt = fl => {
    if (!(fl instanceof HTMLElement) || !/\bifs-/.test(fl.className || '') || fl.closest('#d-top, #d-nav, main')) return;
    const t = themeOf(opener(fl));
    if (t) fl.setAttribute('data-theme', t); else fl.removeAttribute('data-theme');
  };
  new MutationObserver(list => list.forEach(m => m.addedNodes.forEach(n => {
    adopt(n); setTimeout(() => adopt(n), 0); // a list's ids can arrive one tick after its layer
  }))).observe(document.body, { childList: true });
})();
