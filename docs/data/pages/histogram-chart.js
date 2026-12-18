/* Histogram chart page spec (Dec 11). Try it = one chart (Dark above Light); rows = named variants and states, each with its
   prop and one line. Neutral sample data, data-viz colours only. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const row = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '36rem' } }, node);
  const fill = node => h('div', { style: { inlineSize: '100%' } }, node);
  // durations of 180 projects, in months (a skewed spread, most between 20 and 45)
  const ages = Array.from({ length: 180 }, (_, i) => Math.round(8 + 52 * Math.pow(Math.abs(Math.sin(i * 12.9898) * 0.6 + Math.sin(i * 3.7) * 0.4), 1.3)));
  const binned = [{ label: '0–10', value: 14 }, { label: '10–20', value: 31 }, { label: '20–30', value: 52 }, { label: '30–40', value: 47 }, { label: '40–50', value: 26 }, { label: '50+', value: 10 }];
  const base = { valueLabel: 'Projects', binFormat: (a, b) => `${a}–${b}` };
  const mini = extra => row(h(I.ColumnChart, { bins: 10, title: 'Project duration in months', values: ages, binWidth: 10, ...base, movable: false, ...extra }));
  return {
    name: 'Histogram chart',
    rowsWide: true,
    try: {
      wide: true,
      render: () => fill(h(I.ColumnChart, { bins: 10, title: 'Project duration in months', values: ages, binWidth: 5, ...base })),
      code: '<IFS.ColumnChart bins title="Project duration in months" values={ages} binWidth={5} valueLabel="Projects" binFormat={(a, b) => `${a}–${b}`} />',
    },
    rows: {
      variants: [
        { name: 'Bin width', code: 'binWidth={10}', text: 'Raw values grouped into bins of a set width.', render: () => mini() },
        { name: 'Bin count', code: 'bins={6}', text: 'Raw values split into a set number of equal bins.', render: () => mini({ binWidth: undefined, bins: 6 }) },
        { name: 'Pre-binned', code: 'data={[{ label, value }]}', text: 'Counts already grouped by the screen, one column per bin.', render: () => mini({ values: undefined, data: binned }) },
      ],
      states: [
        { name: 'Loading', code: 'state="loading"', text: 'A skeleton holds the plot while the data loads.', render: () => mini({ state: 'loading' }) },
        { name: 'Empty', code: 'state="empty"', text: 'No data yet; the text says when it will appear.', render: () => mini({ state: 'empty', emptyText: 'Durations show once projects close.' }) },
        { name: 'Error', code: 'state="error"', text: 'The data could not load; the person can try again.', render: () => mini({ state: 'error', onRetry: () => {} }) },
      ],
    },
  };
})();
