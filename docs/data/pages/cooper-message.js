/* Cooper message page spec (Dec 11): one answer in Try it; its content blocks as variants and its run status as states.
   Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '26rem' } }, node);
  const text = 'Your portfolio is in good shape. 18 of 21 projects are on track. Two need attention: Data platform is 3 months late, and two projects have no owner.';
  const followUps = ['Which projects have no owner?', 'Show the late projects'];
  const msg = p => wrap(h(I.CooperMessage, Object.assign({ onFollowUp: () => {}, onRetry: () => {}, onRegenerate: () => {} }, p)));
  const step = { n: 2, total: 3, label: 'Checking project schedules' };
  return {
    name: 'Cooper message',
    rowsWide: true, // wider than the 18rem picture column: drawn at real size
    try: {
      render: () => msg({ status: 'answered', reasoning: ['Read 21 projects and their schedules', 'Checked every project for an owner'], text, followUps }),
      code: '<IFS.CooperMessage status="answered" reasoning={[…]} text="Your portfolio is in good shape. …" followUps={[…]} onFollowUp={…} />',
    },
    rows: {
      variants: [
        { name: 'Text answer', code: 'text="…"', text: 'A plain answer with follow-up questions.', render: () => msg({ text, followUps }) },
        { name: 'With metrics', code: 'metrics={[…]}', text: 'Key figures as metric cards under the text.', render: () => msg({ text: 'Replacing the fleet now pays back quickly.', metrics: [{ category: 'Cost savings', value: '28–35%' }, { category: 'Payback period', value: '2.1 years' }] }) },
        { name: 'With scenarios', code: 'scenarios={…}', text: 'Saved options as cards, with actions to open them.', render: () => msg({ text: 'You have two saved budget options for this project.', scenarios: { title: 'Saved options', cards: [{ title: 'Fleet renewal – phased', badges: ['PRJ-1024'], meta: ['$3.2M', '2 yr'] }], actions: [{ label: 'View all' }] } }) },
        { name: 'With sources', code: 'sources={[…]}', text: 'Supporting evidence the answer is based on.', render: () => msg({ text: 'Two projects have no owner.', sources: [{ label: 'Portfolio status report' }] }) },
        { name: 'Clarifying options', code: 'options={…}', text: 'Cooper asks which way to go; picking one sends it.', render: () => msg({ text: 'Which would you like to start with?', options: { title: 'Pick a focus', items: ['Option 1', 'Option 2'] }, onOption: () => {} }) },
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
