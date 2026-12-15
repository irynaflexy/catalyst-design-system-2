/* Table page spec (Dec 11): one real table in Try it (wide: Dark above Light), named rows below. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const full = node => h('div', { style: { inlineSize: '100%' } }, node);
  const COLS = [
    { key: 'name', title: 'Investment', type: 'description', sortable: true, sortValue: r => r.name.text },
    { key: 'owner', title: 'Owner', type: 'user' },
    { key: 'status', title: 'Status', type: 'status' },
    { key: 'cost', title: 'Cost', type: 'number', sortable: true, sortValue: r => r.costNum },
  ];
  const ROWS = [
    { id: 1, region: 'North', name: { text: 'Substation upgrade', description: 'INV-2041' }, owner: { name: 'Tom Nguyen', type: 'blue' }, status: { type: 'success', label: 'Approved' }, cost: '$4.2M', costNum: 4.2 },
    { id: 2, region: 'North', name: { text: 'Pole replacement', description: 'INV-2042' }, owner: { name: 'Ada Park', type: 'green' }, status: { type: 'warning', label: 'In review' }, cost: '$1.1M', costNum: 1.1 },
    { id: 3, region: 'South', name: { text: 'Feeder automation', description: 'INV-2043' }, owner: { name: 'Lee Chan', type: 'purple' }, status: { type: 'neutral', label: 'Draft' }, cost: '$2.7M', costNum: 2.7 },
  ];
  const narrow = extra => full(h(I.Table, Object.assign({ columns: COLS, rows: ROWS }, extra)));
  return {
    name: 'Table',
    rowsWide: true,
    try: {
      render: () => full(h(I.Table, { columns: COLS, rows: ROWS, defaultSort: { key: 'cost', dir: 'desc' } })),
      code: '<IFS.Table columns={columns} rows={rows} defaultSort={{ key: "cost", dir: "desc" }} />',
      wide: true,
    },
    rows: {
      variants: [
        { name: 'Bare table', code: 'columns rows', text: 'Columns and rows only, inside a card or panel that already names it.', render: () => narrow({}) },
        { name: 'Table card', code: 'title tabs search', text: 'With its name, filter tabs and search above it.', render: () => narrow({ title: 'Investments', search: h(I.Search, { placeholder: 'Search investments' }), tabs: h(I.SegmentedControl, { size: 's', 'aria-label': 'Show', options: ['All', 'Approved', 'In review'] }) }) },
        { name: 'Grouped', code: 'groupBy="region"', text: 'Rows under group rows that open and close.', render: () => narrow({ groupBy: 'region', defaultCollapsed: ['South'] }) },
      ],
      states: [
        { name: 'Selected row', code: 'selectedId={2}', text: 'The row whose details are open takes the selected fill.', render: () => narrow({ selectedId: 2, onRowClick: () => {} }) },
        { name: 'Loading', code: 'loading', text: 'Skeleton cells shaped by each column type.', render: () => narrow({ loading: true, loadingRows: 3 }) },
      ],
    },
  };
})();
