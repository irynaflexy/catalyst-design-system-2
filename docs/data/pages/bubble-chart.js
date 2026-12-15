/* Bubble chart page spec (Dec 11). Try it = one chart (Dark above Light); rows = named variants and states, each with its
   prop and one line. Capital-planning data, data-viz colours only. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const row = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '36rem' } }, node);
  const fill = node => h('div', { style: { inlineSize: '100%' } }, node);
  const money = v => I.format.money(v, { unit: 'M' });
  const approved = [[2.1, 14, 120], [4.8, 19, 340], [6.9, 36, 210], [9.6, 45, 560], [12.8, 48, 410], [14.5, 61, 720]];
  const proposed = [[2.8, 9, 90], [5.9, 18, 260], [8.8, 24, 150], [12.1, 30, 480]];
  const pts = approved.map(([x, y, s], i) => ({ label: `Approved investment ${i + 1}`, x: x * 1e6, y, size: s, series: 'approved' }))
    .concat(proposed.map(([x, y, s], i) => ({ label: `Proposed investment ${i + 1}`, x: x * 1e6, y, size: s, series: 'proposed' })));
  const series = [{ key: 'approved', label: 'Approved' }, { key: 'proposed', label: 'Proposed' }];
  const one = pts.filter(d => d.series === 'approved').map(({ series: s, ...d }) => d);
  const base = { xFormat: money, yFormat: v => String(v), xLabel: 'Cost', yLabel: 'Risk reduced', sizeLabel: 'Assets covered' };
  const mini = extra => row(h(I.ScatterChart, { bubble: true, title: 'Cost vs risk reduced, sized by assets covered', data: one, ...base, movable: false, ...extra }));
  return {
    name: 'Bubble chart',
    rowsWide: true,
    try: {
      wide: true,
      render: () => fill(h(I.ScatterChart, { bubble: true, title: 'Cost vs risk reduced, sized by assets covered', data: pts, series, ...base })),
      code: '<IFS.ScatterChart bubble title="Cost vs risk reduced, sized by assets covered" data={investments} series={[{ key: \'approved\', label: \'Approved\' }, { key: \'proposed\', label: \'Proposed\' }]} xLabel="Cost" yLabel="Risk reduced" sizeLabel="Assets covered" />',
    },
    rows: {
      variants: [
        { name: 'One series', code: 'no series', text: 'Every bubble in one colour; the area shows the third measure.', render: () => mini() },
        { name: 'Two series', code: 'series={[approved, proposed]}', text: 'Each group of bubbles in its own colour, with a legend.', render: () => mini({ data: pts, series }) },
      ],
      states: [
        { name: 'Loading', code: 'state="loading"', text: 'A skeleton holds the plot while the data loads.', render: () => mini({ state: 'loading' }) },
        { name: 'Empty', code: 'state="empty"', text: 'No data yet; the text says when it will appear.', render: () => mini({ state: 'empty', emptyText: 'Bubbles show once investments are scored.' }) },
        { name: 'Error', code: 'state="error"', text: 'The data could not load; the person can try again.', render: () => mini({ state: 'error', onRetry: () => {} }) },
      ],
    },
  };
})();
