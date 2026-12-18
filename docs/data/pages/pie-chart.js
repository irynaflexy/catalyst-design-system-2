/* Pie chart page spec (Dec 11). Try it = one chart (Dark above Light); rows = named variants and states, each with its prop
   and one line. Neutral sample data, data-viz colours only. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const row = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '36rem' } }, node);
  const fill = node => h('div', { style: { inlineSize: '100%' } }, node);
  const money = v => I.format.money(v);
  const data = [
    { label: 'Operations', value: 48.6e6 }, { label: 'Technology', value: 34.6e6 }, { label: 'Facilities', value: 26.9e6 },
    { label: 'Other', value: 17.9e6, color: 'other' },
  ];
  const mini = extra => row(h(I.PieChart, { title: 'Spend by category', data, valueLabel: 'Spend', format: money, movable: false, ...extra }));
  return {
    name: 'Pie chart',
    try: {
      wide: true,
      render: () => fill(h(I.PieChart, { title: 'Spend by category', data, valueLabel: 'Spend', format: money })),
      code: '<IFS.PieChart title="Spend by category" data={data} valueLabel="Spend" format={v => IFS.format.money(v)} />',
    },
    rows: {
      variants: [
        { name: 'Legend beside', code: 'legendPosition="beside"', text: 'The default: a list beside the pie, shares on the slices.', render: () => mini({ legendValue: 'none' }) },
        { name: 'Legend below', code: 'legendPosition="below"', text: 'The legend in a row under the pie, for a narrow card.', render: () => mini({ legendPosition: 'below', legendValue: 'none' }) },
        { name: 'Values in the legend', code: 'legendValue="value"', text: 'Every legend row also shows its amount.', render: () => mini({ legendPosition: 'below', legendValue: 'value' }) },
        { name: 'Donut', code: 'donut', text: 'The ring, the preferred look; the hole can carry the total (centerValue). It was the donut chart.', render: () => mini({ donut: true, legendValue: 'none', centerValue: '$128M', centerLabel: 'total' }) },
      ],
      states: [
        { name: 'Loading', code: 'state="loading"', text: 'A skeleton holds the plot while the data loads.', render: () => mini({ state: 'loading' }) },
        { name: 'Empty', code: 'state="empty"', text: 'No data yet; the text says when it will appear.', render: () => mini({ state: 'empty', emptyText: 'Shares show once spend is approved.' }) },
        { name: 'Error', code: 'state="error"', text: 'The data could not load; the person can try again.', render: () => mini({ state: 'error', onRetry: () => {} }) },
      ],
    },
  };
})();
