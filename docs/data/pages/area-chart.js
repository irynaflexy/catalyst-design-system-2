/* Area chart page spec (Dec 11). Try it = one chart (Dark above Light); rows = named variants and states, each with its prop
   and one line. Capital-planning data, data-viz colours only. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const row = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '36rem' } }, node);
  const fill = node => h('div', { style: { inlineSize: '100%' } }, node);
  const axis = v => I.format.money(v, { unit: 'M' });
  const full = v => I.format.money(v, { compact: false });
  const quarters = ['Q1 FY25', 'Q2 FY25', 'Q3 FY25', 'Q4 FY25', 'Q1 FY26', 'Q2 FY26', 'Q3 FY26', 'Q4 FY26'];
  const retained = [5.8, 6.3, 6.9, 7.4, 7.1, 7.9, 8.4, 8.1], mitigated = [1.2, 1.6, 2.1, 2.4, 2.9, 3.3, 3.8, 4.2], peer = [5.4, 5.7, 6, 6.3, 6.6, 6.9, 7.2, 7.5];
  const data = quarters.map((q, i) => ({ label: q, retained: retained[i] * 1e6, mitigated: mitigated[i] * 1e6, peer: peer[i] * 1e6 }));
  const one = [{ key: 'retained', label: 'Retained risk' }];
  const mini = extra => row(h(I.LineChart, { area: true, title: 'Retained risk over time', data, series: one, format: axis, tooltipFormat: full, movable: false, ...extra }));
  return {
    name: 'Area chart',
    rowsWide: true,
    try: {
      wide: true,
      render: () => fill(h(I.LineChart, { area: true, title: 'Retained risk over time', data, series: one, referenceKey: 'peer', referenceLabel: 'Peer median', format: axis, tooltipFormat: full })),
      code: '<IFS.LineChart area title="Retained risk over time" data={risk} series={[{ key: \'retained\', label: \'Retained risk\' }]} referenceKey="peer" referenceLabel="Peer median" format={v => IFS.format.money(v, { unit: \'M\' })} />',
    },
    rows: {
      variants: [
        { name: 'One series', code: 'series={[retained]}', text: 'Volume over time, filled down to zero.', render: () => mini() },
        { name: 'Two series', code: 'series={[retained, mitigated]}', text: 'Each area in its own colour, named at its end.', render: () => mini({ series: [...one, { key: 'mitigated', label: 'Mitigated' }] }) },
        { name: 'With reference line', code: 'referenceKey="peer"', text: 'A dashed line for the peer median at each point.', render: () => mini({ referenceKey: 'peer', referenceLabel: 'Peer median' }) },
        { name: 'Smooth', code: 'curve="smooth"', text: 'A smooth curve for a continuous trend, not for period totals.', render: () => mini({ curve: 'smooth' }) },
      ],
      states: [
        { name: 'Loading', code: 'state="loading"', text: 'A skeleton holds the plot while the data loads.', render: () => mini({ state: 'loading' }) },
        { name: 'Empty', code: 'state="empty"', text: 'No data yet; the text says when it will appear.', render: () => mini({ state: 'empty', emptyText: 'Risk shows after the first assessment.' }) },
        { name: 'Error', code: 'state="error"', text: 'The data could not load; the person can try again.', render: () => mini({ state: 'error', onRetry: () => {} }) },
      ],
    },
  };
})();
