/* Issue answer field page spec (Dec 11). Try it = the "My answer" field with a typed answer; rows = empty and typing. Real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '22rem' } }, node);
  return {
    name: 'Issue answer field',
    try: {
      render: () => wrap(h(I.IssueAnswerField, { autoFocus: false, defaultValue: 'Move the start date to Q2', onSubmit: noop, onCancel: noop })),
      code: '<IFS.IssueAnswerField defaultValue="Move the start date to Q2" onSubmit={…} onCancel={…} />',
    },
    rows: {
      states: [
        { name: 'Empty', text: 'Opened for an answer; ✓ or Enter sends it, ✕ or Esc cancels.', render: () => wrap(h(I.IssueAnswerField, { autoFocus: false, onSubmit: noop, onCancel: noop })) },
        { name: 'Typing', code: 'value', text: 'An answer written in, ready to send.', render: () => wrap(h(I.IssueAnswerField, { autoFocus: false, defaultValue: 'Keep the current budget', onSubmit: noop, onCancel: noop })) },
      ],
    },
  };
})();
