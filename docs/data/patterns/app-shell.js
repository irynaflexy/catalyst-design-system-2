/* Nav bar and app shell pattern page (Dec 17 night, PATTERN-LAYOUT; model: cooper.js). The frame alone: no page content, the content
   area is an empty placeholder, so the frame itself is what people look at. Neutral nav bar tabs (Page 1, 2, 3; NEUTRAL).
   - rows (variants / states): the bars and the shell, drawn live with the real kit (IFS.*) by assets/component-page.js.
   - page: the words of the page (read by tools/gen-pages.mjs) plus the anatomy picture; real screens only in inContext. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  const full = node => h('div', { style: { inlineSize: '100%' } }, node);
  const user = { initials: 'AK', name: 'Alex Kim' };
  const STAGES = [{ value: 'p1', label: 'Page 1' }, { value: 'p2', label: 'Page 2' }, { value: 'p3', label: 'Page 3' }];
  const NAV = [
    { id: 'page-1', label: 'Page 1' },
    { type: 'section', label: 'Group 1', items: [{ id: 'page-2', label: 'Page 2' }, { id: 'page-3', label: 'Page 3' }] },
    { id: 'page-4', label: 'Page 4', children: [{ id: 'page-4-1', label: 'Page 4.1' }, { id: 'page-4-2', label: 'Page 4.2' }] },
  ];
  const nav = extra => h(I.NavBar, Object.assign({ stages: STAGES, defaultValue: 'p1', user, onSearch: noop, onNotifications: noop, hasNotifications: true }, extra));
  const side = extra => h(I.SideNav, Object.assign({ title: 'Category', items: NAV, defaultValue: 'page-2' }, extra));
  // The content area left empty on purpose: a dashed outline that names the slot.
  const slot = label => h('div', { style: { margin: 'var(--layout-page-margin)', minBlockSize: '8rem', border: 'var(--border-width-default) dashed var(--color-border-default)', borderRadius: 'var(--radius-card)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-text-soft)' }, className: 't-body-m-regular' }, label || 'Content');
  const header = () => h(I.EntityHeader, { title: 'Page title', onTitleMenu: noop });
  // The rows are narrower than 1024, where the shell shows the side nav as a rail (it expands over the content) and opens panels over the
  // content: the side nav stays a rail here so the header and bar stay visible; the panels are held open.
  const shell = (p, height = 380) => full(h(I.AppShell, Object.assign({ height, navBar: nav(), sideNav: side({ collapsed: true, onCollapsedChange: noop }) }, p), slot(p.slotLabel)));
  const bar = () => h(I.ContextBar, { documents: { label: '12 documents', icon: 'system-file' }, prompts: ['Summarize this page'] });

  // The anatomy picture: the whole frame with a header, a push panel and the context bar.
  const startSlot = label => h('div', { style: { margin: 'var(--layout-page-margin)', minBlockSize: '8rem', padding: 'var(--space-400)', border: 'var(--border-width-default) dashed var(--color-border-default)', borderRadius: 'var(--radius-card)', color: 'var(--color-text-soft)' }, className: 't-body-m-regular' }, label);
  const sized = (w, node) => h('div', { style: { inlineSize: w, maxInlineSize: '100%' } }, node);
  const anatomyShell = () => sized('46rem', full(h(I.AppShell, { height: 460, navBar: nav(), sideNav: side({ collapsed: true, onCollapsedChange: noop }), header: header(), bottom: bar(),
    panel: h(I.Panel, { title: 'Panel title', showEvidence: false, expanded: true, onExpandedChange: noop }, slot('Panel content')), panelMode: 'push' }, startSlot('Content'))));

  const PAGE = {
    overview: 'The frame every screen sits in: the nav bar on top, the side nav on the start side, a header, the content, panels on the end side and a bar at the bottom. The bars stay put; only the content scrolls.',
    when: [
      'Every screen of the product. Build it with `AppShell`.',
      'A page inside one record: add the context bar at the bottom.',
      'Work that sits beside the page: add one panel on the end side.',
    ],
    whenNot: [
      'The sign-in screen: it has no product frame (rule 3.20).',
      'Choosing the header of a page: see [Page headers](page-headers.html).',
      'Messages and the tray behind the bell: see [Notifications](notifications.html).',
    ],
    variantsIntro: 'The two bars on their own, then the shell with what a page adds: a header, the bottom bar or Cooper, and a panel.',
    statesIntro: 'Narrow screens fold both bars. The frame itself has no loading or error state.',
    states: [
      '**Empty:** a page with nothing in it shows the kit’s empty region state in the content; the frame stays.',
      '**Loading and error:** come from the page content (see [Tables](tables.html)); the frame always shows.',
      '**No unread notifications:** the bell has no dot.',
    ],
    anatomy: {
      render: anatomyShell,
      wide: true,
      // Marks line up outside the shell's start edge (anything inside it sits under the rail or the panel). The header starts at the
      // same height as the side nav and the panel draws over marks, so those two parts have no mark; their labels name them.
      edge: '.ifs-app-shell',
      marks: ['.ifs-navbar', '.ifs-sidenav', '', '.ifs-app-shell__content > *', '', '.ifs-context-bar'],
      parts: [
        { name: 'Nav bar', text: 'Full width on top: the logo, the top-level pages, then search, notifications and the person’s initials.' },
        { name: 'Side nav', text: 'The pages of where you are, on the start side. Only when there is more than one page to move between (rule 14.19).' },
        { name: 'Header', text: 'The “Page title” row under the nav bar: a page header on a broad page, an entity header inside one record. See [Page headers](page-headers.html).' },
        { name: 'Content', text: 'The page on the grid, inside the page container (rule 3.15). The only part that scrolls.' },
        { name: 'Panel', text: 'The “Panel title” box on the end side, one at a time: push when people work with it and the page together, over when it is the focus (rule 3.18).' },
        { name: 'Bottom bar', text: 'Inside one record, the context bar with its documents and Cooper. Elsewhere, Cooper floats in the end-bottom corner (rule 14.18).' },
      ],
    },
    steps: [
      '**Change page.** Select a page in the nav bar: the side nav, header and content change with it.',
      '**Go inside a record.** Open a row: the record’s own pages replace the side nav, the entity header shows Back, and the context bar appears.',
      '**Open a panel.** A push panel narrows the content; a panel over covers it. Opening one closes the other.',
      '**Check notifications.** The bell opens the tray; the floating Cooper prompts hide until it closes.',
      '**Open settings.** The initials open the person’s menu: User settings, then Sign out. Settings is a page, not a menu.',
    ],
    dd: [
      { kind: 'do', cap: 'Keep one panel open at a time.', why: 'Opening a panel closes the one that was open.' },
      { kind: 'dont', cap: 'Stack a push panel and a panel over.', why: 'It isn’t clear what Esc closes.' },
      { kind: 'do', cap: 'Replace the side nav with the record’s own pages inside a record.', why: 'People always see one set of pages: where they are.' },
      { kind: 'dont', cap: 'Show two side navs.', why: 'Two lists of pages compete, and the content loses its room.' },
      { kind: 'do', cap: 'Hide the floating Cooper prompts while the tray is open.', why: 'They come back when the tray closes.' },
      { kind: 'dont', cap: 'Let the tray cover the prompts.', why: 'Half-hidden buttons look broken.' },
    ],
    writing: [
      'Settings pages are named for what they hold: Profile, Language and locale, Display and accessibility, Notifications, Cooper, Security and sessions.',
      'The browser tab title reads “Page – Section – Product” (rule 9.27).',
    ],
    placement: [
      'The nav bar is `--layout-global-header-height` high, full width, on top. The side nav is `--layout-region-sidenav` wide on the start side.',
      'The content sits in the page container: `--layout-page-margin` at the sides, at most `--layout-max-content-width` wide; tables and maps use `--layout-max-content-width-wide` (rule 3.15).',
      'Panels sit on the end side, `--layout-region-panel` wide, below the nav bar.',
      'The context bar runs along the bottom of a record page; with no record, the Cooper orb and two prompts float in the end-bottom corner.',
      '**Narrow screens:** below 1024 the side nav folds to its rail and opens over the content (rule 3.19); below 800 the nav bar pages fold into a menu (rule 12.7); at 320 wide the frame reflows with no sideways page scroll (rule 3.23).',
    ],
    inContext: [
      { id: 'list', view: 'list', title: 'A broad page', cap: 'The side nav with the area’s pages, a page header, and Cooper floating in the end-bottom corner.', alt: 'A list page in Catalyst: the nav bar on top, a side nav with two levels, a page header with Create, and the Cooper orb with prompts at the bottom end.' },
      { id: 'record', view: 'record', title: 'Inside one record, with a push panel', cap: 'The record’s own side nav, the entity header, the context bar at the bottom, and a panel that narrows the content.', alt: 'An investment record in Catalyst: the entity header with stage progress, the record’s side nav, a System confidence panel on the end side and the context bar at the bottom.',
        run: "const b = [...document.querySelectorAll('button')].find(x => /System confidence/.test(x.textContent)); b && b.click();" },
      { id: 'plan', view: 'plan', title: 'A folder tree in the side nav', cap: 'Many pages to move between: the side nav becomes a tree, and the page header holds tabs and search.', alt: 'The Plan area in Catalyst: a folder tree in the side nav and a page header with tabs, search and a table of investments.' },
      { id: 'settings', view: 'settings', title: 'Settings', cap: 'A page of its own, opened from the person’s menu. No top-level page is current while it is open.', alt: 'The Settings page in Catalyst: a side nav with Profile, Display and accessibility and other settings pages, and the Profile page in the content.' },
    ],
    related: {
      patterns: ['page-headers', 'notifications', 'global-search', 'cooper', 'tables'],
      components: ['AppShell', 'NavBar', 'SideNav', 'PageHeader', 'EntityHeader', 'ContextBar', 'Panel', 'NotificationTray', 'Avatar'],
      later: ['A help entry', 'A product switcher', 'A list of keyboard shortcuts', 'An app-wide banner'],
    },
    a11y: [
      'Keyboard path: Skip to content, the nav bar pages, search, notifications, the initials, then the side nav and the page.',
      'Landmarks: header (nav bar), nav (side nav), main (content).',
      'The initials are a button named for the person. The bell says when there is something new.',
      'Esc closes a panel over, the expanded rail and the tray; focus goes back to what opened them (rule 9.6).',
      '“/” opens search; people can turn single-key shortcuts off in Display and accessibility (rule 9.18).',
    ],
  };

  return {
    name: 'AppShell',
    rowsWide: true,
    rows: {
      variants: [
        { name: 'Nav bar', code: '<IFS.NavBar stages={[{ value: "p1", label: "Page 1" }, …]} user={…} onSearch={…} onNotifications={…} />', text: 'The bar across the top of every screen: the logo, the product’s top-level pages, search, notifications and the person’s menu.', render: () => full(nav()) },
        { name: 'Side nav', code: '<IFS.SideNav title="Category" items={items} defaultValue="page-2" />', text: 'The pages of one area or one record, on the start side; groups and sections when there are many.', render: () => h('div', { style: { blockSize: '22rem', display: 'flex' } }, side()) },
        { name: 'App shell', code: '<IFS.AppShell navBar={…} sideNav={…}>{content}</IFS.AppShell>', text: 'The frame around a page: the bars stay put and only the content scrolls. Narrower than 1024 px, as here, the side nav shows as its rail.', render: () => shell({}) },
        { name: 'With a header', code: 'header={<IFS.EntityHeader … />}', text: 'A header at the top of the content area; which header goes where is on Page headers.', render: () => shell({ header: header() }) },
        { name: 'With the context bar', code: 'bottom={<IFS.ContextBar … />}', text: 'A page inside one record gets the bar at the bottom: its documents and Cooper.', render: () => shell({ header: header(), bottom: bar() }, 420) },
        { name: 'No context bar', code: 'cooper={{ prompts: […] }}', text: 'A page with no record has no bar: the Cooper button and prompts float at the bottom end.', render: () => shell({ cooper: { prompts: ['What needs my attention?'] } }, 420) },
        { name: 'With a push panel', code: 'panel={<IFS.Panel title="Panel title" />} panelMode="push"', text: 'A panel people work with together with the page: the content narrows beside it. Narrower than 1024 px, as in this row, it opens over the content instead.', render: () => shell({ header: header(), panel: h(I.Panel, { title: 'Panel title', showEvidence: false, expanded: true, onExpandedChange: noop }, slot('Panel content')), panelMode: 'push', slotLabel: 'Content' }, 420) },
        { name: 'With a panel over', code: 'panelMode="over" onPanelClose={…}', text: 'A panel that is the focus while the page stays visible as context. Esc or a click outside closes it.', render: () => shell({ header: header(), panel: h(I.Panel, { title: 'Panel title', showEvidence: false, expanded: true, onClose: noop }, slot('Panel content')), panelMode: 'over', onPanelClose: noop }, 420) },
      ],
      states: [
        { name: 'Nav bar, collapsed', code: '<IFS.NavBar collapsed … />', text: 'Narrower than 800 px the pages fold into a menu button; the current page keeps its check.', render: () => h('div', { style: { inlineSize: '100%', maxInlineSize: '36rem' } }, nav({ collapsed: true })) },
        { name: 'Side nav, folded', code: '<IFS.SideNav defaultCollapsed … />', text: 'Folds to a 48 px rail to give the content room; the expand button brings it back.', render: () => h('div', { style: { blockSize: '12rem', display: 'flex' } }, side({ defaultCollapsed: true })) },
      ],
    },
    page: PAGE,
  };
})();
