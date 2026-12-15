/* Investment value impact page spec (Dec 11). Try it = the review card with its default distribution; rows = the narrow and no-legend looks.
   Real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const narrow = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '18rem' } }, node);
  return {
    name: 'Investment value impact',
    rowsWide: true,
    try: {
      render: () => h('div', { style: { inlineSize: '100%' } }, h(I.InvestmentValueImpact, null)),
      code: '<IFS.InvestmentValueImpact metrics={metrics} bins={bins} />',
      wide: true,
    },
    rows: {
      variants: [
        { name: 'Narrow', code: 'card under 320 px', text: 'The columns turn into labelled horizontal bars in the same loss, no change and gain colours.', render: () => narrow(h(I.InvestmentValueImpact, null)) },
        { name: 'Without legend', code: 'legend={false}', text: 'When the screen already explains the colours nearby.', render: () => h('div', { style: { inlineSize: '100%' } }, h(I.InvestmentValueImpact, { legend: false })) },
      ],
    },
  };
})();
