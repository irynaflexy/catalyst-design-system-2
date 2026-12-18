/* Agent window page spec (Dec 11): Cooper's recommendations window in Try it, named variants and states as rows.
   Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const impact = [{ label: 'Total budget', value: '$1.24M', delta: '0.2%' }, { label: 'On-track projects', value: '94%', delta: '3%' }];
  const text = 'I found 3 recommendations that could improve how projects are prioritized.';
  const list = () => h(I.RecommendationGroup, { title: 'Cost savings' },
    h(I.RecommendationItem, { title: 'Consolidate vendor contracts', description: 'Lowers annual operating cost across the portfolio.', impact, action: { label: 'Action' } }),
    h(I.RecommendationItem, { title: 'Delay the office upgrade', description: 'Frees budget for higher-priority projects this year.', impact, action: { label: 'Action' } }));
  const win = (p, kids) => h(I.AgentWindow, Object.assign({ text, onAsk: () => {}, onClose: () => {} }, p), kids);
  return {
    name: 'Agent window',
    rowsWide: true, // wider than the 18rem picture column: drawn at real size
    try: {
      render: () => h(I.AgentWindow, { text, onAsk: () => {}, onClose: () => {}, secondaryAction: { label: 'Secondary button' }, tertiaryAction: { label: 'Tertiary button' } }, list()),
      code: '<IFS.AgentWindow text="I found 3 recommendations …" onAsk={…} onClose={…} secondaryAction={{ label: \'Secondary button\' }} tertiaryAction={{ label: \'Tertiary button\' }}>\n  <IFS.RecommendationGroup title="Cost savings">…</IFS.RecommendationGroup>\n</IFS.AgentWindow>',
    },
    rows: {
      variants: [
        { name: 'Expanded', code: 'view="expanded"', text: 'The message, the content and the footer actions. The default.', render: () => win({ secondaryAction: { label: 'Secondary button' } }, list()) },
        { name: 'Collapsed', code: 'view="collapsed"', text: 'Only the header, out of the way.', render: () => win({ view: 'collapsed' }) },
      ],
      states: [
        { name: 'Speaking', code: 'speaking', text: 'Cooper reads the message aloud.', render: () => win({ speaking: true }) },
        { name: 'Paused', code: 'speaking={false}', text: 'Reading is paused.', render: () => win({ speaking: false }) },
      ],
    },
  };
})();
