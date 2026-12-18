/* InviteCollaboratorModal page spec (Dec 11): invite a person, or edit their access and brief. Drawn open and inline. Real kit only. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const LENA = { id: 'ak', name: 'Alex Kim', title: 'Finance lead', initials: 'AK', avatar: { type: 'yellow' } };
  const SAM = { id: 'sl', name: 'Sam Lee', title: 'Project manager', initials: 'SL', avatar: { type: 'green' } };
  const BRIEF = 'Can you check the cost estimate before we send the budget request for approval?';
  const modal = p => h('div', { style: { inlineSize: '100%' } }, h(I.InviteCollaboratorModal, Object.assign({ inline: true, open: true, person: LENA, defaultBrief: BRIEF, onCancel: () => {}, onSubmit: () => {} }, p)));
  return {
    name: 'InviteCollaboratorModal',
    rowsWide: true, // drawn at real size, full-width rows
    try: {
      render: () => modal({}),
      code: '<IFS.InviteCollaboratorModal open person={person} defaultBrief="Can you check the cost estimate…" onCancel={…} onSubmit={({ access, brief }) => …} />',
    },
    rows: {
      variants: [
        { name: 'Invite', code: 'mode="invite"', text: 'Invite a new person; the button says Invite. The default.', render: () => modal({}) },
        { name: 'Edit', code: 'mode="edit"', text: 'Change the access or brief of someone already invited; the button says Save.', render: () => modal({ mode: 'edit', person: SAM, defaultAccess: 'viewer' }) },
      ],
    },
  };
})();
