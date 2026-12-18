/* Grouped column chart page spec (Dec 11). Try it = one chart (Dark above Light); rows = named variants and states, each with
   its prop and one line. Neutral sample data, data-viz colours only. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const row = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '36rem' } }, node);
  const fill = node => h('div', { style: { inlineSize: '100%' } }, node);
  const axis = v => I.format.money(v, { unit: 'M' });
  const full = v => I.format.money(v, { compact: false });
  const bva = [
    { label: 'FY24', planned: 46e6, actual: 43.2e6 }, { label: 'FY25', planned: 50e6, actual: 52.8e6 },
    { label: 'FY26', planned: 54e6, actual: 51.6e6 }, { label: 'FY27', planned: 58e6, actual: 60.4e6 },
  ];
  const two = [{ key: 'planned', label: 'Planned' }, { key: 'actual', label: 'Actual' }];
  const types = [
    { label: 'FY25', operations: 24e6, technology: 16e6, facilities: 9e6 }, { label: 'FY26', operations: 27e6, technology: 14e6, facilities: 11e6 },
    { label: 'FY27', operations: 29e6, technology: 18e6, facilities: 10e6 },
  ];
  const three = [{ key: 'operations', label: 'Operations' }, { key: 'technology', label: 'Technology' }, { key: 'facilities', label: 'Facilities' }];
  const mini = extra => row(h(I.GroupedColumnChart, { title: 'Planned vs actual spend by year', data: bva, series: two, format: axis, tooltipFormat: full, movable: false, ...extra }));
  return {
    name: 'Grouped column chart',
    rowsWide: true,
    try: {
      wide: true,
      render: () => fill(h(I.GroupedColumnChart, { title: 'Planned vs actual spend by year', data: bva, series: two, format: axis, tooltipFormat: full })),
      code: '<IFS.GroupedColumnChart title="Planned vs actual spend by year" data={spend} series={[{ key: \'planned\', label: \'Planned\' }, { key: \'actual\', label: \'Actual\' }]} format={v => IFS.format.money(v, { unit: \'M\' })} />',
    },
    rows: {
      variants: [
        { name: 'Two series', code: 'series={[planned, actual]}', text: 'Compare two series side by side in each year.', render: () => mini() },
        { name: 'Three series', code: 'series={[operations, technology, facilities]}', text: 'More series per group; four or fewer read best.', render: () => mini({ data: types, series: three }) },
        { name: 'With plan', code: 'plan on each datum', text: 'One short line across each group marks its plan.', render: () => mini({ data: bva.map((d, i) => ({ ...d, plan: [48e6, 51e6, 53e6, 57e6][i] })) }) },
        { name: 'With forecast', code: 'forecastFrom="FY25"', text: 'A Today line after the last actual year; the past sits in a faint Actual zone.', render: () => mini({ forecastFrom: 'FY25' }) },
      ],
      states: [
        { name: 'Loading', code: 'state="loading"', text: 'A skeleton holds the plot while the data loads.', render: () => mini({ state: 'loading' }) },
        { name: 'Empty', code: 'state="empty"', text: 'No data yet; the text says when it will appear.', render: () => mini({ state: 'empty', emptyText: 'Actuals show after the first year closes.' }) },
        { name: 'Error', code: 'state="error"', text: 'The data could not load; the person can try again.', render: () => mini({ state: 'error', onRetry: () => {} }) },
      ],
    },
  };
})();
