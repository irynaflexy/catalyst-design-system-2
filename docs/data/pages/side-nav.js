/* SideNav page spec (Dec 11; neutral labels Dec 17). The sidebar of a stage: title, collapse, sections and rows (a Tree). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  // The sidebar fills the height it is given: a fixed demo height (layout geometry, not a token)
  const box = (node, tall) => h('div', { style: { blockSize: tall ? '24rem' : '14rem', display: 'flex' } }, node);
  const ITEMS = [
    { id: 'page-1', label: 'Page 1' },
    { type: 'section', label: 'Category', action: { label: 'Add page' }, items: [{ id: 'page-2', label: 'Page 2' }, { id: 'page-3', label: 'Page 3' }] },
    { id: 'group-1', label: 'Group 1', children: [{ id: 'page-4', label: 'Page 4' }, { id: 'page-5', label: 'Page 5' }] },
    { id: 'page-6', label: 'Page 6' },
  ];
  const nav = p => h(I.SideNav, Object.assign({ title: 'Title', items: ITEMS, defaultValue: 'page-2' }, p));
  return {
    name: 'SideNav',
    try: {
      render: () => box(nav({ defaultExpanded: ['group-1'] }), true),
      code: '<IFS.SideNav title="Title" items={[…]} defaultValue="page-2" defaultExpanded={["group-1"]} />',
    },
    rows: {
      variants: [
        { name: 'Rows', code: 'items', text: 'One row per page; the current page is filled.', render: () => box(h(I.SideNav, { title: 'Title', defaultValue: 'page-1', items: [{ id: 'page-1', label: 'Page 1' }, { id: 'page-2', label: 'Page 2' }, { id: 'page-3', label: 'Page 3' }] })) },
        { name: 'Sections', code: "type: 'section'", text: 'A small heading groups rows and can carry a + button.', render: () => box(h(I.SideNav, { title: 'Title', defaultValue: 'page-2', items: [ITEMS[1]] })) },
        { name: 'Groups', code: 'children: […]', text: 'A row with children opens and closes its group.', render: () => box(h(I.SideNav, { title: 'Title', defaultValue: 'page-4', defaultExpanded: ['group-1'], items: [ITEMS[2]] })) },
        { name: 'Folder icons', code: 'icons', text: 'Folder icons, for a folder tree.', render: () => box(h(I.SideNav, { title: 'Title', icons: true, defaultValue: 'page-4', defaultExpanded: ['group-1'], items: [ITEMS[2]] })) },
        { name: 'Collapsed', code: 'collapsed', text: 'Folds to a rail with only the expand button.', render: () => box(nav({ defaultCollapsed: true })) },
      ],
      sizes: [
        { name: 'M', code: 'size="m"', text: 'The default row height of a sidebar.', render: () => box(h(I.SideNav, { title: 'Title', size: 'm', defaultValue: 'page-4', defaultExpanded: ['group-1'], items: [ITEMS[2]] })) },
        { name: 'S', code: 'size="s"', text: 'Denser rows, for a long folder tree.', render: () => box(h(I.SideNav, { title: 'Title', size: 's', defaultValue: 'page-4', defaultExpanded: ['group-1'], items: [ITEMS[2]] })) },
      ],
      states: [
        { name: 'Disabled row', code: 'disabled: true', text: 'A row that cannot open right now.', render: () => box(h(I.SideNav, { title: 'Title', defaultValue: 'page-1', items: [{ id: 'page-1', label: 'Page 1' }, { id: 'page-2', label: 'Page 2', disabled: true }] })) },
        { name: 'Cooper recommended', code: 'cooper: true', text: 'Cooper suggests this page.', render: () => box(h(I.SideNav, { title: 'Title', defaultValue: 'page-1', items: [{ id: 'page-1', label: 'Page 1' }, { id: 'page-2', label: 'Page 2', cooper: true }] })) },
        { name: 'New inside', code: 'hasNew', text: 'A dot on the collapsed rail when a page inside changed.', render: () => box(nav({ defaultCollapsed: true, hasNew: true })) },
      ],
    },
    parts: {
      NavItem: {
        code: '<IFS.NavItem active>Page 1</IFS.NavItem>',
        text: 'One sidebar row; SideNav draws its rows from items.',
        render: () => h('div', { style: { inlineSize: '100%', display: 'flex', flexDirection: 'column' } }, h(I.NavItem, { active: true }, 'Page 1'), h(I.NavItem, null, 'Page 2')),
      },
      NavSubtitle: {
        code: '<IFS.NavSubtitle action={{ label: "Add page" }}>Category</IFS.NavSubtitle>',
        text: 'The heading of a section, with an optional + button.',
        render: () => h('div', { style: { inlineSize: '100%' } }, h(I.NavSubtitle, { action: { label: 'Add page' } }, 'Category')),
      },
    },
  };
})();
