/* Tree page spec (Dec 11). Rows at any depth: the side nav rows, a folder tree, a tree in a panel or picker. Neutral labels Dec 17; checklist pass Dec 17 night: pinned anatomy, do and don't. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '20rem' } }, node);
  const ITEMS = [
    { id: 'group-1', label: 'Group 1', children: [{ id: 'item-1', label: 'Item 1' }, { id: 'item-2', label: 'Item 2' }] },
    { id: 'group-2', label: 'Group 2', children: [{ id: 'group-3', label: 'Group 3', children: [{ id: 'item-3', label: 'Item 3' }] }, { id: 'item-4', label: 'Item 4' }] },
    { id: 'item-5', label: 'Item 5' },
  ];
  const SHORT = [{ id: 'group-1', label: 'Group 1', children: [{ id: 'item-1', label: 'Item 1' }, { id: 'item-2', label: 'Item 2' }] }];
  const tree = p => wrap(h(I.Tree, Object.assign({ 'aria-label': 'Items', items: SHORT, defaultValue: 'item-1', defaultExpanded: ['group-1'] }, p)));
  return {
    name: 'Tree',
    try: {
      render: () => wrap(h(I.Tree, { 'aria-label': 'Items', icons: true, items: ITEMS, defaultValue: 'item-1', defaultExpanded: ['group-1', 'group-2'] })),
      code: '<IFS.Tree aria-label="Items" icons items={[…]} defaultValue="item-1" defaultExpanded={["group-1", "group-2"]} />',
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
        { name: 'Selected', code: 'value', text: 'The row picked or open: the selected fill and a full-strength label.', render: () => tree({}) },
        { name: 'Closed group', code: 'defaultExpanded={[]}', text: 'Only the group row shows; its caret opens it.', render: () => tree({ defaultExpanded: [] }) },
        { name: 'Disabled row', code: 'disabled: true', text: 'A row that cannot open right now.', render: () => wrap(h(I.Tree, { 'aria-label': 'Items', defaultValue: 'item-1', items: [{ id: 'item-1', label: 'Item 1' }, { id: 'item-2', label: 'Item 2', disabled: true }] })) },
        { name: 'Cooper recommended', code: 'cooper: true', text: 'Cooper suggests this row.', render: () => wrap(h(I.Tree, { 'aria-label': 'Items', defaultValue: 'item-1', items: [{ id: 'item-1', label: 'Item 1' }, { id: 'item-2', label: 'Item 2', cooper: true }] })) },
      ],
    },
    // The old-name part comes before the anatomy: gen-components looks for it in the first part list
    parts: {
      SideNavTree: { code: '<IFS.SideNav icons items={[…]} />', text: 'The old folder tree, kept until 3.0. Write SideNav with icons, or Tree.', render: () => tree({ icons: true }) },
    },
    anatomy: {
      render: () => h('div', { style: { inlineSize: '8rem' } }, h(I.Tree, { 'aria-label': 'Items', icons: true, defaultValue: 'item-1', defaultExpanded: ['group-1'], items: [{ id: 'group-1', label: 'Group 1', children: [{ id: 'item-1', label: 'Item 1' }, { id: 'item-2', label: 'Item 2' }] }] })),
      parts: [
        { selector: '.ifs-tree__caret', below: true },
        { selector: '.ifs-tree__folder' },
        { selector: '.ifs-tree__row--group .ifs-tree__label', at: 'start' },
        { selector: '.ifs-tree__children', below: true, at: 'start' },
        { selector: '.ifs-tree__children .ifs-tree__row:not(.is-current)', below: true },
      ],
    },
    dd: [
      { kind: 'do', cap: 'Open the group that holds the selected row', why: 'People see where they are without opening anything.', render: () => tree({}) },
      { kind: 'dont', cap: 'The selected row hidden in a closed group', why: 'Nothing on screen says which row is open.', render: () => tree({ defaultExpanded: [] }) },
      { kind: 'do', cap: 'Rows with a name only', why: 'A row is a name, with a caret and a folder icon where it needs them.', render: () => tree({ icons: true }) },
      { kind: 'dont', cap: 'Columns of data in a tree', why: 'Tree is a list tree: rows, carets and folder icons only (rule 14.16).', render: () => wrap(h(I.Tree, { 'aria-label': 'Items', defaultValue: 'item-1', defaultExpanded: ['group-1'], items: [{ id: 'group-1', label: 'Group 1 · $2.4M · Approved', children: [{ id: 'item-1', label: 'Item 1 · $1.1M · Draft' }, { id: 'item-2', label: 'Item 2 · $1.3M · Draft' }] }] })) },
    ],
  };
})();
