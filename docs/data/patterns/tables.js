/* Table pattern showcase (Dec 17, owner): every kind of table in the system, on its own, with no app around it. Generic content
   (a portfolio of projects), part names for controls. Every visual is the real kit (IFS.*); drawn by assets/component-page.js. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  const full = node => h('div', { style: { inlineSize: '100%' } }, node);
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
  const table = extra => full(h(I.Table, Object.assign({ columns: COLS, rows: ROWS }, extra)));
  const KIDS = ROWS.map(r => r.id === 1 ? Object.assign({}, r, { children: [
    { id: 11, name: { text: 'Phase 1 · Vehicles', description: 'PRJ-1024-1' }, owner: r.owner, status: { type: 'neutral', label: 'Draft' }, cost: '$2.4M', costNum: 2.4 },
    { id: 12, name: { text: 'Phase 2 · Charging', description: 'PRJ-1024-2' }, owner: r.owner, status: { type: 'neutral', label: 'Draft' }, cost: '$1.8M', costNum: 1.8 } ] }) : r);
  const MANY = [0, 1, 2].flatMap(k => ROWS.map(r => Object.assign({}, r, { id: r.id + k * 10 })));

  const ECOLS = [
    { key: 'line', title: 'Line item', width: '1fr' },
    { key: 'cost', title: 'Cost', kind: 'currency', editable: { min: 0 } },
    { key: 'phase', title: 'Phase', editable: { options: ['Option 1', 'Option 2', 'Option 3'].map(v => ({ value: v, label: v })) } },
  ];
  function EditDemo() {
    const [rows, setRows] = React.useState([{ id: 1, line: 'Hardware', cost: 1200000, phase: 'Option 1' }, { id: 2, line: 'Licences', cost: 450000, phase: 'Option 2' }, { id: 3, line: 'Training', cost: 80000, phase: 'Option 3' }]);
    return full(h(I.Table, { columns: ECOLS, rows, onCellEdit: (row, key, value) => setRows(rs => rs.map(r => r.id === row.id ? Object.assign({}, r, { [key]: value }) : r)) }));
  }
  const ICONS = [{ icon: 'system-edit-rename', label: 'Rename', onClick: noop }, { icon: 'system-comment', label: 'Comment', onClick: noop }];
  const CELL_COLS = [
    { key: 'name', title: 'Project', width: '1fr' },
    { key: 'note', title: 'Note', type: 'comment' },
    { key: 'done', title: 'Progress', type: 'in-progress' },
    { key: 'act', title: 'Action', type: 'action' },
    { key: 'icons', title: 'Quick actions', type: 'action-icons' },
  ];
  const CELL_ROWS = [
    { id: 1, name: 'Fleet renewal', note: 'Waiting for the cost estimate', done: 60, act: { label: 'Review', onClick: noop }, icons: ICONS },
    { id: 2, name: 'Office upgrade', note: 'Ready to submit', done: 90, act: { label: 'Submit', onClick: noop }, icons: ICONS },
  ];

  // DataTable: the table with the pattern's behaviour built in
  const DROWS = [
    { id: 'p1', name: 'Fleet renewal', owner: 'Alex Kim', status: 'Approved', start: new Date(2027, 0, 10), cost: 4200000 },
    { id: 'p2', name: 'Office upgrade', owner: 'Sam Lee', status: 'In review', start: new Date(2027, 3, 2), cost: 1100000 },
    { id: 'p3', name: 'Data platform', owner: 'Jordan Patel', status: 'Draft', start: new Date(2027, 6, 15), cost: 2700000 },
    { id: 'p4', name: 'Warehouse expansion', owner: 'Riley Chen', status: 'Draft', start: new Date(2028, 1, 1), cost: 800000 },
    { id: 'p5', name: 'Customer portal', owner: 'Alex Kim', status: 'In review', start: new Date(2027, 9, 20), cost: 1900000 },
  ];
  const TONE = { Approved: 'success', 'In review': 'warning', Draft: 'gray' };
  const DCOLS = [
    { key: 'name', title: 'Project', name: true, width: '1fr', truncate: 'end' },
    { key: 'owner', title: 'Owner', width: 160 },
    { key: 'status', title: 'Status', width: 140, type: 'custom', filterValue: r => r.status, render: r => h(I.Indicator, { type: TONE[r.status] }, r.status) },
    { key: 'start', title: 'Start', kind: 'date', width: 136, render: r => I.format.date(r.start), type: 'custom' },
    { key: 'cost', title: 'Budget', kind: 'currency', width: 120 },
  ];
  const TABS = { variant: 'segmented', items: [{ value: 'all', label: 'Tab 1' }, { value: 't2', label: 'Tab 2', match: r => r.status !== 'Draft' }, { value: 't3', label: 'Tab 3', match: r => r.status === 'Draft' }] };
  const data = extra => full(h(I.DataTable, Object.assign({ defaultRows: DROWS, columns: DCOLS, filterTabs: TABS, search: { placeholder: 'Search projects' }, defaultSort: { key: 'cost', dir: 'desc' } }, extra)));

  // Review table: before → after for each record, grouped
  const REVIEW = [
    { id: 1, group: 'Biggest gainers', name: 'Fleet renewal', type: 'Category 1', total: { from: '$3.1M', to: '$4.4M' }, change: { value: '+$1.3M', direction: 'up' }, ratio: { from: '2.6', to: '3.7' } },
    { id: 2, group: 'Biggest gainers', name: 'Data platform', type: 'Category 2', total: { from: '$2.8M', to: '$3.4M' }, change: { value: '+$0.6M', direction: 'up' }, ratio: { from: '1.9', to: '2.3' } },
    { id: 3, group: 'Lost the most value', name: 'Office upgrade', type: 'Category 1', total: { from: '$1.6M', to: '$1.1M' }, change: { value: '−$0.5M', direction: 'down' }, ratio: { from: '1.6', to: '1.1' } },
    { id: 4, group: 'Unchanged', name: 'Warehouse expansion', type: 'Category 3', total: { from: '$0.8M', to: '$0.8M' }, ratio: { from: '1.4', to: '1.4' } },
  ];
  // Approval chain table: who approves, in order
  const CHAIN = [
    { id: 'u1', name: 'Alex Kim', role: 'Project owner', avatar: { initials: 'AK', type: 'blue' }, status: 'success' },
    { id: 'u2', name: 'Sam Lee', role: 'Finance lead', avatar: { initials: 'SL', type: 'green' }, status: 'success', note: { text: 'Budget checked against the plan.', authorId: 'u2' } },
    { id: 'u3', name: 'Jordan Patel', role: 'Portfolio manager', avatar: { initials: 'JP', type: 'purple' }, status: 'awaiting' },
    { id: 'u4', name: 'Riley Chen', role: 'Executive sponsor', avatar: { initials: 'RC', type: 'orange' }, status: 'empty' },
  ];
  function ChainDemo() {
    const [chain, setChain] = React.useState(CHAIN);
    return full(h(I.ApprovalChainTable, { approvers: chain, onChange: setChain, currentUserId: 'u1', ownerId: 'u1', filterable: false }));
  }

  return {
    name: 'Table',
    rowsWide: true,
    rows: {
      types: [
        { name: 'Bare table', code: '<IFS.Table columns={columns} rows={rows} />', text: 'Columns and rows only. Use it inside a card or panel that already names it.', render: () => table({}) },
        { name: 'Table card', code: '<IFS.Table title="Projects" tabs={…} search={…} />', text: 'With its name, filter tabs and search above it: a table that stands on its own on a page.', render: () => table({ title: 'Projects', search: h(I.Search, { placeholder: 'Search projects' }), tabs: h(I.SegmentedControl, { size: 's', 'aria-label': 'Show', options: ['Tab 1', 'Tab 2', 'Tab 3'] }) }) },
        { name: 'Grouped', code: 'groupBy="region" defaultCollapsed={["South"]}', text: 'Rows under group rows that open and close, when the list has a natural grouping.', render: () => table({ groupBy: 'region', defaultCollapsed: ['South'] }) },
        { name: 'Expandable', code: 'expandable defaultExpanded={[1]}', text: 'One level of child rows in the same columns, such as a project and its phases. Only where the context needs it; flat is the default.', render: () => full(h(I.Table, { columns: COLS, rows: KIDS, expandable: true, defaultExpanded: [1], expandLabel: (r, open) => `${open ? 'Hide' : 'Show'} child rows of ${r.name.text}` })) },
        { name: 'Inline-editable', code: 'columns[].editable onCellEdit={…}', text: 'Cells edit in place: Enter or double-click edits, Enter or leaving saves, Esc cancels. For values people adjust in bulk.', render: () => h(EditDemo) },
        { name: 'Sticky header', code: 'stickyHeader maxHeight={200}', text: 'The header row stays put while the rows scroll under it. For long tables in a fixed height.', render: () => full(h(I.Table, { columns: COLS, rows: MANY, stickyHeader: true, maxHeight: 200 })) },
        { name: 'More cell types', code: 'type="comment" · "in-progress" · "action" · "action-icons"', text: 'Cells beyond text, person, status and number, for lists that need them. Clicks in them never open the row.', render: () => full(h(I.Table, { columns: CELL_COLS, rows: CELL_ROWS })) },
        { name: 'Data table with toolbar', code: '<IFS.DataTable columns={columns} defaultRows={rows} filterTabs={tabs} search={…} />', text: 'Any list of records people work through: filter tabs, search, sort, column filters with counts, preview and row actions built in.', render: () => data({ onPreview: noop, rowActions: () => [{ label: 'Rename', onClick: noop }, { label: 'Delete', onClick: noop }] }) },
        { name: 'Ranked', code: '<IFS.DataTable variant="ranked" … />', text: 'A manual order people set: rows drag to re-rank and pinned rows stay on top. Sorting is a temporary override.', render: () => data({ variant: 'ranked', defaultSort: undefined }) },
        { name: 'Row selection and batch actions', code: 'selectable batchActions={[…]}', text: 'A checkbox per row; while rows are picked, a batch bar takes the toolbar’s place.', render: () => data({ selectable: true, defaultSelected: ['p2', 'p3'], batchActions: [{ label: 'Action 1', icon: 'system-download', onClick: noop }, { label: 'Delete', danger: true, onClick: noop }] }) },
        { name: 'Fixed height with Show more', code: 'title="Projects" fixedHeight maxHeight={260}', text: 'One of several tables on a page: a titled card that folds and shows more rows on request.', render: () => data({ title: 'Projects', collapsible: true, fixedHeight: true, maxHeight: 260, filterTabs: undefined }) },
        { name: 'Review table', code: '<IFS.TableReview rows={rows} defaultCollapsed={["Unchanged"]} />', text: 'Before and after for each record on a review step, grouped by how much it changed.', render: () => full(h(I.TableReview, { rows: REVIEW, defaultCollapsed: ['Unchanged'], labels: { name: 'Project', type: 'Category' } })) },
        { name: 'Approval chain table', code: '<IFS.ApprovalChainTable approvers={approvers} currentUserId="u1" ownerId="u1" />', text: 'Who approves, in order, with each person’s status and note. Owners can send a reminder to whoever is next.', render: () => h(ChainDemo) },
        { name: 'Loading', code: 'loading', text: 'Skeleton cells shaped by each column type while the rows load.', render: () => table({ loading: true, loadingRows: 3 }) },
        { name: 'Empty', code: 'empty={{ heading, body, primaryAction }}', text: 'A table with no rows yet says what to do next; a search with no match keeps the toolbar.', render: () => data({ defaultRows: [], empty: { heading: 'No projects yet', body: 'Create the first project to start planning.', primaryAction: { label: 'Create project', onClick: noop } } }) },
      ],
    },
  };
})();
