/* Chat link page spec (Dec 11): one example in Try it, named variants and states as rows. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '24rem' } }, node);
  return {
    name: 'Chat link',
    try: { render: () => wrap(h(I.ChatLink, { onClick: () => {} }, 'Which measures have no owner?')), code: '<IFS.ChatLink onClick={…}>Which measures have no owner?</IFS.ChatLink>' },
    rows: {
      variants: [
        { name: 'Follow-up', code: 'type="follow-up"', text: 'A suggested next question; clicking sends it. The default.', render: () => wrap(h(I.ChatLink, null, 'Which measures have no owner?')) },
        { name: 'Source', code: 'type="source" number={1}', text: 'A numbered source the answer is based on.', render: () => wrap(h(I.ChatLink, { type: 'source', number: 1 }, 'Strategy framework coverage report')) },
      ],
      states: [
        { name: 'Rest', text: 'Ready to click.', render: () => wrap(h(I.ChatLink, null, 'Show the oldest value models')) },
        { name: 'Hover', code: 'state="hover"', text: 'Under the pointer.', render: () => wrap(h(I.ChatLink, { state: 'hover' }, 'Show the oldest value models')) },
      ],
    },
  };
})();
