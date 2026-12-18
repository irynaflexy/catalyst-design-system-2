/* Data viz card page spec (Dec 11). Try it = one card (Dark above Light); rows = named variants, sizes and states, each with
   its prop and one line. Neutral sample data, data-viz colours only. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const fill = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '36rem' } }, node);
  const axis = v => I.format.money(v, { unit: 'M' });
  const values = [{ label: 'FY24', value: 42.6e6 }, { label: 'FY25', value: 51.3e6 }, { label: 'FY26', value: 48.9e6 }, { label: 'FY27', value: 57.4e6 }];
  const chart = (title, extra) => h(I.ColumnChart, { bare: true, title, data: values, valueLabel: 'Spend', format: axis, ...extra });
  const split = h(I.DataVizGroupedBar, { type: 'vertical', showValues: true, values: [52, 31, 17], format: v => v + '%', style: { blockSize: 'var(--size-32)' } });
  const card = extra => fill(h(I.DataVizCard, { title: 'Spend by year', movable: false, ...extra }, split));
  return {
    name: 'Data viz card',
    rowsWide: true,
    try: {
      wide: true,
      render: () => fill(h(I.DataVizCard, { variant: 'chart', title: 'Spend by year', subtitle: 'All projects, approved and planned', onCooper: () => {} }, chart('Spend by year'))),
      code: '<IFS.DataVizCard variant="chart" title="Spend by year" subtitle="All projects, approved and planned" onCooper={askCooper}><IFS.ColumnChart bare title="Spend by year" data={values} valueLabel="Spend" /></IFS.DataVizCard>',
    },
    rows: {
      variants: [
        { name: 'Content card', code: 'variant="organism"', text: 'A card for any data-viz content; it hugs what is inside. The default.', render: () => card() },
        { name: 'Chart card', code: 'variant="chart"', text: 'The fixed-height card every core chart draws in.', render: () => fill(h(I.DataVizCard, { variant: 'chart', title: 'Spend by year', movable: false, autoHeight: true }, chart('Spend by year', { height: 120 }))) },
        { name: 'With subtitle', code: 'subtitle="…"', text: 'One line under the title for scope or period.', render: () => fill(h(I.DataVizCard, { variant: 'chart', title: 'Spend by year', subtitle: 'All projects', movable: false, autoHeight: true }, chart('Spend by year', { height: 120 }))) },
      ],
      sizes: [
        { name: 'Default', code: 'size="default"', text: 'Three stat-card rows tall; most charts.', render: () => fill(h(I.DataVizCard, { variant: 'chart', title: 'Spend by year', movable: false }, chart('Spend by year'))) },
        { name: 'Large', code: 'size="large"', text: 'Two default cards tall: heatmaps, many bars, long legends.', render: () => fill(h(I.DataVizCard, { variant: 'chart', size: 'large', title: 'Spend by year', movable: false }, chart('Spend by year'))) },
      ],
      states: [
        { name: 'Hover', code: 'state="hover"', text: 'Pointer or focus on the card shows the drag handle and actions.', render: () => card({ state: 'hover' }) },
        { name: 'Dragging', code: 'state="drag"', text: 'While the card is moved on a dashboard.', render: () => card({ state: 'drag' }) },
        { name: 'Cooper', code: 'state="cooper"', text: 'While Cooper is working on the card.', render: () => card({ state: 'cooper' }) },
      ],
    },
    parts: {
      DataVizHeader: {
        code: '<IFS.DataVizHeader title="Spend by year" segments={[\'Year\', \'Quarter\']} />',
        text: 'The title row; a chart’s own control, such as Year or Quarter, sits at its end.',
        render: () => fill(h(I.DataVizHeader, { title: 'Spend by year', segments: ['Year', 'Quarter'], defaultSegmentValue: 'Year', draggable: false })),
      },
    },
  };
})();
