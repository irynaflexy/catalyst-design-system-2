/* User message page spec (Dec 11): one example in Try it, named variants and states as rows. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '24rem' } }, node);
  const Q = 'Which investments in the Q3 forecast are over budget, and by how much?';
  const msg = (p, text = Q) => wrap(h(I.UserMessage, p, text));
  return {
    name: 'User message',
    rowsWide: true, // wider than the 18rem picture column: drawn at real size
    try: { render: () => msg({ onEdit: () => {}, onCopy: () => {} }), code: '<IFS.UserMessage onEdit={…} onCopy={…}>Which investments in the Q3 forecast are over budget, and by how much?</IFS.UserMessage>' },
    rows: {
      variants: [
        { name: 'Inline', code: 'size="inline"', text: 'A short, one-line question: a pill. Chosen for short text.', render: () => msg({}, 'Show my portfolios') },
        { name: 'Multi-line', code: 'size="multi"', text: 'Longer text wraps in a box with smaller corners.', render: () => msg({}) },
      ],
      states: [
        { name: 'Hover', code: 'state="hover"', text: 'Copy and edit appear next to the message.', render: () => msg({ state: 'hover', onEdit: () => {}, onCopy: () => {} }) },
        { name: 'Editing', code: 'editing', text: 'The text opens for editing, with Cancel and Save.', render: () => msg({ defaultEditing: true, onEdit: () => {} }) },
      ],
    },
  };
})();
