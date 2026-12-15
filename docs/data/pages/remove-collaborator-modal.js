/* RemoveCollaboratorModal page spec (Dec 11): confirm before a collaborator loses access. Drawn open and inline. Real kit only. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const SAM = { id: 'sp', name: 'Sam Patel', title: 'Planning engineer', initials: 'SP', avatar: { type: 'green' } };
  return {
    name: 'RemoveCollaboratorModal',
    try: {
      render: () => h('div', { style: { inlineSize: '100%' } }, h(I.RemoveCollaboratorModal, { inline: true, open: true, person: SAM, body: 'They lose access to this framework.', onCancel: () => {}, onConfirm: () => {} })),
      code: '<IFS.RemoveCollaboratorModal open person={person} body="They lose access to this framework." onCancel={…} onConfirm={…} />',
    },
  };
})();
