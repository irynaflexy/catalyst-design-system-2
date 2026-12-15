/* Recommendation detail page spec (Dec 11): one recommendation in Shape mode, inside the agent window. One look, so
   Try it only. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  return {
    name: 'Recommendation detail',
    try: {
      render: () => h(I.AgentWindow, { onAsk: () => {}, onClose: () => {} },
        h(I.RecommendationDetail, { title: 'Add waste reduction objective', description: 'Improves resource efficiency and strengthens sustainability across the portfolio.',
          impact: [{ label: 'Total capital', value: '$1.24B', delta: '0.2%' }, { label: 'Risk coverage', value: '94%', delta: '3%' }], onBack: () => {}, onDecline: () => {}, onApply: () => {} })),
      code: '<IFS.RecommendationDetail title="Add waste reduction objective" description="…" impact={[…]} onBack={…} onDecline={…} onApply={…} />',
    },
  };
})();
