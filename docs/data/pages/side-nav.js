/* SideNav page spec (Dec 11; neutral labels Dec 17; checklist pass Dec 17 night: row states, pinned anatomy, do and don't). The sidebar of a stage: title, collapse, sections and rows (a Tree). */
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
  const row = p => h('div', { style: { inlineSize: '15rem', display: 'flex', flexDirection: 'column' } }, h(I.NavItem, p, 'Page 1'));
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
        { name: 'Rest', text: 'A page that is not open: soft label.', render: () => row({}) },
        { name: 'Hover', code: 'state="hover"', text: 'Under the pointer: the hover fill.', render: () => row({ state: 'hover' }) },
        { name: 'Pressed', code: 'state="pressed"', text: 'While held.', render: () => row({ state: 'pressed' }) },
        { name: 'Current', code: 'value', text: 'The page on screen: the pressed fill and a full-strength label. Exactly one row is current.', render: () => row({ active: true }) },
        { name: 'Focus', code: 'state="focus"', text: 'Keyboard focus shows the focus ring.', render: () => row({ state: 'focus' }) },
        { name: 'Disabled', code: 'disabled: true', text: 'A page that cannot open right now.', render: () => row({ disabled: true }) },
        { name: 'Cooper recommended', code: 'cooper: true', text: 'Cooper suggests this page.', render: () => box(h(I.SideNav, { title: 'Title', defaultValue: 'page-1', items: [{ id: 'page-1', label: 'Page 1' }, { id: 'page-2', label: 'Page 2', cooper: true }] })) },
        { name: 'New inside', code: 'hasNew', text: 'A dot on the folded rail when a page inside changed. Rare; not on by default.', render: () => box(nav({ defaultCollapsed: true, hasNew: true })) },
      ],
    },
    anatomy: {
      render: () => h('div', { style: { blockSize: '17rem', display: 'flex' } }, h(I.SideNav, { title: 'Title', items: [{ type: 'section', label: 'Category', action: { label: 'Add page' }, items: [{ id: 'page-2', label: 'Page 2' }] }, { id: 'group-1', label: 'Group 1', children: [{ id: 'page-4', label: 'Page 4' }] }], defaultValue: 'page-4', defaultExpanded: ['group-1'] })),
      parts: [
        { selector: '.ifs-sidenav__title-text', at: 'start' },
        { selector: '.ifs-sidenav__title .ifs-icon-button' },
        { selector: '.ifs-nav-subtitle__label' },
        { selector: '.ifs-nav-subtitle .ifs-icon-button', below: true },
        { selector: '.ifs-tree__caret', below: true },
        { selector: '.ifs-tree__row[aria-current]', below: true },
      ],
    },
    dd: [
      { kind: 'do', cap: 'A side nav for several pages', why: 'Show one only when the level has more than one page to move between (rule 14.19).', render: () => box(h(I.SideNav, { title: 'Title', defaultValue: 'page-1', items: [{ id: 'page-1', label: 'Page 1' }, { id: 'page-2', label: 'Page 2' }, { id: 'page-3', label: 'Page 3' }] })) },
      { kind: 'dont', cap: 'A side nav for one page', why: 'There is nowhere to move; leave the side nav out.', render: () => box(h(I.SideNav, { title: 'Title', defaultValue: 'page-1', items: [{ id: 'page-1', label: 'Page 1' }] })) },
      { kind: 'do', cap: 'Rows are pages', why: 'Each row is a page of the level the title names (rule 14.19).', render: () => box(h(I.SideNav, { title: 'Projects', defaultValue: 'a', items: [{ id: 'a', label: 'Overview' }, { id: 'b', label: 'Budget' }, { id: 'c', label: 'Risks' }] })) },
      { kind: 'dont', cap: 'Views of one page as rows', why: 'A few views of one page are Tabs, not side nav pages.', render: () => box(h(I.SideNav, { title: 'Projects', defaultValue: 'a', items: [{ id: 'a', label: 'Table view' }, { id: 'b', label: 'Card view' }] })) },
    ],
  };
})();
