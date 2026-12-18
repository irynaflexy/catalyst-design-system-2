/* Collaboration pattern showcase (Dec 17, owner): who works on a record with you, every part and state, with no app around it.
   Generic content (people on a project), part names for controls. Every visual is the real kit (IFS.*); drawn by assets/component-page.js.
   The invite, edit and remove dialogs are drawn inline (open, in flow), never as a modal over the page. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  const P = (id, name, title, type, initials, extra) => Object.assign({ id, name, title, initials, avatar: { type } }, extra);
  const OWNER = P('jp', 'Jordan Patel', 'Project manager', 'blue', 'JP', { status: 'owner', access: 'owner', online: true, you: true });
  const ALEX = P('ak', 'Alex Kim', 'Portfolio analyst', 'dark-pink', 'AK', { status: 'joined', access: 'editor', online: true });
  const SAM = P('sl', 'Sam Lee', 'Finance lead', 'green', 'SL', { status: 'awaiting', access: 'editor', notifiedAt: Date.now() });
  const RILEY = P('rc', 'Riley Chen', 'Reviewer', 'yellow', 'RC');
  const MORGAN = P('mc', 'Morgan Diaz', 'Sponsor', 'blue', 'MD');
  const TAYLOR = P('tb', 'Taylor Brooks', 'Portfolio analyst', 'orange', 'TB');
  const directory = [RILEY, MORGAN, TAYLOR];
  const roles = ['Portfolio analyst', 'Finance lead', 'Reviewer', 'Sponsor'];
  const BRIEF = 'Can you check the cost estimate before we send the budget request for approval?';
  function Panel({ people, suggested, q }) {
    const c = I.useCollaboration({ people, suggested, directory, recent: [TAYLOR], roles, brief: () => BRIEF });
    return h(I.CollaboratorsPanel, { inline: true, controller: c, defaultQuery: q, onInvite: noop, onOpen: noop, onRemove: noop, onPush: noop });
  }
  const wrapRow = kids => h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 'var(--space-600)', alignItems: 'flex-start' } }, kids);
  const labelled = (label, node) => h('div', { key: label, style: { display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 'var(--space-200)' } },
    node, h('span', { className: 't-body-s-regular', style: { color: 'var(--color-text-softer)' } }, label));
  const col = (w, kids) => h('div', { style: { inlineSize: w, maxInlineSize: '100%', display: 'flex', flexDirection: 'column', gap: 'var(--space-200)' } }, kids);
  const person = (pp, p) => h(I.CollaboratorRow, Object.assign({ key: pp.id + (p && p.push || ''), person: pp, onOpen: noop, onRemove: noop, onAdd: noop, onRoleChange: noop }, p));
  const full = node => h('div', { style: { inlineSize: '100%' } }, node);

  const CURSOR_USERS = [
    { id: 'ak', name: 'Alex Kim', avatar: { type: 'dark-pink' } },
    { id: 'sl', name: 'Sam Lee', avatar: { type: 'green' } },
    { id: 'rc', name: 'Riley Chen', avatar: { type: 'blue' } },
    { id: 'cooper', name: 'Cooper', user: 'cooper', cooper: true, task: 'Updating the spend by quarter' },
  ];
  const POSITIONS = { ak: { x: 60, y: 40 }, sl: { x: 320, y: 130 }, rc: { x: 2000, y: 90 }, cooper: { x: 140, y: 190, task: 'Updating the spend by quarter' } };
  const REQ = { name: 'Riley Chen', role: 'Reviewer', time: '2h ago', text: '“Added the cost estimate you asked for.”', meta: 'Fleet renewal · replied' };

  return {
    name: 'Collaboration',
    rowsWide: true,
    rows: {
      types: [
        { name: 'Collaborators button', code: '<IFS.CollaboratorsButton accepted={3} invited={5} onClick={…} />', text: 'In the record’s header: accepted / invited, the owner included. It opens the collaborators panel.',
          render: () => wrapRow([
            labelled('Owner only', h(I.CollaboratorsButton, { accepted: 1, invited: 1, onClick: noop })),
            labelled('Awaiting answers', h(I.CollaboratorsButton, { accepted: 1, invited: 4, onClick: noop })),
            labelled('Some accepted', h(I.CollaboratorsButton, { accepted: 3, invited: 5, onClick: noop })),
            labelled('All accepted', h(I.CollaboratorsButton, { accepted: 5, invited: 5, onClick: noop }))]) },
        { name: 'Collaborators panel', code: '<IFS.CollaboratorsPanel controller={IFS.useCollaboration({ people, suggested, directory, roles })} />', text: 'Invite by name or role, filter by role, then People with access (owner first), Awaiting and Suggested by Cooper.',
          render: () => h(Panel, { people: [OWNER, ALEX, SAM], suggested: [RILEY] }) },
        { name: 'Owner only', code: 'people={[owner]}', text: 'Nobody invited yet: the owner is always there, with Cooper’s suggestions of who to add. There is no empty panel.',
          render: () => h(Panel, { people: [OWNER], suggested: [RILEY, MORGAN] }) },
        { name: 'Invite by search', code: 'defaultQuery="Analyst"', text: 'Typing a name or job role lists the people to invite; + on a person opens the invite.',
          render: () => wrapRow([labelled('Results', h(Panel, { people: [OWNER, ALEX], suggested: [], q: 'Analyst' })), labelled('No one found', h(Panel, { people: [OWNER, ALEX], suggested: [], q: 'Hafs' }))]) },
        { name: 'Person row', code: '<IFS.CollaboratorRow person={person} push="available" | "notified" />', text: 'Avatar (dashed while the invite is open, a dot when online), name and job role, then one control: Owner, the access select, the reminder bell or +.',
          render: () => col('20rem', [
            labelled('Owner', person(OWNER)),
            labelled('Joined, online', person(ALEX)),
            labelled('Awaiting, reminder available', person(SAM, { push: 'available' })),
            labelled('Awaiting, notified', person(SAM, { push: 'notified' })),
            labelled('Suggested', person(RILEY, { state: 'hover' }))]) },
        { name: 'Access select and role filter', code: '<IFS.RoleSelect defaultValue="editor" onRemove={…} /> · <IFS.RoleFilter roles={roles} />', text: 'Access is Editor or Viewer, with Remove after a divider; the role filter narrows the people in the panel.',
          render: () => wrapRow([
            labelled('Editor', h(I.RoleSelect, { defaultValue: 'editor', onChange: noop, onRemove: noop, label: 'Alex Kim access' })),
            labelled('Viewer', h(I.RoleSelect, { defaultValue: 'viewer', onChange: noop, onRemove: noop, label: 'Sam Lee access' })),
            labelled('Read-only', h(I.RoleSelect, { defaultValue: 'editor', disabled: true, label: 'Riley Chen access' })),
            labelled('Role filter', h(I.RoleFilter, { roles, value: [], onChange: noop }))]) },
        { name: 'Invite', code: '<IFS.InviteCollaboratorModal open person={person} defaultBrief="…" onSubmit={…} />', text: 'The person, their access and Cooper’s brief, which the owner can edit before the invite goes.',
          render: () => full(h(I.InviteCollaboratorModal, { inline: true, open: true, person: RILEY, defaultBrief: BRIEF, onCancel: noop, onSubmit: noop })) },
        { name: 'Edit an invite', code: 'mode="edit"', text: 'Opening an Awaiting row: the same dialog to change the access or the brief, with Save.',
          render: () => full(h(I.InviteCollaboratorModal, { inline: true, open: true, mode: 'edit', person: SAM, defaultAccess: 'viewer', defaultBrief: BRIEF, onCancel: noop, onSubmit: noop })) },
        { name: 'Remove', code: '<IFS.RemoveCollaboratorModal open person={person} body="They lose access to Fleet renewal." />', text: 'Remove in the access select asks first, and says what the person loses.',
          render: () => full(h(I.RemoveCollaboratorModal, { inline: true, open: true, person: ALEX, body: 'They lose access to Fleet renewal.', onCancel: noop, onConfirm: noop })) },
        { name: 'Invitation to accept', code: '<IFS.InlineNotification type="info" action="Accept" secondaryAction={{ label: "Decline" }} />', text: 'What an invited person sees on the read-only record until they answer.',
          render: () => h('div', { style: { inlineSize: '100%', maxInlineSize: '40rem' } }, h(I.InlineNotification, { type: 'info', title: 'Jordan Patel invited you to edit Fleet renewal',
            action: 'Accept', onAction: noop, secondaryAction: { label: 'Decline', onClick: noop } }, 'You can view it now; accept to make changes.')) },
        { name: 'Live cursors', code: '<IFS.LiveCursors users={people} positions={positions} />', text: 'The pointers of the others who are online; someone outside the view is parked at its edge. Cooper’s shows only while it changes something.',
          render: () => h('div', { style: { position: 'relative', inlineSize: '100%', maxInlineSize: '40rem', blockSize: '16rem', overflow: 'hidden', borderRadius: 'var(--radius-card)', background: 'var(--color-surface-canvas)' } },
            h(I.LiveCursors, { users: CURSOR_USERS, positions: POSITIONS, simulate: false })) },
        { name: 'Collaboration badge', code: '<IFS.CollaborationBadge label="View reply" avatar={…} request={…} count={3} />', text: 'In a list of records: what waits for you on that record, a reply, a review or an invite to accept.',
          render: () => wrapRow([
            labelled('One request', h(I.CollaborationBadge, { label: 'View reply', avatar: { initials: 'RC', type: 'yellow' }, request: REQ, onOpen: noop })),
            labelled('Several requests', h(I.CollaborationBadge, { label: 'Review the budget request', avatar: { initials: 'RC', type: 'yellow' }, count: 3, request: REQ, onOpen: noop }))]) },
      ],
    },
  };
})();
