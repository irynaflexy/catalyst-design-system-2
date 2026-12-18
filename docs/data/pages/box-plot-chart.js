/* Box plot chart page spec (Dec 11). Try it = one chart (Dark above Light); rows = named variants and states, each with its
   prop and one line. Sample cost data, data-viz colours only. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const row = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '36rem' } }, node);
  const fill = node => h('div', { style: { inlineSize: '100%' } }, node);
  const k = v => I.format.money(v, { unit: 'K' });
  const data = [
    { label: 'Operations', min: 3.1e3, q1: 4.2e3, median: 5e3, q3: 6.1e3, max: 7.8e3, peer: { q1: 4.4e3, median: 5.3e3, q3: 6e3 } },
    { label: 'Technology', min: 9.4e3, q1: 11.6e3, median: 13.4e3, q3: 15.6e3, max: 18.4e3, outliers: [5.2e3], peer: { q1: 12.8e3, median: 14.1e3, q3: 15.2e3 } },
    { label: 'Facilities', min: 7.2e3, q1: 8.8e3, median: 10.4e3, q3: 12.1e3, max: 14.9e3, peer: { q1: 9.1e3, median: 10.1e3, q3: 11.4e3 } },
    { label: 'Marketing', min: 1.2e3, q1: 1.8e3, median: 2.3e3, q3: 2.9e3, max: 3.6e3, outliers: [6.4e3], peer: { q1: 1.9e3, median: 2.4e3, q3: 2.8e3 } },
  ];
  const boxes = data.map(({ peer, outliers, ...d }) => d);
  const withOut = data.map(({ peer, ...d }) => d);
  const base = { valueLabel: 'Project cost', format: k, tooltipFormat: k };
  const mini = extra => row(h(I.BoxPlotChart, { title: 'Project cost by department', data: boxes, ...base, movable: false, ...extra }));
  return {
    name: 'Box plot chart',
    rowsWide: true,
    try: {
      wide: true,
      render: () => fill(h(I.BoxPlotChart, { title: 'Project cost by department', data, ...base, peerLabel: 'Peer' })),
      code: '<IFS.BoxPlotChart title="Project cost by department" data={data} valueLabel="Project cost" peerLabel="Peer" format={v => IFS.format.money(v, { unit: \'K\' })} />',
    },
    rows: {
      variants: [
        { name: 'Boxes only', code: 'min q1 median q3 max', text: 'Per category: the middle half as a box, the median as a line, whiskers to min and max.', render: () => mini() },
        { name: 'With outliers', code: 'outliers={[…]}', text: 'Values far outside the spread show as dots past the whiskers.', render: () => mini({ data: withOut }) },
        { name: 'With peer box', code: 'peer={{ q1, median, q3 }}', text: 'A peer box beside each category for comparison.', render: () => mini({ data, peerLabel: 'Peer' }) },
      ],
      states: [
        { name: 'Loading', code: 'state="loading"', text: 'A skeleton holds the plot while the data loads.', render: () => mini({ state: 'loading' }) },
        { name: 'Empty', code: 'state="empty"', text: 'No data yet; the text says when it will appear.', render: () => mini({ state: 'empty', emptyTitle: 'Not enough data yet', emptyText: 'Costs show after ten completed projects per department.' }) },
        { name: 'Error', code: 'state="error"', text: 'The data could not load; the person can try again.', render: () => mini({ state: 'error', onRetry: () => {} }) },
      ],
    },
  };
})();
