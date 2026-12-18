/* AppShell page spec (Dec 11). The frame of every screen: nav bar, side nav, header, content, panel and bottom bar. Try it = one whole
   screen (wide). Each row is the same small shell with one slot filled differently. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  const user = { initials: 'AK', name: 'Alex Kim' };
  const NAV = [{ id: 'page-1', label: 'Page 1' }, { id: 'page-2', label: 'Page 2' }, { id: 'page-3', label: 'Page 3' }];
  const cards = () => h('div', { style: { display: 'flex', gap: 'var(--space-400)' } },
    h(I.Card, { kind: 'stat', style: { flex: 1 }, title: 'Total budget', value: '$48.2M', description: 'Across 36 projects' }),
    h(I.Card, { kind: 'stat', style: { flex: 1 }, title: 'Approved', value: '22', description: 'Ready to schedule' }));
  const page = top => h('div', { style: { padding: 'var(--layout-page-margin)', display: 'flex', flexDirection: 'column', gap: 'var(--space-600)' } }, top || null, cards());
  const shell = (p, height, top) => h('div', { style: { inlineSize: '100%' } }, h(I.AppShell, Object.assign({
    height,
    navBar: h(I.NavBar, { defaultValue: 'plan', user }),
    sideNav: h(I.SideNav, { title: 'Category', items: NAV, defaultValue: 'page-2' }),
    header: h(I.EntityHeader, { title: 'Fleet renewal', onTitleMenu: noop, status: h(I.Indicator, { type: 'gray', size: 'xs' }, 'Draft') }),
  }, p), page(top)));
  return {
    rowsWide: true,
    rowsTextFirst: true, // each variant's name and line sit above its picture
    name: 'AppShell',
    try: {
      wide: true,
      render: () => shell({ bottom: h(I.ContextBar, { documents: { label: '16 documents', icon: 'system-file' }, prompts: ['Summarize the risks'] }) }, 480),
      code: '<IFS.AppShell navBar={<IFS.NavBar … />} sideNav={<IFS.SideNav … />} header={<IFS.EntityHeader … />} bottom={<IFS.ContextBar … />}>…</IFS.AppShell>',
    },
    rows: {
      variants: [
        { name: 'With a side panel', code: 'panel={…}', text: 'A panel at the end of the content. On a wide screen it pushes the content aside; narrower than 1024 px it opens over it, as here.', render: () => shell({ panel: h(I.Panel, { title: 'Details', expanded: true, showEvidence: false }, h('p', { className: 't-body-m-regular' }, '3 of 5 tasks done.')) }, 320) },
        { name: 'No entity', code: 'cooper={…}', text: 'A page with no entity has no bar: the orb and prompts float at the bottom end.', render: () => shell({ header: null, cooper: { prompts: ['What needs my approval?'] } }, 360, h(I.PageHeader, { title: 'Projects', description: 'Every project in the portfolio.' })) },
      ],
    },
  };
})();
