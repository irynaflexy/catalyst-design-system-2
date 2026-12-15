/* Indicator page spec (Dec 11): one real example in Try it, named rows below. Indicator = status; category is Badge.
   Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const ind = (type, label) => h(I.Indicator, { type }, label);
  return {
    name: 'Indicator',
    try: {
      render: () => ind('info', 'In review'),
      code: '<IFS.Indicator type="info">In review</IFS.Indicator>',
    },
    rows: {
      variants: [
        { name: 'Info', code: 'type="info"', text: 'In progress or for your information.', render: () => ind('info', 'In review') },
        { name: 'Success', code: 'type="success"', text: 'Done or approved.', render: () => ind('success', 'Approved') },
        { name: 'Warning', code: 'type="warning"', text: 'Needs attention soon. The default.', render: () => ind('warning', 'Over budget') },
        { name: 'Danger', code: 'type="danger"', text: 'Failed, blocked or rejected.', render: () => ind('danger', 'Rejected') },
        { name: 'Neutral', code: 'type="neutral"', text: 'No judgement, such as Draft.', render: () => ind('neutral', 'Draft') },
        { name: 'Accent', code: 'type="accent"', text: 'A highlighted stage, such as Shaping.', render: () => ind('accent', 'Shaping') },
        { name: 'Cooper', code: 'type="cooper"', text: 'Set or suggested by Cooper.', render: () => ind('cooper', 'Suggested') },
        { name: 'Archive', code: 'type="archive"', text: 'Archived or closed.', render: () => ind('archive', 'Archived') },
        { name: 'Dot only', code: 'label="Approved"', text: 'No text; the label is read by screen readers.', render: () => h(I.Indicator, { type: 'success', label: 'Approved' }) },
        { name: 'With button', code: 'buttonRight="system-close"', text: 'A small button after the label, such as Remove.', render: () => h(I.Indicator, { type: 'info', buttonRight: 'system-close', buttonLabel: 'Remove', onButtonClick: () => {} }, 'In review') },
      ],
      sizes: [
        { name: 'S', code: 'size="s"', text: 'Body text next to it. The default.', render: () => h(I.Indicator, { type: 'info', size: 's' }, 'In review') },
        { name: 'XS', code: 'size="xs"', text: 'Small text in dense rows.', render: () => h(I.Indicator, { type: 'info', size: 'xs' }, 'In review') },
      ],
      states: [
        { name: 'Loading', code: 'type="loading"', text: 'The status is still loading.', render: () => h(I.Indicator, { type: 'loading' }, 'Loading') },
      ],
    },
  };
})();
