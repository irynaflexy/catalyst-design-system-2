/* Radar chart page spec (page fix, Dec 17 night). Try it = one chart (Dark above Light); rows = named variants and states, each with
   its prop and one line, as the other chart pages. Neutral sample data, data-viz colours only. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const row = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '36rem' } }, node);
  const fill = node => h('div', { style: { inlineSize: '100%' } }, node);
  const crit = ['Cost', 'Value', 'Risk', 'Readiness', 'Alignment', 'Effort'];
  const vals = { o1: [7, 8, 5, 6, 9, 4], o2: [5, 6, 8, 7, 6, 7], o3: [8, 4, 6, 9, 5, 6] };
  const data = crit.map((label, i) => ({ label, o1: vals.o1[i], o2: vals.o2[i], o3: vals.o3[i] }));
  const series = [{ key: 'o1', label: 'Option 1' }, { key: 'o2', label: 'Option 2' }, { key: 'o3', label: 'Option 3' }];
  const mini = extra => row(h(I.RadarChart, { title: 'Options by criterion', data, series: series.slice(0, 2), max: 10, movable: false, ...extra }));
  return {
    name: 'Radar chart',
    try: {
      wide: true,
      render: () => fill(h(I.RadarChart, { title: 'Options by criterion', data, series, max: 10 })),
      code: '<IFS.RadarChart title="Options by criterion" data={byCriterion} series={[{ key: \'o1\', label: \'Option 1\' }, { key: \'o2\', label: \'Option 2\' }, { key: \'o3\', label: \'Option 3\' }]} max={10} />',
    },
    rows: {
      variants: [
        { name: 'Two options', code: 'series={[o1, o2]}', text: 'Two outlines on the same rings, each in its own colour.', render: () => mini() },
        { name: 'Three options', code: 'series={[o1, o2, o3]}', text: 'Up to 6 options read well; the light fills let overlaps show.', render: () => mini({ series }) },
        { name: 'Fewer rings', code: 'valueTicks={2}', text: 'Sets how many rings mark the scale; 4 by default.', render: () => mini({ valueTicks: 2 }) },
      ],
      states: [
        { name: 'Loading', code: 'state="loading"', text: 'A skeleton holds the plot while the data loads.', render: () => mini({ state: 'loading' }) },
        { name: 'Empty', code: 'state="empty"', text: 'No data yet; the text says when it will appear.', render: () => mini({ state: 'empty', emptyText: 'Scores show once every option is rated.' }) },
        { name: 'Error', code: 'state="error"', text: 'The data could not load; the person can try again.', render: () => mini({ state: 'error', onRetry: () => {} }) },
      ],
    },
  };
})();
