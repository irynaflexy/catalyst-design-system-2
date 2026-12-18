/* Recommendation item page spec (Dec 11): one recommendation in Try it, named states as rows. Shown on Cooper's glass
   surface, as in the agent window. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const glass = node => h('div', { className: 'ifs-cooper-surface', style: { inlineSize: '100%', maxInlineSize: '22rem', padding: 'var(--space-300)', borderRadius: 'var(--radius-floating)' } }, node);
  const rec = { title: 'Add a contingency reserve', description: 'Covers cost overruns on projects at risk.', impact: [{ label: 'Total cost', value: '$1.24M', delta: '0.2%' }, { label: 'Projects on track', value: '94%', delta: '3%' }], action: { label: 'Action', onClick: () => {} } };
    return {
    name: 'Recommendation item',
    rowsWide: true, // wider than the 18rem picture column: drawn at real size
    try: { render: () => glass(h(I.RecommendationItem, Object.assign({ defaultExpanded: true }, rec))), code: '<IFS.RecommendationItem title="Add a contingency reserve" description="…" impact={[…]} defaultExpanded action={{ label: \'Action\', onClick: … }} />' },
    rows: {
      states: [
        { name: 'Collapsed', text: 'Only the title; the caret opens it.', render: () => glass(h(I.RecommendationItem, rec)) },
        { name: 'Expanded', code: 'expanded', text: 'The description, the impact and the action.', render: () => glass(h(I.RecommendationItem, Object.assign({ expanded: true }, rec))) },
      ],
    },
  };
})();
