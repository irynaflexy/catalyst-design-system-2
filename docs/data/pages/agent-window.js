/* Agent window page spec (Dec 11): Cooper's recommendations window in Try it, named variants and states as rows.
   Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const impact = [{ label: 'Total capital', value: '$1.24B', delta: '0.2%' }, { label: 'Risk coverage', value: '94%', delta: '3%' }];
  const text = 'I found 3 recommendations that could improve how investments are evaluated and prioritized.';
  const list = () => h(I.RecommendationGroup, { title: 'Strategic objectives' },
    h(I.RecommendationItem, { title: 'Add waste reduction objective', description: 'Improves resource efficiency across the portfolio.', impact, action: { label: 'Explore' } }),
    h(I.RecommendationItem, { title: 'Add carbon intensity measure', description: 'Captures environmental impact at the portfolio level.', impact, action: { label: 'Explore' } }));
  const win = (p, kids) => h(I.AgentWindow, Object.assign({ text, onAsk: () => {}, onClose: () => {} }, p), kids);
  return {
    name: 'Agent window',
    rowsWide: true, // wider than the 18rem picture column: drawn at real size
    try: {
      render: () => h(I.AgentWindow, { text, onAsk: () => {}, onClose: () => {}, secondaryAction: { label: 'Shape' }, tertiaryAction: { label: 'Decline all' } }, list()),
      code: '<IFS.AgentWindow text="I found 3 recommendations …" onAsk={…} onClose={…} secondaryAction={{ label: \'Shape\' }} tertiaryAction={{ label: \'Decline all\' }}>\n  <IFS.RecommendationGroup title="Strategic objectives">…</IFS.RecommendationGroup>\n</IFS.AgentWindow>',
    },
    rows: {
      variants: [
        { name: 'Expanded', code: 'view="expanded"', text: 'The message, the content and the footer actions. The default.', render: () => win({ secondaryAction: { label: 'Shape' } }, list()) },
        { name: 'Collapsed', code: 'view="collapsed"', text: 'Only the header, out of the way.', render: () => win({ view: 'collapsed' }) },
      ],
      states: [
        { name: 'Speaking', code: 'speaking', text: 'Cooper reads the message aloud.', render: () => win({ speaking: true }) },
        { name: 'Paused', code: 'speaking={false}', text: 'Reading is paused.', render: () => win({ speaking: false }) },
      ],
    },
  };
})();
