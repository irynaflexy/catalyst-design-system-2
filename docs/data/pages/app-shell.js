/* AppShell page spec (Dec 11; checklist pass Dec 17 night). The frame of every screen: nav bar, side nav, header, content, panel and
   bottom bar. Owner Dec 17: the examples show the shell without page content; neutral tabs and rows. Try it = one whole shell (wide);
   the rows are two-column, where the shell is narrow and behaves as it does below 1024 (side nav as a rail, panels over the content). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  const user = { initials: 'AK', name: 'Alex Kim' };
  const STAGES = [{ value: 'p1', label: 'Page 1' }, { value: 'p2', label: 'Page 2' }, { value: 'p3', label: 'Page 3' }];
  const NAV = [{ id: 'page-1', label: 'Page 1' }, { id: 'page-2', label: 'Page 2' }, { id: 'page-3', label: 'Page 3' }];
  const MENU = [{ label: 'Activity' }];
  const P2 = ['Prompt 1', 'Prompt 2'];
  const docs = { label: '16 documents', icon: 'system-file' };
  const entity = () => h(I.EntityHeader, { title: 'Title', titleMenu: MENU });
  const shell = (p, height) => h('div', { style: { inlineSize: '100%' } }, h(I.AppShell, Object.assign({
    height,
    navBar: h(I.NavBar, { stages: STAGES, defaultValue: 'p2', user }),
    sideNav: h(I.SideNav, { title: 'Title', items: NAV, defaultValue: 'page-2' }),
    header: entity(),
  }, p)));
  return {
    name: 'AppShell',
    try: {
      wide: true,
      render: () => shell({ bottom: h(I.ContextBar, { documents: docs, prompts: P2 }) }, 420),
      code: '<IFS.AppShell navBar={<IFS.NavBar … />} sideNav={<IFS.SideNav … />} header={<IFS.EntityHeader … />} bottom={<IFS.ContextBar … />}>…</IFS.AppShell>',
    },
    rows: {
      variants: [
        { name: 'Inside an entity', code: 'header bottom', text: 'An EntityHeader on top and the ContextBar at the bottom of the content area.', render: () => shell({ bottom: h(I.ContextBar, { documents: docs }) }, 300) },
        { name: 'No entity', code: 'cooper={…}', text: 'A PageHeader and no bar: the Cooper button and prompts float at the bottom end.', render: () => shell({ header: h(I.PageHeader, { title: 'Title' }), cooper: { prompts: P2 } }, 300) },
        { name: 'With a side panel', code: 'panel={…}', text: 'A panel at the end of the content. On a wide screen it pushes the content aside; narrower than 1024 px it opens over it, as here.', render: () => shell({ panel: h(I.Panel, { title: 'Panel', expanded: true, showEvidence: false }) }, 300) },
        { name: 'No side nav', code: 'sideNav={null}', text: 'A level with only one page has no side nav; the content takes the width.', render: () => shell({ sideNav: null, bottom: h(I.ContextBar, { documents: docs }) }, 300) },
      ],
    },
    anatomy: {
      render: () => h('div', { style: { inlineSize: '100%' } }, h(I.AppShell, {
        height: 360,
        navBar: h(I.NavBar, { stages: STAGES, defaultValue: 'p2', user }),
        sideNav: h(I.SideNav, { title: 'Title', items: NAV, defaultValue: 'page-2' }),
        header: entity(),
        panel: h(I.Panel, { title: 'Panel', expanded: true, showEvidence: false }),
        bottom: h(I.ContextBar, { documents: docs }),
      })),
      parts: [
        { selector: '.ifs-app-shell__bar', at: 'start' },
        { selector: '.ifs-app-shell__side', below: true },
        { selector: '.ifs-app-shell__header .ifs-page-header__title' },
        { selector: '.ifs-app-shell__content', at: 'start' },
        { selector: '.ifs-app-shell__panel .ifs-panel__header' },
        { selector: '.ifs-app-shell__bottom', below: true },
      ],
    },
    dd: [
      { kind: 'do', cap: 'A ContextBar inside an entity', why: 'Its documents belong to the entity on screen (rule 14.18).', render: () => shell({ bottom: h(I.ContextBar, { documents: docs }) }, 240) },
      { kind: 'dont', cap: 'A ContextBar on a page with no entity', why: 'There is no single record for the documents; float the Cooper button instead.', render: () => shell({ header: h(I.PageHeader, { title: 'Title' }), bottom: h(I.ContextBar, { documents: docs }) }, 240) },
      { kind: 'do', cap: 'A side nav when there are pages to move between', why: 'Show it only when the level has more than one page (rule 14.19).', render: () => shell({ sideNav: h(I.SideNav, { title: 'Title', items: NAV, defaultValue: 'page-2', collapsed: false }) }, 240) },
      { kind: 'dont', cap: 'A side nav with one page', why: 'There is nowhere to move; leave it out and give the content the width.', render: () => shell({ sideNav: h(I.SideNav, { title: 'Title', items: [NAV[0]], defaultValue: 'page-1', collapsed: false }) }, 240) },
    ],
  };
})();
