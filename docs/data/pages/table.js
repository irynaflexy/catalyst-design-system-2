/* Table page spec (Dec 11): one real table in Try it (wide: Dark above Light), named rows below. Every visual is the real kit (IFS.*).
   Dec 17 checklist pass: two-column rows (each table scrolls sideways inside its picture), pinned anatomy, do and don't. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  // a table wider than its picture scrolls sideways inside it, as tables do on narrow screens (rule 3.23)
  const full = node => h('div', { style: { inlineSize: '100%', minInlineSize: 0, overflowX: 'auto' } }, node);
  const COLS = [
    { key: 'name', title: 'Project', type: 'description', sortable: true, sortValue: r => r.name.text },
    { key: 'owner', title: 'Owner', type: 'user' },
    { key: 'status', title: 'Status', type: 'status' },
    { key: 'cost', title: 'Budget', type: 'number', sortable: true, sortValue: r => r.costNum },
  ];
  const ROWS = [
    { id: 1, region: 'North', name: { text: 'Fleet renewal', description: 'PRJ-1024' }, owner: { name: 'Alex Kim', type: 'blue' }, status: { type: 'success', label: 'Approved' }, cost: '$4.2M', costNum: 4.2 },
    { id: 2, region: 'North', name: { text: 'Office upgrade', description: 'PRJ-1025' }, owner: { name: 'Sam Lee', type: 'green' }, status: { type: 'warning', label: 'In review' }, cost: '$1.1M', costNum: 1.1 },
    { id: 3, region: 'South', name: { text: 'Data platform', description: 'PRJ-1026' }, owner: { name: 'Jordan Patel', type: 'purple' }, status: { type: 'neutral', label: 'Draft' }, cost: '$2.7M', costNum: 2.7 },
  ];
  // Variant data (owner Dec 17: the Table page shows every decided kind, not only the simple one)
  const KIDS = ROWS.map(r => r.id === 1 ? Object.assign({}, r, { children: [
    { id: 11, name: { text: 'Phase 1 · Vehicles', description: 'PRJ-1024-1' }, owner: r.owner, status: { type: 'neutral', label: 'Draft' }, cost: '$4.2M', costNum: 4.2 },
    { id: 12, name: { text: 'Phase 2 · Charging', description: 'PRJ-1024-2' }, owner: r.owner, status: { type: 'neutral', label: 'Draft' }, cost: '$3.6M', costNum: 3.6 } ] }) : r);
  const MANY = [0, 1, 2].flatMap(k => ROWS.map(r => Object.assign({}, r, { id: r.id + k * 10, name: { text: r.name.text, description: r.name.description.replace(/\d$/, d => String((+d + k * 3) % 10)) } })));
  const ECOLS = [
    { key: 'line', title: 'Line item', width: '1fr' },
    { key: 'cost', title: 'Cost', kind: 'currency', editable: { min: 0 } },
    { key: 'phase', title: 'Phase', editable: { options: [{ value: 'Design', label: 'Design' }, { value: 'Build', label: 'Build' }, { value: 'Run', label: 'Run' }] } },
  ];
  function EditDemo() {
    const [rows, setRows] = React.useState([{ id: 1, line: 'Hardware', cost: 1200000, phase: 'Build' }, { id: 2, line: 'Licences', cost: 450000, phase: 'Design' }, { id: 3, line: 'Training', cost: 80000, phase: 'Run' }]);
    return full(h(I.Table, { columns: ECOLS, rows, onCellEdit: (row, key, value) => setRows(rs => rs.map(r => r.id === row.id ? Object.assign({}, r, { [key]: value }) : r)) }));
  }
  const CELL_COLS = [
    { key: 'name', title: 'Project', width: '1fr' },
    { key: 'note', title: 'Note', type: 'comment' },
    { key: 'done', title: 'Progress', type: 'in-progress' },
    { key: 'act', title: 'Action', type: 'action' },
    { key: 'icons', title: 'Quick actions', type: 'action-icons' },
  ];
  const ICONS = [{ icon: 'system-edit-rename', label: 'Rename', onClick: () => {} }, { icon: 'system-comment', label: 'Comment', onClick: () => {} }];
  const CELL_ROWS = [
    { id: 1, name: 'Fleet renewal', note: 'Waiting for the cost estimate', done: 60, act: { label: 'Review', onClick: () => {} }, icons: ICONS },
    { id: 2, name: 'Office upgrade', note: 'Ready to submit', done: 90, act: { label: 'Submit', onClick: () => {} }, icons: ICONS },
  ];
  const narrow = extra => full(h(I.Table, Object.assign({ columns: COLS, rows: ROWS }, extra)));
  return {
    name: 'Table',
    try: {
      render: () => full(h(I.Table, { columns: COLS, rows: ROWS, defaultSort: { key: 'cost', dir: 'desc' } })),
      code: '<IFS.Table columns={columns} rows={rows} defaultSort={{ key: "cost", dir: "desc" }} />',
      wide: true,
    },
    rows: {
      variants: [
        { name: 'Bare table', code: 'columns rows', text: 'Columns and rows only, inside a card or panel that already names it.', render: () => narrow({}) },
        { name: 'Table card', code: 'title tabs search', text: 'With its name, filter tabs and search above it.', render: () => narrow({ title: 'Projects', search: h(I.Search, { placeholder: 'Search projects' }), tabs: h(I.SegmentedControl, { size: 's', 'aria-label': 'Show', options: ['Tab 1', 'Tab 2', 'Tab 3'] }) }) },
        { name: 'Grouped', code: 'groupBy="region"', text: 'Rows under group rows that open and close.', render: () => narrow({ groupBy: 'region', defaultCollapsed: ['South'] }) },
        { name: 'Expandable', code: 'expandable defaultExpanded={[1]}', text: 'One level of child rows in the same columns, e.g. a project and its phases. Use only where the context needs it; flat is the default.', render: () => full(h(I.Table, { columns: COLS, rows: KIDS, expandable: true, defaultExpanded: [1], expandLabel: (r, open) => `${open ? 'Hide' : 'Show'} child rows of ${r.name.text}` })) },
        { name: 'Inline-editable', code: "columns[].editable + onCellEdit", text: 'Cells edit in place: Enter or double-click edits, Enter or leaving saves, Esc cancels; no ✓ / ✕ in the cell. The table becomes a grid you move through with the arrow keys.', render: () => h(EditDemo) },
        { name: 'Sticky header', code: 'stickyHeader maxHeight={200}', text: 'The header row stays put and only the rows scroll, in their own area under it. Off by default; for long tables in a fixed height.', render: () => full(h(I.Table, { columns: COLS, rows: MANY, stickyHeader: true, maxHeight: 200 })) },
        { name: 'More cell types', code: "type comment · in-progress · action · action-icons", text: 'Cells beyond text, user, status and number, for screens that need them. Clicks in them never open the row.', render: () => full(h(I.Table, { columns: CELL_COLS, rows: CELL_ROWS })) },
      ],
      states: [
        { name: 'Selected row', code: 'selectedId={2}', text: 'The row whose details are open takes the selected fill.', render: () => narrow({ selectedId: 2, onRowClick: () => {} }) },
        { name: 'Loading', code: 'loading', text: 'Skeleton cells shaped by each column type.', render: () => narrow({ loading: true, loadingRows: 3 }) },
      ],
    },
    // Dec 17: one pinned picture of the bare table: the header parts above, the cell types below
    anatomy: {
      render: () => full(h(I.Table, { columns: [
        { key: 'name', title: 'Project', type: 'description', sortable: true, sortValue: r => r.name.text },
        { key: 'owner', title: 'Owner', type: 'user', filter: { applied: false, onClick: () => {} } },
        { key: 'status', title: 'Status', type: 'status', hint: 'Where the project is in its approval.' },
        { key: 'cost', title: 'Budget', type: 'number' },
      ], rows: ROWS.slice(0, 2) })),
      parts: [
        { selector: '.ifs-table__th-label', at: 'text' },
        { selector: '.ifs-table-sort' },
        { selector: '.ifs-table-filter' },
        { selector: '.ifs-table__hint' },
        { selector: '.ifs-table__row--content:last-child .ifs-table__td--primary', below: true, at: 'start' },
        { selector: '.ifs-table__row--content:last-child .ifs-table__td--user', below: true },
        { selector: '.ifs-table__row--content:last-child .ifs-table__td--status', below: true },
        { selector: '.ifs-table__row--content:last-child .ifs-table__td--number', below: true },
      ],
    },
    dd: [
      { kind: 'do', cap: 'Every row, narrowed with filters', why: 'Filter tabs with counts, so nothing is hidden on another page.', render: () => full(h(I.Table, { columns: [COLS[0], COLS[3]], rows: ROWS, tabs: h(I.SegmentedControl, { size: 's', 'aria-label': 'Show', options: ['All 3', 'Approved 1', 'Draft 1'] }) })) },
      { kind: 'dont', cap: 'Pages of rows', why: 'Tables show every row; no pagination.', render: () => h('div', { style: { display: 'flex', flexDirection: 'column', gap: 'var(--space-300)', inlineSize: '100%' } }, full(h(I.Table, { columns: [COLS[0], COLS[3]], rows: ROWS.slice(0, 2) })), h(I.Pager, { page: 1, total: 5, onChange: () => {} })) },
      { kind: 'do', cap: 'Numbers at the end of the cell', why: 'Digits line up, so amounts compare at a glance.', render: () => full(h(I.Table, { columns: [COLS[0], COLS[3]], rows: ROWS })) },
      { kind: 'dont', cap: 'Numbers at the start', why: 'Amounts of different lengths no longer line up.', render: () => full(h(I.Table, { columns: [COLS[0], { key: 'cost', title: 'Budget', width: 120 }], rows: ROWS })) },
    ],
  };
})();
