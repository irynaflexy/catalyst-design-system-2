/* Gauge chart page spec (Dec 11). Try it = one chart (Dark above Light); rows = named variants and states, each with its prop
   and one line. Capital-planning data, data-viz colours only. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const row = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '36rem' } }, node);
  const fill = node => h('div', { style: { inlineSize: '100%' } }, node);
  const base = { title: 'Delivery', value: 72, label: 'of planned work delivered', valueLabel: 'Delivered' };
  const mini = extra => row(h(I.GaugeChart, { ...base, title: 'Plan delivery', movable: false, ...extra }));
  return {
    name: 'Gauge chart',
    rowsWide: true,
    try: {
      wide: true,
      render: () => fill(h(I.GaugeChart, { ...base, title: 'Plan delivery', target: 85, targetLabel: 'Target', reference: 64, referenceLabel: 'Peer median' })),
      code: '<IFS.GaugeChart title="Plan delivery" value={72} label="of planned work delivered" valueLabel="Delivered" target={85} targetLabel="Target" reference={64} referenceLabel="Peer median" />',
    },
    rows: {
      variants: [
        { name: 'Value only', code: 'value={72}', text: 'One KPI on the arc, with its caption.', render: () => mini() },
        { name: 'With target', code: 'target={85}', text: 'A solid tick outside the arc marks the target.', render: () => mini({ target: 85, targetLabel: 'Target' }) },
        { name: 'With reference', code: 'reference={64}', text: 'A dashed tick across the arc marks a reference, such as the peer median.', render: () => mini({ reference: 64, referenceLabel: 'Peer median' }) },
      ],
      states: [
        { name: 'Loading', code: 'state="loading"', text: 'A skeleton holds the plot while the data loads.', render: () => mini({ state: 'loading' }) },
        { name: 'Empty', code: 'state="empty"', text: 'No data yet; the text says when it will appear.', render: () => mini({ state: 'empty', emptyText: 'Delivery shows after the first month closes.' }) },
        { name: 'Error', code: 'state="error"', text: 'The data could not load; the person can try again.', render: () => mini({ state: 'error', onRetry: () => {} }) },
      ],
    },
  };
})();
