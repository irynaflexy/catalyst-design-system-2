/* Cooper recommendations page spec (Dec 11): the whole recommendation flow, live. It walks through its own steps (list,
   one by one, applying), so there are no separate rows. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const recs = [
    { id: 'r1', group: 'Budget', title: 'Add a contingency reserve', description: 'Holds 10% of the budget for unplanned costs.', impact: [{ label: 'Total budget', value: '$1.24B', delta: '0.2%' }, { label: 'Projects on track', value: '94%', delta: '3%' }] },
    { id: 'r2', group: 'Schedule', title: 'Track supplier delays', description: 'Flags projects whose suppliers are running late.', impact: [{ label: 'Benefit score', value: '2.5', delta: '0.3' }, { label: 'Projects on track', value: '92%', delta: '1%' }] },
    { id: 'r3', group: 'Scoring', title: 'Refine project ranking', description: 'Weights delivery risk so delayed projects rank correctly.', impact: [{ label: 'Total budget', value: '$1.21B', delta: '0.1%' }, { label: 'Projects on track', value: '95%', delta: '2%' }] },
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
