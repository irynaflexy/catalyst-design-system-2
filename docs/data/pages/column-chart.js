/* Column chart page spec (Dec 11). Try it = one chart (Dark above Light); rows = named variants and states, each with its
   prop and one line. Capital-planning data, data-viz colours only. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const row = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '36rem' } }, node);
  const fill = node => h('div', { style: { inlineSize: '100%' } }, node);
  const axis = v => I.format.money(v, { unit: 'M' });
  const full = v => I.format.money(v, { compact: false });
  const spend = [
    { label: 'FY24', value: 42.6e6 }, { label: 'FY25', value: 51.3e6 }, { label: 'FY26', value: 48.9e6 },
    { label: 'FY27', value: 57.4e6 }, { label: 'FY28', value: 61.2e6 },
  ];
  const plans = [45e6, 50e6, 52e6, 55e6, 58e6];
  const mini = extra => row(h(I.ColumnChart, { title: 'Capital spend by year', data: spend, valueLabel: 'Spend', format: axis, tooltipFormat: full, movable: false, ...extra }));
  return {
    name: 'Column chart',
    rowsWide: true,
    try: {
      wide: true,
      render: () => fill(h(I.ColumnChart, { title: 'Capital spend by year', data: spend, valueLabel: 'Spend', format: axis, tooltipFormat: full })),
      code: '<IFS.ColumnChart title="Capital spend by year" data={spend} valueLabel="Spend" format={v => IFS.format.money(v, { unit: \'M\' })} />',
    },
    rows: {
      variants: [
        { name: 'One measure', code: 'data={spend}', text: 'One value per category, in one colour. The default.', render: () => mini() },
        { name: 'With plan', code: 'plan on each datum', text: 'A short line across each column marks the plan value.', render: () => mini({ data: spend.map((d, i) => ({ ...d, plan: plans[i] })) }) },
        { name: 'With forecast', code: 'forecastFrom="FY25"', text: 'A Today line after the last actual year; the past sits in a faint Actual zone.', render: () => mini({ forecastFrom: 'FY25' }) },
        { name: 'With reference line', code: 'references={[{ value, label }]}', text: 'A dashed line for a budget cap, target or threshold.', render: () => mini({ references: [{ value: 55e6, label: 'Budget cap' }] }) },
      ],
      states: [
        { name: 'Loading', code: 'state="loading"', text: 'A skeleton holds the plot while the data loads.', render: () => mini({ state: 'loading' }) },
        { name: 'Empty', code: 'state="empty"', text: 'No data yet; the text says when it will appear.', render: () => mini({ state: 'empty', emptyText: 'Spend shows once the first year is approved.' }) },
        { name: 'Error', code: 'state="error"', text: 'The data could not load; the person can try again.', render: () => mini({ state: 'error', onRetry: () => {} }) },
      ],
    },
  };
})();
