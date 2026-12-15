/* DataTable page spec (Dec 11): one real table in Try it (wide: Dark above Light); parts drawn on their own.
   Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const full = node => h('div', { style: { inlineSize: '100%' } }, node);
  const ROWS = [
    { id: 'i1', name: 'Substation transformer replacement', status: { type: 'warning', label: 'In review' }, horizon: 'FY29–FY43', term: 'Long', cost: 4.2 },
    { id: 'i2', name: 'Feeder backup tie', status: { type: 'info', label: 'New' }, horizon: 'FY30–FY50', term: 'Long', cost: 1.1 },
    { id: 'i3', name: 'Pole line rebuild', status: { type: 'accent', label: 'Shaping' }, horizon: 'FY33–FY38', term: 'Mid', cost: 2.7 },
    { id: 'i4', name: 'Protection relay upgrade', status: { type: 'accent', label: 'Shaping' }, horizon: 'FY30–FY32', term: 'Short', cost: 0.8 },
  ];
  const COLS = [
    { key: 'name', title: 'Investments', name: true, width: '1fr', truncate: 'end' },
    { key: 'status', title: 'Status', width: 160, type: 'custom', filterValue: r => r.status.label, render: r => h(I.Indicator, { type: r.status.type }, r.status.label) },
    { key: 'horizon', title: 'Horizon', width: 140, filterValue: r => r.term, filterOptions: ['Long', 'Mid', 'Short'].map(v => ({ value: v, label: v })) },
    { key: 'cost', title: 'Cost', width: 120, kind: 'number', render: r => '$' + r.cost + 'M', type: 'custom' },
  ];
  const narrow = extra => full(h(I.DataTable, Object.assign({ defaultRows: ROWS.slice(0, 3), columns: COLS, search: { placeholder: 'Search investments' } }, extra)));
  const TABS = { variant: 'segmented', items: [{ value: 'all', label: 'All' }, { value: 'long', label: 'Long term', match: r => r.term === 'Long' }] };
  return {
    name: 'DataTable',
    rowsWide: true,
    try: {
      render: () => full(h(I.DataTable, { defaultRows: ROWS, columns: COLS, filterTabs: TABS, search: { placeholder: 'Search investments' }, defaultSort: { key: 'cost', dir: 'desc' } })),
      code: '<IFS.DataTable defaultRows={rows} columns={columns} filterTabs={tabs} search={{ placeholder: "Search investments" }} defaultSort={{ key: "cost", dir: "desc" }} />',
      wide: true,
    },
    rows: {
      variants: [
        { name: 'Standard', code: 'variant="standard"', text: 'Sorted by a column; sorting flips between down and up. The default.', render: () => narrow({}) },
        { name: 'Ranked', code: 'variant="ranked"', text: 'A manual order: rows drag to re-rank and pinned rows stay on top.', render: () => narrow({ variant: 'ranked' }) },
        { name: 'Row selection', code: 'selectable', text: 'A checkbox per row; a batch bar replaces the toolbar while rows are picked.', render: () => narrow({ selectable: true, defaultSelected: ['i2'], batchActions: [{ label: 'Export', icon: 'system-download', onClick: () => {} }] }) },
      ],
      states: [
        { name: 'Loading', code: 'loading', text: 'Skeleton rows inside the table while the data loads.', render: () => narrow({ loading: true }) },
      ],
    },
    parts: {
      TableToolbar: { code: '<IFS.TableToolbar filter={…} onConfigure={…} />', text: 'The bar above the table: tabs with counts, search and column settings.',
        render: () => full(h(I.TableToolbar, { filter: h(I.SegmentedControl, { size: 's', 'aria-label': 'Show', options: [{ value: 'all', label: 'All', counter: 4 }, { value: 'l', label: 'Long', counter: 2 }] }), onConfigure: () => {} })) },
      ColumnFilter: { code: '<IFS.ColumnFilter options={…} defaultValue={["Long"]} />', text: 'Filters one column: chips, a period, a search or a range.',
        render: () => h(I.ColumnFilter, { title: 'Horizon', options: ['Long', 'Mid', 'Short'].map(v => ({ value: v, label: v })), defaultValue: ['Long'], width: 220 }) },
      ColumnSettings: { code: '<IFS.ColumnSettings columns={…} suggestions={…} />', text: 'The Columns drawer: reorder, hide and add columns.',
        render: () => full(h(I.ColumnSettings, { columns: [{ key: 'name', title: 'Investments' }, { key: 'status', title: 'Status' }, { key: 'horizon', title: 'Horizon', hidden: true }], suggestions: [{ key: 'risk', title: 'Risk score' }], onChange: () => {}, onAdd: () => {} })) },
    },
  };
})();
