/* Heatmap chart page spec (Dec 11). Try it = one chart (Dark above Light); rows = named variants and states, each with its prop
   and one line. Capital-planning data, data-viz colours only. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const row = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '36rem' } }, node);
  const fill = node => h('div', { style: { inlineSize: '100%' } }, node);
  const rows = ['Transformers', 'Overhead lines', 'Substations', 'Underground cable', 'Poles'];
  const columns = ['FY24', 'FY25', 'FY26', 'FY27', 'FY28', 'FY29', 'FY30', 'FY31'];
  const values = rows.map((r, i) => columns.map((c, j) => Math.round(20 + 9 * j * (0.4 + (5 - i) * 0.15) + ((i * 7 + j * 3) % 5) * 3)));
  const base = { lowLabel: 'Lower risk', highLabel: 'Higher risk', valueLabel: 'risk score' };
  const mini = extra => row(h(I.HeatmapChart, { title: 'Risk score by asset class and year', rows, columns, values, ...base, movable: false, ...extra }));
  return {
    name: 'Heatmap chart',
    rowsWide: true,
    try: {
      wide: true,
      render: () => fill(h(I.HeatmapChart, { title: 'Risk score by asset class and year', rows, columns, values, ...base })),
      code: '<IFS.HeatmapChart title="Risk score by asset class and year" rows={assetClasses} columns={years} values={scores} lowLabel="Lower risk" highLabel="Higher risk" valueLabel="risk score" />',
    },
    rows: {
      variants: [
        { name: 'Five classes', code: 'classes={5}', text: 'Five shades of one ramp; more is lighter. The default.', render: () => mini() },
        { name: 'Nine classes', code: 'classes={9}', text: 'Nine shades, for a dense heatmap with many cells.', render: () => mini({ classes: 9 }) },
        { name: 'Another ramp', code: 'ramp="azure"', text: 'Pick the ramp of the thing the chart shows.', render: () => mini({ ramp: 'azure' }) },
      ],
      states: [
        { name: 'Loading', code: 'state="loading"', text: 'A skeleton holds the plot while the data loads.', render: () => mini({ state: 'loading' }) },
        { name: 'Empty', code: 'state="empty"', text: 'No data yet; the text says when it will appear.', render: () => mini({ state: 'empty', emptyText: 'Scores show after the next risk review.' }) },
        { name: 'Error', code: 'state="error"', text: 'The data could not load; the person can try again.', render: () => mini({ state: 'error', onRetry: () => {} }) },
      ],
    },
  };
})();
