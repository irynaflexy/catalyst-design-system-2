/* Donut chart page spec (Dec 11). Try it = one chart (Dark above Light); rows = named variants and states, each with its prop
   and one line. Neutral sample data, data-viz colours only. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const row = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '36rem' } }, node);
  const fill = node => h('div', { style: { inlineSize: '100%' } }, node);
  const data = [
    { label: 'Approved', value: 46 }, { label: 'In review', value: 28 }, { label: 'Draft', value: 17 }, { label: 'On hold', value: 9, color: 'other' },
  ];
  const mini = extra => row(h(I.PieChart, { donut: true, title: 'Projects by status', data, valueLabel: 'Projects', centerValue: '100', centerLabel: 'projects', movable: false, ...extra }));
  return {
    name: 'Donut chart',
    rowsWide: true,
    try: {
      wide: true,
      render: () => fill(h(I.PieChart, { donut: true, title: 'Projects by status', data, valueLabel: 'Projects', centerValue: '100', centerLabel: 'projects' })),
      code: '<IFS.PieChart donut title="Projects by status" data={byStatus} valueLabel="Projects" centerValue="100" centerLabel="projects" />',
    },
    rows: {
      variants: [
        { name: 'With total', code: 'centerValue centerLabel', text: 'The hole carries the total and what it counts.', render: () => mini({ legendValue: 'none' }) },
        { name: 'Without total', code: 'no centerValue', text: 'An empty hole, when the total is shown elsewhere.', render: () => mini({ centerValue: undefined, centerLabel: undefined, legendValue: 'none' }) },
        { name: 'Values in the legend', code: 'legendValue="value"', text: 'Every legend row also shows its count.', render: () => mini({ legendPosition: 'below', legendValue: 'value' }) },
        { name: 'Legend below', code: 'legendPosition="below"', text: 'The legend in a row under the donut, for a narrow card.', render: () => mini({ legendPosition: 'below', legendValue: 'none' }) },
      ],
      states: [
        { name: 'Loading', code: 'state="loading"', text: 'A skeleton holds the plot while the data loads.', render: () => mini({ state: 'loading' }) },
        { name: 'Empty', code: 'state="empty"', text: 'No data yet; the text says when it will appear.', render: () => mini({ state: 'empty', emptyText: 'Statuses show once projects are added.' }) },
        { name: 'Error', code: 'state="error"', text: 'The data could not load; the person can try again.', render: () => mini({ state: 'error', onRetry: () => {} }) },
      ],
    },
  };
})();
