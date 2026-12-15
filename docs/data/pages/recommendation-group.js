/* Recommendation group page spec (Dec 11): one group of recommendations, as in the agent window. One look, so Try it
   only. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  return {
    name: 'Recommendation group',
    try: {
      render: () => h('div', { className: 'ifs-cooper-surface', style: { inlineSize: '100%', maxInlineSize: '22rem', padding: 'var(--space-300)', borderRadius: 'var(--radius-floating)' } },
        h(I.RecommendationGroup, { title: 'Value models' },
          h(I.RecommendationItem, { title: 'Refine investment prioritization' }),
          h(I.RecommendationItem, { title: 'Update risk calculation inputs' }))),
      code: '<IFS.RecommendationGroup title="Value models">\n  <IFS.RecommendationItem title="Refine investment prioritization" … />\n  <IFS.RecommendationItem title="Update risk calculation inputs" … />\n</IFS.RecommendationGroup>',
    },
  };
})();
