/* Nav bar and app shell showcase (Dec 17, owner): the frame alone. No page content: the content area is an empty placeholder, so the
   frame itself is what people look at. Neutral stage tabs (Page 1, 2, 3; NavBar stages, NEUTRAL). Every visual is the real kit (IFS.*). */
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
  return {
    name: 'AppShell',
    rowsWide: true,
    rows: {
      types: [
        { name: 'Nav bar', code: '<IFS.NavBar stages={[{ value: "p1", label: "Page 1" }, …]} user={…} onSearch={…} onNotifications={…} />', text: 'The bar across the top of every screen: the logo, the product’s top-level pages, search, notifications and the person’s menu.', render: () => full(nav()) },
        { name: 'Nav bar, collapsed', code: '<IFS.NavBar collapsed … />', text: 'Narrower than 800 px the page tabs fold into a menu button; the current page keeps its check.', render: () => h('div', { style: { inlineSize: '100%', maxInlineSize: '36rem' } }, nav({ collapsed: true })) },
        { name: 'Side nav', code: '<IFS.SideNav title="Category" items={items} defaultValue="page-2" />', text: 'The pages of one area or one record, on the start side; groups and sections when there are many.', render: () => h('div', { style: { blockSize: '22rem', display: 'flex' } }, side()) },
        { name: 'Side nav, folded', code: '<IFS.SideNav defaultCollapsed … />', text: 'Folds to a 48 px rail to give the content room; the expand button brings it back.', render: () => h('div', { style: { blockSize: '12rem', display: 'flex' } }, side({ defaultCollapsed: true })) },
        { name: 'App shell', code: '<IFS.AppShell navBar={…} sideNav={…}>{content}</IFS.AppShell>', text: 'The frame around a page: the bars stay put and only the content area scrolls. Narrower than 1024 px, as here, the side nav shows as its rail.', render: () => shell({}) },
        { name: 'With a header', code: 'header={<IFS.EntityHeader … />}', text: 'A header at the top of the content area; which header goes where is on Page headers.', render: () => shell({ header: header() }) },
        { name: 'With the context bar', code: 'bottom={<IFS.ContextBar … />}', text: 'A page inside one record gets the bar at the bottom: its documents and Cooper.', render: () => shell({ header: header(), bottom: h(I.ContextBar, { documents: { label: '12 documents', icon: 'system-file' }, prompts: ['Summarize this page'] }) }, 420) },
        { name: 'No context bar', code: 'cooper={{ prompts: […] }}', text: 'A page with no record has no bar: the Cooper button and prompts float at the bottom end.', render: () => shell({ cooper: { prompts: ['What needs my attention?'] } }, 420) },
        { name: 'With a push panel', code: 'panel={<IFS.Panel title="Panel title" />} panelMode="push"', text: 'A panel the person works with together with the page: the content narrows beside it. On a screen narrower than 1024 px, as in this row, it opens over the content instead.', render: () => shell({ header: header(), panel: h(I.Panel, { title: 'Panel title', showEvidence: false, expanded: true, onExpandedChange: noop }, slot('Panel content')), panelMode: 'push', slotLabel: 'Content' }, 420) },
        { name: 'With a panel over', code: 'panelMode="over" onPanelClose={…}', text: 'A panel that is the focus while the page stays visible as context. Esc or a click outside closes it.', render: () => shell({ header: header(), panel: h(I.Panel, { title: 'Panel title', showEvidence: false, expanded: true, onClose: noop }, slot('Panel content')), panelMode: 'over', onPanelClose: noop }, 420) },
      ],
    },
  };
})();
