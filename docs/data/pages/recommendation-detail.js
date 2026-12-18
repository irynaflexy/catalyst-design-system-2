/* Recommendation detail page spec (Dec 11): one recommendation in Shape mode, inside the agent window. One look, so
   Try it only. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  return {
    name: 'Recommendation detail',
    try: {
      render: () => h(I.AgentWindow, { onAsk: () => {}, onClose: () => {} },
        h(I.RecommendationDetail, { title: 'Add a contingency reserve', description: 'Covers cost overruns on projects at risk.',
          impact: [{ label: 'Total cost', value: '$1.24M', delta: '0.2%' }, { label: 'Projects on track', value: '94%', delta: '3%' }], onBack: () => {}, onDecline: () => {}, onApply: () => {} })),
      code: '<IFS.RecommendationDetail title="Add a contingency reserve" description="…" impact={[…]} onBack={…} onDecline={…} onApply={…} />',
    },
  };
})();
