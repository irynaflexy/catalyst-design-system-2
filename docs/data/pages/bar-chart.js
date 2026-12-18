/* Bar chart page spec (Dec 11). Try it = one chart (Dark above Light); rows = named variants and states, each with its
   prop and one line. Sample budget data, data-viz colours only. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const row = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '36rem' } }, node);
  const fill = node => h('div', { style: { inlineSize: '100%' } }, node);
  const items = [
    { label: 'Operations', value: 82, reference: 76 }, { label: 'Technology', value: 74, reference: 70 },
    { label: 'Facilities', value: 66, reference: 69 }, { label: 'Marketing', value: 58, reference: 52 },
    { label: 'Finance', value: 41, reference: 45 }, { label: 'HR', value: 23, reference: 28 },
  ];
  const plain = items.map(({ label, value }) => ({ label, value }));
  const mini = extra => row(h(I.BarChart, { title: 'Budget used by department', data: plain, valueLabel: 'Budget used (%)', sort: true, labelWidth: 'auto', movable: false, ...extra }));
  return {
    name: 'Bar chart',
    rowsWide: true,
    try: {
      wide: true,
      render: () => fill(h(I.BarChart, { title: 'Budget used by department', data: items.map(({ label, value }) => ({ label, value })), valueLabel: 'Budget used (%)', sort: true, labelWidth: 'auto' })),
      code: '<IFS.BarChart title="Budget used by department" data={data} valueLabel="Budget used (%)" sort labelWidth="auto" />',
    },
    rows: {
      variants: [
        { name: 'Ranked', code: 'sort', text: 'Biggest first, for rankings and long category names.', render: () => mini() },
        { name: 'With target line', code: 'references={[{ value, label }]}', text: 'A dashed line marks a target or threshold across the bars.', render: () => mini({ references: [{ value: 60, label: 'Target' }] }) },
        { name: 'With reference ticks', code: 'reference on each datum', text: 'A tick on each bar shows a reference value, such as last year.', render: () => mini({ data: items, referenceLabel: 'Last year' }) },
        { name: 'One bar highlighted', code: 'color on a datum', text: 'One bar in its own colour, only when it means something.', render: () => mini({ data: plain.map((d, i) => (i === 0 ? { ...d, color: 3 } : d)) }) },
      ],
      states: [
        { name: 'Loading', code: 'state="loading"', text: 'A skeleton holds the plot while the data loads.', render: () => mini({ state: 'loading' }) },
        { name: 'Empty', code: 'state="empty"', text: 'No data yet; the text says when it will appear.', render: () => mini({ state: 'empty', emptyText: 'Data shows after the first quarter closes.' }) },
        { name: 'Error', code: 'state="error"', text: 'The data could not load; the person can try again.', render: () => mini({ state: 'error', onRetry: () => {} }) },
      ],
    },
  };
})();
