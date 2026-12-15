/* Cooper message page spec (Dec 11): one answer in Try it; its content blocks as variants and its run status as states.
   Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '26rem' } }, node);
  const text = 'Your strategy framework is in good shape. 18 of 21 value models are up to date. Two need attention: the carbon model is 7 months old, and two measures have no owner.';
  const followUps = ['Which measures have no owner?', 'Show the oldest value models'];
  const msg = p => wrap(h(I.CooperMessage, Object.assign({ onFollowUp: () => {}, onRetry: () => {}, onRegenerate: () => {} }, p)));
  const step = { n: 2, total: 3, label: 'Checking value models' };
  return {
    name: 'Cooper message',
    rowsWide: true, // wider than the 18rem picture column: drawn at real size
    try: {
      render: () => msg({ status: 'answered', reasoning: ['Read 21 value models and their last update dates', 'Checked every measure for an owner'], text, followUps }),
      code: '<IFS.CooperMessage status="answered" reasoning={[…]} text="Your strategy framework is in good shape. …" followUps={[…]} onFollowUp={…} />',
    },
    rows: {
      variants: [
        { name: 'Text answer', code: 'text="…"', text: 'A plain answer with follow-up questions.', render: () => msg({ text, followUps }) },
        { name: 'With metrics', code: 'metrics={[…]}', text: 'Key figures as metric cards under the text.', render: () => msg({ text: 'Replacing the north feeder now pays back quickly.', metrics: [{ category: 'Risk reduction', value: '28–35%' }, { category: 'Payback period', value: '2.1 years' }] }) },
        { name: 'With scenarios', code: 'scenarios={…}', text: 'Saved scenarios as cards, with actions to open them.', render: () => msg({ text: 'You have two saved scenarios for this feeder.', scenarios: { title: 'Saved scenarios', cards: [{ title: 'North feeder – balanced', badges: ['FDR-12'], meta: ['$3.2M', '2 yr'] }], actions: [{ label: 'View all scenarios' }] } }) },
        { name: 'With sources', code: 'sources={[…]}', text: 'Supporting evidence the answer is based on.', render: () => msg({ text: 'Two measures have no owner.', sources: [{ label: 'Strategy framework coverage report' }] }) },
        { name: 'Clarifying options', code: 'options={…}', text: 'Cooper asks which way to go; picking one sends it.', render: () => msg({ text: 'Which would you like to start with?', options: { title: 'Pick a focus', items: ['Lower capital spend', 'Reduce asset risk'] }, onOption: () => {} }) },
      ],
      states: [
        { name: 'Analyzing', code: 'status="analyzing" step={…}', text: 'The step Cooper is running, before any text.', render: () => msg({ status: 'analyzing', step }) },
        { name: 'Streaming', code: 'status="streaming" streamed={…}', text: 'The answer appears word by word.', render: () => msg({ status: 'streaming', text, streamed: 90 }) },
        { name: 'Stopped', code: 'status="stopped"', text: 'Stopped part-way: the partial answer stays, with Regenerate.', render: () => msg({ status: 'stopped', text, streamed: 90 }) },
        { name: 'Error', code: 'status="error"', text: 'Cooper didn’t reply; Try again.', render: () => msg({ status: 'error' }) },
        { name: 'Offline', code: 'status="offline"', text: 'No network; Try again once it is back.', render: () => msg({ status: 'offline' }) },
      ],
    },
  };
})();
