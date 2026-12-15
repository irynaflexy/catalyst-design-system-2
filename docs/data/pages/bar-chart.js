/* Bar chart page spec (Dec 11). Try it = one chart (Dark above Light); rows = named variants and states, each with its
   prop and one line. Capital-planning data, data-viz colours only. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const row = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '36rem' } }, node);
  const fill = node => h('div', { style: { inlineSize: '100%' } }, node);
  const risk = [
    { label: 'Transformers', value: 82, reference: 76 }, { label: 'Overhead lines', value: 74, reference: 70 },
    { label: 'Substations', value: 66, reference: 69 }, { label: 'Underground cable', value: 58, reference: 52 },
    { label: 'Poles', value: 41, reference: 45 }, { label: 'Meters', value: 23, reference: 28 },
  ];
  const plain = risk.map(({ label, value }) => ({ label, value }));
  const mini = extra => row(h(I.BarChart, { title: 'Risk score by asset class', data: plain, valueLabel: 'Risk score', sort: true, labelWidth: 'auto', movable: false, ...extra }));
  return {
    name: 'Bar chart',
    rowsWide: true,
    try: {
      wide: true,
      render: () => fill(h(I.BarChart, { title: 'Risk score by asset class', data: risk.map(({ label, value }) => ({ label, value })), valueLabel: 'Risk score', sort: true, labelWidth: 'auto' })),
      code: '<IFS.BarChart title="Risk score by asset class" data={risk} valueLabel="Risk score" sort labelWidth="auto" />',
    },
    rows: {
      variants: [
        { name: 'Ranked', code: 'sort', text: 'Biggest first, for rankings and long category names.', render: () => mini() },
        { name: 'With target line', code: 'references={[{ value, label }]}', text: 'A dashed line marks a target or threshold across the bars.', render: () => mini({ references: [{ value: 60, label: 'Risk appetite' }] }) },
        { name: 'With peer median', code: 'reference on each datum', text: 'A tick on each bar shows the peer median.', render: () => mini({ data: risk, referenceLabel: 'Peer median' }) },
        { name: 'One bar highlighted', code: 'color on a datum', text: 'One bar in its own colour, only when it means something.', render: () => mini({ data: plain.map((d, i) => (i === 0 ? { ...d, color: 3 } : d)) }) },
      ],
      states: [
        { name: 'Loading', code: 'state="loading"', text: 'A skeleton holds the plot while the data loads.', render: () => mini({ state: 'loading' }) },
        { name: 'Empty', code: 'state="empty"', text: 'No data yet; the text says when it will appear.', render: () => mini({ state: 'empty', emptyText: 'Scores show after the next risk review.' }) },
        { name: 'Error', code: 'state="error"', text: 'The data could not load; the person can try again.', render: () => mini({ state: 'error', onRetry: () => {} }) },
      ],
    },
  };
})();
