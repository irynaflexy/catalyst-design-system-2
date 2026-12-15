/* Line chart page spec (Dec 11). Try it = one chart (Dark above Light); rows = named variants and states, each with its prop
   and one line. Capital-planning data, data-viz colours only. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const row = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '36rem' } }, node);
  const fill = node => h('div', { style: { inlineSize: '100%' } }, node);
  const axis = v => I.format.money(v, { unit: 'M' });
  const full = v => I.format.money(v, { compact: false });
  const years = ['FY24', 'FY25', 'FY26', 'FY27', 'FY28', 'FY29', 'FY30'];
  const funded = [38, 36.5, 34.2, 31.8, 29.6, 27.9, 26.1], minimum = [38, 39.4, 41.2, 43.5, 45.1, 47.8, 50.2], peer = [36, 35.4, 34.9, 34.1, 33.6, 33, 32.5];
  const data = years.map((y, i) => ({ label: y, funded: funded[i] * 1e6, minimum: minimum[i] * 1e6, avg: peer[i] * 1e6, lo: (peer[i] - 3) * 1e6, hi: (peer[i] + 3) * 1e6, plan: (38 - i * 1.8) * 1e6 }));
  const both = [{ key: 'funded', label: 'Funded plan' }, { key: 'minimum', label: 'Do minimum' }];
  const one = [{ key: 'funded', label: 'Funded plan' }];
  const mini = extra => row(h(I.LineChart, { title: 'Retained risk by year', data, series: one, format: axis, tooltipFormat: full, movable: false, ...extra }));
  return {
    name: 'Line chart',
    rowsWide: true,
    try: {
      wide: true,
      render: () => fill(h(I.LineChart, { title: 'Retained risk by year', data, series: both, format: axis, tooltipFormat: full })),
      code: '<IFS.LineChart title="Retained risk by year" data={risk} series={[{ key: \'funded\', label: \'Funded plan\' }, { key: \'minimum\', label: \'Do minimum\' }]} format={v => IFS.format.money(v, { unit: \'M\' })} />',
    },
    rows: {
      variants: [
        { name: 'One line', code: 'series={[funded]}', text: 'One measure over time.', render: () => mini() },
        { name: 'Several lines', code: 'series={[funded, minimum]}', text: 'Each line in its own colour, named at its end.', render: () => mini({ series: both }) },
        { name: 'With peer band', code: 'band={{ low, high, mid, label }}', text: 'A soft band for the peer range, with a dashed median line.', render: () => mini({ band: { low: 'lo', high: 'hi', mid: 'avg', label: 'Peer range' } }) },
        { name: 'With plan line', code: 'series plan: true', text: 'A thin neutral line for the plan, never a data colour.', render: () => mini({ series: [...one, { key: 'plan', label: 'Plan', plan: true }] }) },
        { name: 'With forecast', code: 'forecastFrom="FY26"', text: 'A Today line at the last actual year; the past sits in a faint Actual zone.', render: () => mini({ forecastFrom: 'FY26' }) },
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
