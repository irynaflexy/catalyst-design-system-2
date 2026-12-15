/* Data viz grouped bar page spec (Dec 11). Try it = one bar (Dark and Light side by side); rows = named variants, each with its
   prop and one line. Data-viz colours only. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const pct = v => v + '%';
  const gb = (props, size) => h(I.DataVizGroupedBar, { format: pct, ...props, style: { inlineSize: '100%', maxInlineSize: '16rem', blockSize: 'var(--size-32)', ...size } });
  return {
    name: 'Data viz grouped bar',
    try: {
      render: () => gb({ type: 'vertical', showValues: true, values: [52, 31, 17] }, { maxInlineSize: '22rem' }),
      code: '<IFS.DataVizGroupedBar type="vertical" showValues values={[52, 31, 17]} format={v => v + \'%\'} />',
    },
    rows: {
      variants: [
        { name: 'Side by side', code: 'type="vertical"', text: 'Segments next to each other, sized by their values.', render: () => gb({ type: 'vertical', values: [52, 31, 17] }) },
        { name: 'Stacked', code: 'type="horizontal"', text: 'Segments stacked top to bottom.', render: () => gb({ type: 'horizontal', values: [52, 31, 17] }, { blockSize: 'calc(var(--size-80) * 2.5)' }) },
        { name: 'With values', code: 'showValues', text: 'Each segment shows its value inside.', render: () => gb({ type: 'vertical', showValues: true, values: [52, 31, 17] }) },
        { name: 'Progress', code: 'progress value max', text: 'A meter: one value against a maximum on a neutral track.', render: () => gb({ progress: true, value: 64, max: 100, showValues: true, label: 'Plan delivered' }) },
        { name: 'Upright progress', code: 'progress type="vertical"', text: 'The same meter, filling from the bottom up.', render: () => gb({ progress: true, type: 'vertical', value: 64, max: 100, label: 'Plan delivered' }, { inlineSize: 'var(--size-32)', blockSize: 'var(--size-80)' }) },
      ],
    },
  };
})();
