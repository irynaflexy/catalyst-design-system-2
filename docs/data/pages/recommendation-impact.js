/* Recommendation impact page spec (Dec 11): the impact table, shown inside its recommendation as in the agent window.
   One look, so Try it only. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  return {
    name: 'Recommendation impact',
    try: {
      render: () => h('div', { className: 'ifs-cooper-surface', style: { inlineSize: '100%', maxInlineSize: '22rem', padding: 'var(--space-300)', borderRadius: 'var(--radius-floating)' } },
        h(I.RecommendationImpact, { rows: [{ label: 'Total cost', value: '$1.24M', delta: '0.2%' }, { label: 'Projects on track', value: '94%', delta: '3%' }] })),
      code: '<IFS.RecommendationImpact rows={[{ label: \'Total cost\', value: \'$1.24M\', delta: \'0.2%\' }, { label: \'Projects on track\', value: \'94%\', delta: \'3%\' }]} />',
    },
  };
})();
