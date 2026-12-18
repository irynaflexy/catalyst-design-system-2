/* Bar chart item page spec (Dec 11). Try it = one split bar of items (Dark and Light side by side); rows = named variants, each
   with its prop and one line. Drawn in a minimal bar row, its real parent. Data-viz colours only. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const row = (...items) => h('div', { style: { display: 'flex', gap: 'var(--space-50)', inlineSize: '100%', maxInlineSize: '22rem' } }, ...items);
  const item = (grow, props, label) => h(I.BarChartItem, { style: { flexGrow: grow, flexBasis: 0 }, ...props }, label);
  return {
    name: 'Bar chart item',
    try: {
      render: () => row(item(52, { color: 1 }, '52%'), item(31, { color: 3 }, '31%'), item(17, { color: 5 }, '17%')),
      code: '<IFS.BarChartItem color={1}>52%</IFS.BarChartItem>',
    },
    anatomy: {
      render: () => row(item(52, { color: 1 }, '52%'), item(31, { color: 3 }, '31%')),
      parts: [{ selector: '.ifs-bar-item__label' }, { selector: '.ifs-bar-item:nth-child(2)', below: true }],
    },
    rows: {
      variants: [
        { name: 'Categorical colour', code: 'color={1}', text: 'One measure takes slot 1; the label ink is set by contrast.', render: () => row(item(1, { color: 1 }, '$48.6M')) },
        { name: 'Light slot', code: 'color={2}', text: 'A light slot gets dark label ink, the same in both themes.', render: () => row(item(1, { color: 2 }, '$34.6M')) },
        { name: 'Own fill', code: 'fill="var(--color-data-viz-…)"', text: 'Any data-viz colour token, such as a sequential step.', render: () => row(item(1, { fill: 'var(--color-data-viz-sequential-azure-3)' }, '$26.9M')) },
        { name: 'Without label', code: 'number={false}', text: 'No label and no padding, so the width follows the data.', render: () => row(item(1, { color: 1, number: false })) },
      ],
      states: [
        { name: 'Hover', code: 'state="hover"', text: 'As every chart: the others in its row dim. The pointer gives the same look.', render: () => row(item(52, { color: 1 }, '52%'), item(31, { color: 3, state: 'hover' }, '31%'), item(17, { color: 5 }, '17%')) },
      ],
    },
  };
})();
