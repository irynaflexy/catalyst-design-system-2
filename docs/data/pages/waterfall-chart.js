/* Waterfall chart page spec (Dec 11). Try it = one chart (Dark above Light); rows = named variants and states, each with its
   prop and one line. Neutral sample data, data-viz colours only. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const row = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '36rem' } }, node);
  const fill = node => h('div', { style: { inlineSize: '100%' } }, node);
  const money = v => `$${Math.round(v / 1e6)}M`;
  const bridge = [
    { label: 'Approved', value: 120e6, total: true }, { label: 'Scope added', value: 18e6 }, { label: 'Savings', value: -9e6 },
    { label: 'Deferrals', value: -14e6 }, { label: 'Inflation', value: 7e6 }, { label: 'Forecast', total: true },
  ];
  const value = [{ label: 'Baseline', value: 80e6, total: true }, { label: 'New benefits', value: 26e6 }, { label: 'Lost benefits', value: -11e6 }, { label: 'Total', total: true }];
  const mini = extra => row(h(I.WaterfallChart, { title: 'Budget bridge FY26', data: bridge, better: 'decrease', format: money, movable: false, ...extra }));
  return {
    name: 'Waterfall chart',
    rowsWide: true,
    try: {
      wide: true,
      render: () => fill(h(I.WaterfallChart, { title: 'Budget bridge FY26', data: bridge, better: 'decrease', format: money })),
      code: '<IFS.WaterfallChart title="Budget bridge FY26" data={bridge} better="decrease" format={v => `$${Math.round(v / 1e6)}M`} />',
    },
    rows: {
      variants: [
        { name: 'Cost bridge', code: 'better="decrease"', text: 'For a cost or risk: decreases take the better colour.', render: () => mini() },
        { name: 'Value bridge', code: 'better="increase"', text: 'For a value: increases take the better colour. The default.', render: () => mini({ title: 'Benefit bridge FY26', data: value, better: 'increase' }) },
        { name: 'No good or bad', code: 'better="none"', text: 'When neither direction is better; every step is still signed.', render: () => mini({ better: 'none' }) },
      ],
      states: [
        { name: 'Loading', code: 'state="loading"', text: 'A skeleton holds the plot while the data loads.', render: () => mini({ state: 'loading' }) },
        { name: 'Empty', code: 'state="empty"', text: 'No data yet; the text says when it will appear.', render: () => mini({ state: 'empty', emptyText: 'The bridge shows once a forecast is saved.' }) },
        { name: 'Error', code: 'state="error"', text: 'The data could not load; the person can try again.', render: () => mini({ state: 'error', onRetry: () => {} }) },
      ],
    },
  };
})();
