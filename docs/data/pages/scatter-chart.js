/* Scatter chart page spec (Dec 11). Try it = one chart (Dark above Light); rows = named variants and states, each with its
   prop and one line. Capital-planning data, data-viz colours only. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const row = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '36rem' } }, node);
  const fill = node => h('div', { style: { inlineSize: '100%' } }, node);
  const money = v => I.format.money(v, { unit: 'M' });
  const approved = [[2.1, 14], [3.4, 22], [4.8, 19], [5.5, 31], [6.9, 36], [8.2, 33], [9.6, 45], [11.3, 52], [12.8, 48], [14.5, 61]];
  const proposed = [[2.8, 9], [4.1, 12], [5.9, 18], [7.4, 15], [8.8, 24], [10.5, 21], [12.1, 30], [13.9, 27]];
  const pts = approved.map(([x, y], i) => ({ label: `Approved investment ${i + 1}`, x: x * 1e6, y, series: 'approved' }))
    .concat(proposed.map(([x, y], i) => ({ label: `Proposed investment ${i + 1}`, x: x * 1e6, y, series: 'proposed' })));
  const series = [{ key: 'approved', label: 'Approved' }, { key: 'proposed', label: 'Proposed' }];
  const one = pts.filter(d => d.series === 'approved').map(({ series: s, ...d }) => d);
  const base = { xFormat: money, yFormat: v => String(v), xLabel: 'Cost', yLabel: 'Risk reduced' };
  const mini = extra => row(h(I.ScatterChart, { title: 'Cost vs risk reduced by investment', data: one, ...base, movable: false, ...extra }));
  return {
    name: 'Scatter chart',
    rowsWide: true,
    try: {
      wide: true,
      render: () => fill(h(I.ScatterChart, { title: 'Cost vs risk reduced by investment', data: pts, series, ...base })),
      code: '<IFS.ScatterChart title="Cost vs risk reduced by investment" data={investments} series={[{ key: \'approved\', label: \'Approved\' }, { key: \'proposed\', label: \'Proposed\' }]} xLabel="Cost" yLabel="Risk reduced" xFormat={v => IFS.format.money(v, { unit: \'M\' })} />',
    },
    rows: {
      variants: [
        { name: 'One series', code: 'no series', text: 'Every point in one colour.', render: () => mini() },
        { name: 'Two series', code: 'series={[approved, proposed]}', text: 'Each group of points in its own colour, with a legend.', render: () => mini({ data: pts, series }) },
        { name: 'With peer medians', code: 'xReference yReference', text: 'Dashed lines at the peer median of each measure.', render: () => mini({ xReference: 8e6, yReference: 30, referenceLabel: 'Peer median' }) },
      ],
      states: [
        { name: 'Loading', code: 'state="loading"', text: 'A skeleton holds the plot while the data loads.', render: () => mini({ state: 'loading' }) },
        { name: 'Empty', code: 'state="empty"', text: 'No data yet; the text says when it will appear.', render: () => mini({ state: 'empty', emptyText: 'Points show once investments are scored.' }) },
        { name: 'Error', code: 'state="error"', text: 'The data could not load; the person can try again.', render: () => mini({ state: 'error', onRetry: () => {} }) },
      ],
    },
  };
})();
