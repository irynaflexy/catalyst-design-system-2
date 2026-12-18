/* InlineNotification page spec (Dec 11): one real example in Try it, named rows below. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '30rem' } }, node);
  return {
    name: 'InlineNotification',
    try: {
      render: () => wrap(h(I.InlineNotification, { type: 'warning', title: 'Cost estimates changed', action: 'Recalculate', closable: false },
        'Two vendor quotes were updated after the last review. Recalculate the totals before you approve.')),
      code: '<IFS.InlineNotification type="warning" title="Cost estimates changed" action="Recalculate" closable={false}>Two vendor quotes were updated after the last review. Recalculate the totals before you approve.</IFS.InlineNotification>',
    },
    rows: {
      variants: [
        { name: 'Info', code: 'type="info"', text: 'A condition of this page that changes what you can do here.', render: () => wrap(h(I.InlineNotification, { type: 'info', title: 'You’re viewing version 12', closable: false }, 'Changes are read-only. Restore this version to edit it.')) },
        { name: 'Warning', code: 'type="warning"', text: 'Something on this page needs attention before you go on.', render: () => wrap(h(I.InlineNotification, { type: 'warning', title: 'Cost estimates changed', closable: false }, 'Recalculate the totals before you approve.')) },
        { name: 'Error', code: 'type="error"', text: 'Something failed on this page; say what and how to fix it.', render: () => wrap(h(I.InlineNotification, { type: 'error', title: 'Couldn’t load the budget', closable: false }, 'Check your connection and try again.')) },
        { name: 'With action', code: 'action="Try again"', text: 'One Secondary button for the next step, never Primary.', render: () => wrap(h(I.InlineNotification, { type: 'error', title: 'Couldn’t load the budget', action: 'Try again', closable: false }, 'The chart shows last week’s numbers.')) },
        { name: 'Closable', code: 'onClose={…}', text: 'A close button when the message can be dismissed.', render: () => wrap(h(I.InlineNotification, { type: 'warning', title: 'Unsaved changes', onClose: () => {} }, 'Save the draft before you leave this page.')) },
      ],
    },
  };
})();
