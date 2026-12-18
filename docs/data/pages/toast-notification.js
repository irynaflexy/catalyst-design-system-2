/* ToastNotification page spec (Dec 11): one real example in Try it, named rows below. Every visual is the real kit (IFS.*).
   Decided behaviour (rule 14.12): warning and error toasts stay until closed. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { display: 'flex', justifyContent: 'center', inlineSize: '100%' } }, node);
  return {
    name: 'ToastNotification',
    try: {
      render: () => wrap(h(I.ToastNotification, { title: 'Budget review completed', primaryAction: { label: 'View results' }, onClose: () => {} })),
      code: '<IFS.ToastNotification title="Budget review completed" primaryAction={{ label: "View results" }} onClose={…} />',
    },
    rows: {
      variants: [
        { name: 'Your own action', code: 'title', text: 'The result of something you just did.', render: () => wrap(h(I.ToastNotification, { title: 'Changes saved', onClose: () => {} })) },
        { name: 'With undo', code: 'secondaryAction={{ label: "Undo", iconLeft: "arrow-back-up" }}', text: 'Lets you take the action back while the toast shows.', render: () => wrap(h(I.ToastNotification, { title: 'Project removed', secondaryAction: { label: 'Undo', iconLeft: 'arrow-back-up' }, onClose: () => {} })) },
        { name: 'Someone else’s event', code: 'avatar={{ name: "Morgan Chen" }}', text: 'Done by another person; it stays in the tray after it closes.', render: () => wrap(h(I.ToastNotification, { avatar: { name: 'Morgan Chen', initials: 'MC' }, title: 'Morgan Chen approved the Q3 budget request', onClose: () => {} })) },
        { name: 'With body line', code: 'children', text: 'One line under the title, only when it helps.', render: () => wrap(h(I.ToastNotification, { status: 'error', title: 'Upload refused', onClose: () => {} }, 'The file is over 50 MB.')) },
        { name: 'Warning', code: 'status="warning"', text: 'Something didn’t go as planned. Stays until closed.', render: () => wrap(h(I.ToastNotification, { status: 'warning', title: 'Project can’t be added here', onClose: () => {} })) },
        { name: 'Error', code: 'status="error"', text: 'Your action failed. Stays until closed.', render: () => wrap(h(I.ToastNotification, { status: 'error', title: 'Upload failed', primaryAction: { label: 'Try again' }, onClose: () => {} })) },
      ],
    },
  };
})();
