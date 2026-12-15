/* Tree page spec (Dec 11). Rows at any depth: the side nav rows, the Plan folder tree, a tree in a panel or picker. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '20rem' } }, node);
  const ITEMS = [
    { id: 'capital', label: 'Capital plan 2027', children: [{ id: 'mains', label: 'Water mains' }, { id: 'plant', label: 'Treatment plant upgrades' }] },
    { id: 'grid', label: 'Grid reliability', children: [{ id: 'subs', label: 'Substations', children: [{ id: 'north', label: 'North substation' }] }, { id: 'feeders', label: 'Feeders' }] },
    { id: 'fleet', label: 'Fleet renewal' },
  ];
  const SHORT = [{ id: 'capital', label: 'Capital plan 2027', children: [{ id: 'mains', label: 'Water mains' }, { id: 'plant', label: 'Treatment plant' }] }];
  const tree = p => wrap(h(I.Tree, Object.assign({ 'aria-label': 'Portfolios', items: SHORT, defaultValue: 'mains', defaultExpanded: ['capital'] }, p)));
  return {
    name: 'Tree',
    try: {
      render: () => wrap(h(I.Tree, { 'aria-label': 'Portfolios', icons: true, items: ITEMS, defaultValue: 'mains', defaultExpanded: ['capital', 'grid'] })),
      code: '<IFS.Tree aria-label="Portfolios" icons items={[…]} defaultValue="mains" defaultExpanded={["capital", "grid"]} />',
    },
    rows: {
      variants: [
        { name: 'Navigation', code: 'no role', text: 'The default: every row and caret is its own Tab stop, as in the side nav.', render: () => tree({}) },
        { name: 'Data tree', code: 'role="tree"', text: 'One Tab stop and the arrow keys, for a tree in a panel or picker.', render: () => tree({ role: 'tree', icons: true }) },
        { name: 'Icons on the first level', code: 'icons={[true]}', text: 'Folder icons by level: here only the top level has them.', render: () => tree({ icons: [true] }) },
      ],
      sizes: [
        { name: 'S', code: 'size="s"', text: 'Short rows. The default.', render: () => tree({}) },
        { name: 'M', code: 'size="m"', text: 'Tall rows, the height of side nav rows.', render: () => tree({ size: 'm' }) },
      ],
      states: [
        { name: 'Closed group', code: 'defaultExpanded={[]}', text: 'Only the group row shows; its caret opens it.', render: () => tree({ defaultExpanded: [] }) },
        { name: 'Disabled row', code: 'disabled: true', text: 'A row that cannot open right now.', render: () => wrap(h(I.Tree, { 'aria-label': 'Portfolios', defaultValue: 'mains', items: [{ id: 'mains', label: 'Water mains' }, { id: 'archive', label: 'Archived plans', disabled: true }] })) },
        { name: 'Cooper recommended', code: 'cooper: true', text: 'Cooper suggests this row.', render: () => wrap(h(I.Tree, { 'aria-label': 'Portfolios', defaultValue: 'mains', items: [{ id: 'mains', label: 'Water mains' }, { id: 'risk', label: 'High-risk assets', cooper: true }] })) },
      ],
    },
    parts: {
      SideNavTree: { code: '<IFS.SideNav icons items={[…]} />', text: 'The old Plan folder tree, kept until 3.0. Write SideNav with icons, or Tree.', render: () => tree({ icons: true }) },
    },
  };
})();
