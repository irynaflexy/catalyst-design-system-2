/* Cooper recommendations page spec (Dec 11): the whole recommendation flow, live. It walks through its own steps (list,
   one by one, applying), so there are no separate rows. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const recs = [
    { id: 'r1', group: 'Strategic objectives', title: 'Add waste reduction objective', description: 'Improves resource efficiency and strengthens sustainability across the portfolio.', impact: [{ label: 'Total capital', value: '$1.24B', delta: '0.2%' }, { label: 'Risk coverage', value: '94%', delta: '3%' }] },
    { id: 'r2', group: 'Measures', title: 'Add carbon intensity measure', description: 'Captures environmental impact directly at the portfolio level.', impact: [{ label: 'Portfolio benefit score', value: '2.5', delta: '0.3' }, { label: 'Risk coverage', value: '92%', delta: '1%' }] },
    { id: 'r3', group: 'Value models', title: 'Refine investment prioritization', description: 'Weights long-lead procurement risk so delayed assets rank correctly.', impact: [{ label: 'Total capital', value: '$1.21B', delta: '0.1%' }, { label: 'Risk coverage', value: '95%', delta: '2%' }] },
  ];
  return {
    name: 'Cooper recommendations',
    try: {
      render: () => h('div', { style: { inlineSize: '100%', maxInlineSize: 'var(--layout-region-panel)', display: 'flex' } },
        h(I.CooperRecommendations, { defaultRecommendations: recs, onAsk: () => {}, onClose: () => {}, style: { inlineSize: '100%' } })),
      code: '<IFS.CooperRecommendations defaultRecommendations={recommendations} onApply={…} onDecline={…} onAsk={…} onClose={…} />',
    },
  };
})();
