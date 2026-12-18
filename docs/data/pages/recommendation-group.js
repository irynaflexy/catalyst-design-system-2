/* Recommendation group page spec (Dec 11): one group of recommendations, as in the agent window. One look, so Try it
   only. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  return {
    name: 'Recommendation group',
    try: {
      render: () => h('div', { className: 'ifs-cooper-surface', style: { inlineSize: '100%', maxInlineSize: '22rem', padding: 'var(--space-300)', borderRadius: 'var(--radius-floating)' } },
        h(I.RecommendationGroup, { title: 'Budget' },
          h(I.RecommendationItem, { title: 'Rebalance spend across quarters' }),
          h(I.RecommendationItem, { title: 'Review projects at risk' }))),
      code: '<IFS.RecommendationGroup title="Budget">\n  <IFS.RecommendationItem title="Rebalance spend across quarters" … />\n  <IFS.RecommendationItem title="Review projects at risk" … />\n</IFS.RecommendationGroup>',
    },
  };
})();
