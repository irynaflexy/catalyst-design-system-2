/* Preview widget card page spec (Dec 11). Try it = the thumbnail of one widget; rows = its four chart previews. Real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '20rem' } }, node);
  const card = (type, title) => wrap(h(I.PreviewWidgetCard, { type, title }));
  return {
    name: 'Preview widget card',
    try: {
      render: () => card('strategic-objectives', 'Yearly investment forecast'),
      code: '<IFS.PreviewWidgetCard type="strategic-objectives" title="Yearly investment forecast" />',
    },
    rows: {
      variants: [
        { name: 'Columns', code: 'type="strategic-objectives"', text: 'A column chart preview. The default.', render: () => card('strategic-objectives', 'Spend by fiscal year') },
        { name: 'Donut', code: 'type="framework-coverage"', text: 'A donut with its legend.', render: () => card('framework-coverage', 'Draft forecast by year') },
        { name: 'Table', code: 'type="portfolio"', text: 'Rows of values against peers.', render: () => card('portfolio', 'Value by measure') },
        { name: 'Bars', code: 'type="investment-value"', text: 'Horizontal bars, one per measure.', render: () => card('investment-value', 'Capex by quarter') },
      ],
    },
  };
})();
