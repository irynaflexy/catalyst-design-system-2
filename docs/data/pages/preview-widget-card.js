/* Preview widget card page spec (Dec 11). Try it = the thumbnail of one widget; rows = its four chart previews. Real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '20rem' } }, node);
  const card = (type, title) => wrap(h(I.PreviewWidgetCard, { type, title }));
  return {
    name: 'Preview widget card',
    try: {
      render: () => card('strategic-objectives', 'Yearly spend forecast'),
      code: '<IFS.PreviewWidgetCard type="strategic-objectives" title="Yearly spend forecast" />',
    },
    rows: {
      variants: [
        { name: 'Columns', code: 'type="strategic-objectives"', text: 'A column chart preview. The default.', render: () => card('strategic-objectives', 'Spend by year') },
        { name: 'Donut', code: 'type="framework-coverage"', text: 'A donut with its legend.', render: () => card('framework-coverage', 'Budget by category') },
        { name: 'Table', code: 'type="portfolio"', text: 'Rows of values against peers.', render: () => card('portfolio', 'Cost by project') },
        { name: 'Bars', code: 'type="investment-value"', text: 'Horizontal bars, one per project.', render: () => card('investment-value', 'Benefit by project') },
      ],
    },
  };
})();
