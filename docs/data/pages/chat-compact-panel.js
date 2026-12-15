/* Chat compact panel page spec (Dec 11): one conversation in Try it, named variants and states as rows. The anatomy
   drawing on this page comes from the kit (left alone). Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const Q = 'Which investments in the Q3 forecast are over budget?';
  const A = 'Three investments are over budget, by $1.9M in total. The substation upgrade accounts for most of it.';
  const panel = (p, kids) => h(I.ChatCompactPanel, Object.assign({ type: 'text', onSend: () => {}, onNewChat: () => {}, onHistory: () => {}, onResize: () => {}, onClose: () => {} }, p), kids);
  const convo = () => [h(I.UserMessage, { key: 'u' }, Q), h(I.CooperMessage, { key: 'c', status: 'answered', text: A, followUps: ['Show the substation upgrade'] })];
  return {
    name: 'Chat compact panel',
    rowsWide: true, // wider than the 18rem picture column: drawn at real size
    try: {
      render: () => h(I.ChatCompactPanel, { type: 'text', title: 'Q3 forecast review', onSend: () => {}, onNewChat: () => {}, onHistory: () => {}, onResize: () => {}, onMore: () => {}, onClose: () => {} }, convo()),
      code: '<IFS.ChatCompactPanel type="text" title="Q3 forecast review" onSend={…} onResize={…} onClose={…}>\n  <IFS.UserMessage>…</IFS.UserMessage>\n  <IFS.CooperMessage status="answered" text="…" />\n</IFS.ChatCompactPanel>',
    },
    rows: {
      variants: [
        { name: 'Text', code: 'type="text"', text: 'Typing to Cooper; the composer is the text input.', render: () => panel({ newChat: true }) },
        { name: 'Voice', code: 'type="voice"', text: 'Talking to Cooper; what is said shows large.', render: () => panel({ type: 'voice', newChat: true, speech: 'Show the Q3 forecast' }) },
      ],
      states: [
        { name: 'Analyzing', code: 'analyzing', text: 'Cooper runs its steps; send becomes Stop.', render: () => panel({ newChat: true, analyzing: true }, [h(I.UserMessage, { key: 'u' }, Q), h(I.CooperProgress, { key: 'p', step: 1, total: 3, label: 'Reading the Q3 forecast' })]) },
        { name: 'Drop file', code: 'dropping', text: 'A file dragged over the panel; dropping attaches it.', render: () => panel({ newChat: true, dropping: true }) },
      ],
    },
  };
})();
