/* SideNav page spec (Dec 11). The sidebar of a stage: title, collapse, sections and rows (a Tree). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  // The sidebar fills the height it is given: a fixed demo height (layout geometry, not a token)
  const box = (node, tall) => h('div', { style: { blockSize: tall ? '24rem' : '14rem', display: 'flex' } }, node);
  const ITEMS = [
    { id: 'overview', label: 'Overview' },
    { type: 'section', label: 'Portfolios', action: { label: 'Add portfolio' }, items: [{ id: 'capital', label: 'Capital plan 2027' }, { id: 'ops', label: 'Operations' }] },
    { id: 'scenarios', label: 'Scenarios', children: [{ id: 'base', label: 'Base case' }, { id: 'growth', label: 'High growth' }] },
    { id: 'reports', label: 'Reports' },
  ];
  const nav = p => h(I.SideNav, Object.assign({ title: 'Plan', items: ITEMS, defaultValue: 'capital' }, p));
  return {
    name: 'SideNav',
    try: {
      render: () => box(nav({ defaultExpanded: ['scenarios'] }), true),
      code: '<IFS.SideNav title="Plan" items={[…]} defaultValue="capital" defaultExpanded={["scenarios"]} />',
    },
    rows: {
      variants: [
        { name: 'Rows', code: 'items', text: 'One row per page; the current page is filled.', render: () => box(h(I.SideNav, { title: 'Value', defaultValue: 'active', items: [{ id: 'active', label: 'Active framework' }, { id: 'models', label: 'Value models' }, { id: 'measures', label: 'Measures' }] })) },
        { name: 'Sections', code: "type: 'section'", text: 'A small heading groups rows and can carry a + button.', render: () => box(h(I.SideNav, { title: 'Plan', defaultValue: 'capital', items: [ITEMS[1]] })) },
        { name: 'Groups', code: 'children: […]', text: 'A row with children opens and closes its group.', render: () => box(h(I.SideNav, { title: 'Plan', defaultValue: 'base', defaultExpanded: ['scenarios'], items: [ITEMS[2]] })) },
        { name: 'Folder icons', code: 'icons', text: 'Folder icons, for a folder tree such as the Plan portfolios.', render: () => box(h(I.SideNav, { title: 'Plan', icons: true, defaultValue: 'base', defaultExpanded: ['scenarios'], items: [ITEMS[2]] })) },
        { name: 'Collapsed', code: 'collapsed', text: 'Folds to a rail with only the expand button.', render: () => box(nav({ defaultCollapsed: true })) },
      ],
      sizes: [
        { name: 'M', code: 'size="m"', text: 'The default row height of a sidebar.', render: () => box(h(I.SideNav, { title: 'Plan', size: 'm', defaultValue: 'base', defaultExpanded: ['scenarios'], items: [ITEMS[2]] })) },
        { name: 'S', code: 'size="s"', text: 'Denser rows, for a long folder tree.', render: () => box(h(I.SideNav, { title: 'Plan', size: 's', defaultValue: 'base', defaultExpanded: ['scenarios'], items: [ITEMS[2]] })) },
      ],
      states: [
        { name: 'Disabled row', code: 'disabled: true', text: 'A row that cannot open right now.', render: () => box(h(I.SideNav, { title: 'Value', defaultValue: 'active', items: [{ id: 'active', label: 'Active framework' }, { id: 'draft', label: 'Draft framework', disabled: true }] })) },
        { name: 'Cooper recommended', code: 'cooper: true', text: 'Cooper suggests this page.', render: () => box(h(I.SideNav, { title: 'Value', defaultValue: 'active', items: [{ id: 'active', label: 'Active framework' }, { id: 'gaps', label: 'Coverage gaps', cooper: true }] })) },
        { name: 'New inside', code: 'hasNew', text: 'A dot on the collapsed rail when a page inside changed.', render: () => box(nav({ defaultCollapsed: true, hasNew: true })) },
      ],
    },
    parts: {
      NavItem: {
        code: '<IFS.NavItem active>Capital plan 2027</IFS.NavItem>',
        text: 'One sidebar row; SideNav draws its rows from items.',
        render: () => h('div', { style: { inlineSize: '100%', display: 'flex', flexDirection: 'column' } }, h(I.NavItem, { active: true }, 'Capital plan 2027'), h(I.NavItem, null, 'Operations')),
      },
      NavSubtitle: {
        code: '<IFS.NavSubtitle action={{ label: "Add portfolio" }}>Portfolios</IFS.NavSubtitle>',
        text: 'The heading of a section, with an optional + button.',
        render: () => h('div', { style: { inlineSize: '100%' } }, h(I.NavSubtitle, { action: { label: 'Add portfolio' } }, 'Portfolios')),
      },
    },
  };
})();
