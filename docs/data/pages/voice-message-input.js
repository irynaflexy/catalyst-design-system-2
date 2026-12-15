/* Voice message input page spec (Dec 11): one example in Try it, named states as rows. Shown on Cooper's glass surface,
   as in the chat panels. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const glass = node => h('div', { className: 'ifs-cooper-surface', style: { inlineSize: '100%', maxInlineSize: '20rem', padding: 'var(--space-300)', borderRadius: 'var(--radius-floating)' } }, node);
  const voice = p => glass(h(I.VoiceMessageInput, Object.assign({ onAttach: () => {}, onKeyboard: () => {}, onStop: () => {} }, p)));
  return {
    name: 'Voice message input',
    try: { render: () => voice({ state: 'speaking' }), code: '<IFS.VoiceMessageInput state="speaking" onAttach={…} onKeyboard={…} />' },
    rows: {
      states: [
        { name: 'Default', code: 'state="default"', text: 'Listening, before anyone speaks.', render: () => voice({}) },
        { name: 'Speaking', code: 'state="speaking"', text: 'The wave moves while someone talks.', render: () => voice({ state: 'speaking' }) },
        { name: 'Analyzing', code: 'state="analyzing"', text: 'While Cooper works; Stop interrupts it.', render: () => voice({ state: 'analyzing' }) },
      ],
    },
  };
})();
