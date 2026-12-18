/* Stacked column chart page spec (Dec 11). Try it = one chart (Dark above Light); rows = named variants and states, each with
   its prop and one line. Neutral sample data, data-viz colours only. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const row = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '36rem' } }, node);
  const fill = node => h('div', { style: { inlineSize: '100%' } }, node);
  const axis = v => I.format.money(v, { unit: 'M' });
  const full = v => I.format.money(v, { compact: false });
  const spend = [
    { label: 'FY24', operations: 22e6, technology: 13e6, facilities: 7e6 }, { label: 'FY25', operations: 25e6, technology: 15e6, facilities: 8e6 },
    { label: 'FY26', operations: 24e6, technology: 17e6, facilities: 9e6 }, { label: 'FY27', operations: 28e6, technology: 18e6, facilities: 11e6 },
    { label: 'FY28', operations: 30e6, technology: 19e6, facilities: 12e6 },
  ];
  const series = [{ key: 'operations', label: 'Operations' }, { key: 'technology', label: 'Technology' }, { key: 'facilities', label: 'Facilities' }];
  const byClass = [
    { label: 'North region', committed: 18e6, planned: 9e6, proposed: 5e6 }, { label: 'South region', committed: 14e6, planned: 8e6, proposed: 6e6 },
    { label: 'West region', committed: 6e6, planned: 4e6, proposed: 3e6 },
  ];
  const levels = [{ key: 'committed', label: 'Committed' }, { key: 'planned', label: 'Planned' }, { key: 'proposed', label: 'Proposed' }];
  const mini = extra => row(h(I.StackedColumnChart, { title: 'Spend by category', data: spend, series, format: axis, tooltipFormat: full, movable: false, ...extra }));
  return {
    name: 'Stacked column chart',
    rowsWide: true,
    try: {
      wide: true,
      render: () => fill(h(I.StackedColumnChart, { title: 'Spend by category', data: spend, series, format: axis, tooltipFormat: full })),
      code: '<IFS.StackedColumnChart title="Spend by category" data={spend} series={[{ key: \'operations\', label: \'Operations\' }, { key: \'technology\', label: \'Technology\' }, { key: \'facilities\', label: \'Facilities\' }]} format={v => IFS.format.money(v, { unit: \'M\' })} />',
    },
    rows: {
      variants: [
        { name: 'By series', code: 'series={[…]}', text: 'Each series in its own colour, stacked from the baseline up.', render: () => mini() },
        { name: 'Levels', code: 'levels', text: 'Each column is a group; its levels take shades of the group’s colour.', render: () => mini({ data: byClass, series: levels, levels: true }) },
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
