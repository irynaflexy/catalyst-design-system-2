/* Chat full panel page spec (Dec 11): one conversation in Try it, named variants and states as rows. The anatomy
   drawing on this page comes from the kit (left alone). Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const Q = 'Which projects in the Q3 forecast are over budget?';
  const A = 'Three projects are over budget, by $1.9M in total. The fleet renewal accounts for most of it.';
  const panel = (p, kids) => h(I.ChatFullPanel, Object.assign({ type: 'text', onSend: () => {}, onNewChat: () => {}, onHistory: () => {}, onResize: () => {}, onClose: () => {} }, p), kids);
  const convo = () => [h(I.UserMessage, { key: 'u' }, Q), h(I.CooperMessage, { key: 'c', status: 'answered', text: A, metrics: [{ category: 'Over budget', value: '$1.9M' }, { category: 'Projects', value: '3' }], followUps: ['Show the fleet renewal'] })];
  return {
    name: 'Chat full panel',
    rowsWide: true, // wider than the 18rem picture column: drawn at real size
    try: {
      render: () => h(I.ChatFullPanel, { type: 'text', title: 'Q3 forecast review', style: { blockSize: '36rem' }, onSend: () => {}, onNewChat: () => {}, onHistory: () => {}, onResize: () => {}, onMore: () => {}, onClose: () => {} }, convo()),
      code: '<IFS.ChatFullPanel type="text" title="Q3 forecast review" onSend={…} onHistory={…} onResize={…} onClose={…}>\n  <IFS.UserMessage>…</IFS.UserMessage>\n  <IFS.CooperMessage status="answered" text="…" />\n</IFS.ChatFullPanel>',
    },
    rows: {
      variants: [
        { name: 'Text', code: 'type="text"', text: 'Typing to Cooper; the composer is the text input.', render: () => panel({ title: 'Q3 forecast review' }, convo()) },
        { name: 'Voice', code: 'type="voice"', text: 'Talking to Cooper; the composer is the voice input.', render: () => panel({ type: 'voice', title: 'Q3 forecast review' }, convo()) },
      ],
      states: [
        { name: 'Empty with prompts', code: 'newChat prompts={[…]}', text: 'A new chat suggests questions to start with.', render: () => panel({ newChat: true, prompts: ['What changed this week?', 'Summarize the risks'] }) },
        { name: 'Analyzing', code: 'analyzing', text: 'Cooper runs its steps; send becomes Stop.', render: () => panel({ newChat: true, analyzing: true }, [h(I.UserMessage, { key: 'u' }, Q), h(I.CooperProgress, { key: 'p', step: 1, total: 3, label: 'Reading the Q3 forecast' })]) },
      ],
    },
  };
})();
