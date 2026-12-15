/* Speaking control page spec (Dec 11): one example in Try it, named states as rows. Shown on Cooper's glass surface, as
   in the agent window header. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const glass = node => h('div', { className: 'ifs-cooper-surface', style: { padding: 'var(--space-200) var(--space-300)', borderRadius: 'var(--radius-floating)' } }, node);
  return {
    name: 'Speaking control',
    try: { render: () => glass(h(I.SpeakingControl)), code: '<IFS.SpeakingControl onSpeakingChange={…} />' },
    rows: {
      states: [
        { name: 'Speaking', code: 'speaking', text: 'Cooper reads its message aloud; the button pauses it.', render: () => glass(h(I.SpeakingControl, { speaking: true })) },
        { name: 'Paused', code: 'speaking={false}', text: 'Reading is paused; the button resumes it.', render: () => glass(h(I.SpeakingControl, { speaking: false })) },
      ],
    },
  };
})();
