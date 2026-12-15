/* Text message input page spec (Dec 11): one example in Try it, named variants and states as rows. Shown on Cooper's
   glass surface, as in the chat panels. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const glass = node => h('div', { className: 'ifs-cooper-surface', style: { inlineSize: '100%', maxInlineSize: '24rem', padding: 'var(--space-300)', borderRadius: 'var(--radius-floating)' } }, node);
  const input = p => glass(h(I.TextMessageInput, Object.assign({ onSend: () => {}, onAttach: () => {}, onVoice: () => {} }, p)));
  const files = [{ id: 'a', name: 'Board directive.pdf', meta: 'PDF · 240 KB' }];
  return {
    name: 'Text message input',
    rowsWide: true, // wider than the 18rem picture column: drawn at real size
    try: { render: () => input({ placeholder: 'Ask Cooper' }), code: '<IFS.TextMessageInput placeholder="Ask Cooper" onSend={…} onAttach={…} onVoice={…} />' },
    rows: {
      variants: [
        { name: 'With attachments', code: 'attachments={[…]}', text: 'Files added to the message show above the buttons.', render: () => input({ defaultValue: 'Summarise this', attachments: files, onRemoveAttachment: () => {} }) },
      ],
      states: [
        { name: 'Default', text: 'Empty: the placeholder and the microphone.', render: () => input({}) },
        { name: 'Typing', code: 'value="…"', text: 'The send arrow appears once there is text.', render: () => input({ defaultValue: 'Show the Q3 forecast' }) },
        { name: 'Multi-line', code: 'state="multi"', text: 'Longer text wraps; the buttons move below it.', render: () => input({ defaultValue: 'Which investments in the Q3 forecast are over budget, and by how much?' }) },
        { name: 'Analyzing', code: 'analyzing', text: 'While Cooper works, send becomes Stop.', render: () => input({ analyzing: true, onStop: () => {} }) },
      ],
    },
  };
})();
