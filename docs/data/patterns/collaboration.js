/* Collaboration pattern page (Dec 17 night: the component page layout, cooper.js is the model). Who works on a record with you.
   - rows (variants / states): every part on its own, drawn live with the real kit by assets/component-page.js. Generic content
     (people on a project), part names for controls. The invite, edit and remove dialogs are drawn inline, never as a modal over the page.
   - page: the words of the page (read by tools/gen-pages.mjs) plus the anatomy and do / don't pictures (pattern-page.js).
     Catalyst content only in inContext (real screens from the prototype). */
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

  // Anatomy: the button in the header and the panel it opens.
  const anatomy = () => h('div', { 'data-anat': '', style: { display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 'var(--space-300)', marginInlineStart: 'var(--space-700)' } },
    h(I.CollaboratorsButton, { key: 'b', accepted: 2, invited: 3, onClick: noop }),
    h(Panel, { key: 'p', people: [OWNER, ALEX, SAM], suggested: [RILEY] }));

  const PAGE = {
    overview: 'The owner of a record invites people as Editor or Viewer, reminds and removes them. Everyone sees who is on the record and who is online.',
    when: [
      'A record several people work on: a project, a plan, a model.',
      'The owner wants help from named people, with a short brief of what to do.',
      'People need to see who else is in the record right now.',
    ],
    whenNot: [
      'Sending something for approval: approvers come from the approval chain in [Workflow](workflow.html).',
      'Talking about one part of the record: use [Comments](comments.html).',
      'Telling people about events: use [Notifications](notifications.html).',
      'Asking for access: not in the design system yet.',
    ],
    variantsIntro: 'The button and panel, each row and control, the dialogs, and what others see.',
    statesIntro: 'A record with only its owner, and the invite search.',
    states: [
      '**Some or all accepted:** the counter and the groups follow (“3/5”, “5/5”).',
      '**Notified:** for 24 hours after an invite or reminder, the row shows the bell as an icon-only button named “Notified”.',
      '**Read-only:** editors and viewers see the panel without controls.',
    ],
    anatomy: {
      render: anatomy,
      edge: '[data-anat]',
      marks: ['[data-anat] > :first-child', '.ifs-collab-panel__tools', '.ifs-collab-section__title', '.ifs-collab-row', '.ifs-role-select', '.ifs-collab-section__title--cooper'],
      parts: [
        { name: 'Collaborators button', text: 'Accepted / invited, the owner included. Approvers are not counted.' },
        { name: 'Invite search and role filter', text: 'Find people by name or job role.' },
        { name: 'Groups', text: 'People with access (the owner first), Awaiting, Suggested by Cooper.' },
        { name: 'Person row', text: 'Avatar, name and job role. Dashed avatar: invite open. Dot: online now.' },
        { name: 'Control', text: 'One per row: Owner, the access select, the reminder bell or +.' },
        { name: 'Suggested by Cooper', text: 'People Cooper suggests, with the same + to invite.' },
      ],
    },
    steps: [
      '**Invite.** Search by name or role, then + on a person: the invite dialog opens with Cooper’s brief, which the owner can edit. Invite moves them to Awaiting and the counter goes up.',
      '**Remind.** The bell on an Awaiting row sends the invite again. The row then shows “Notified” for 24 hours.',
      '**Change access.** Editor or Viewer in the access select applies at once.',
      '**Remove.** Remove in the access select, then confirm: the dialog names what the person loses access to.',
      '**Answer an invite.** The invited person sees the record read-only with an info message: Accept or Decline.',
      '**Follow.** Follow in the record’s title menu sends its updates to your notifications.',
    ],
    dd: [
      { kind: 'do', cap: 'Let the owner read and edit Cooper’s brief before the invite goes.', why: 'The invite goes out in the owner’s name.',
        render: () => h('div', { style: { inlineSize: '100%' } }, h(I.InviteCollaboratorModal, { inline: true, open: true, person: RILEY, defaultBrief: BRIEF, onCancel: noop, onSubmit: noop })) },
      { kind: 'dont', cap: 'Send a brief nobody has seen.', why: 'People get asked for things the owner never wrote.' },
      { kind: 'do', cap: 'Confirm a removal, and say what the person loses.', why: 'Removing someone cuts their access.',
        render: () => h('div', { style: { inlineSize: '100%' } }, h(I.RemoveCollaboratorModal, { inline: true, open: true, person: ALEX, body: 'They lose access to Fleet renewal.', onCancel: noop, onConfirm: noop })) },
      { kind: 'dont', cap: 'Confirm a change of access.', why: 'It applies at once and can be changed back.' },
      { kind: 'do', cap: 'Show online in the name too, not only the dot.', why: 'Colour alone doesn’t reach everyone.' },
      { kind: 'dont', cap: 'Add a Follow button of its own to the header.', why: 'Follow lives in the record’s title menu.' },
    ],
    writing: [
      'One verb for the flow: Invite. The edit dialog’s button is Save.',
      'Groups: “People with access”, “Awaiting”, “Suggested by Cooper”, in sentence case.',
      'Snackbars after your own action, past tense: “Reminder sent. You can send another in 24 hours.”',
      'The search placeholder names what it searches: “Search by name or role” (rule 8.46). The brief is labelled “Brief by Cooper”.',
    ],
    placement: [
      'The collaborators button sits in the record’s header, next to the comment button.',
      'The panel opens from the button, 320 wide, lined up with it.',
      'Live cursors show on a canvas; someone outside the view is parked at its edge, pointing to where they are.',
      'The collaboration badge sits in its own column of a list of records.',
      '**Narrow screens:** the button keeps its place in the header; the panel stays on screen; in a list the badge scrolls with the table.',
    ],
    inContext: [
      { id: 'framework', view: 'framework', title: 'Collaborators on a record', cap: 'The button in the header opens the panel; the others’ cursors show on the canvas.', alt: 'A framework map in Catalyst with the collaborators panel open under the header button and live cursors on the canvas.',
        run: "const b = [...document.querySelectorAll('button')].find(x => /collaborator/i.test((x.getAttribute('aria-label') || '') + x.textContent)); b && b.click(); await new Promise(r => setTimeout(r, 1500));" },
      { id: 'library', view: 'library', title: 'In a list of records', cap: 'Who is in each record, and a badge for what waits for you.', alt: 'A list of frameworks in Catalyst with a collaboration column showing avatars and badges.' },
      { id: 'invite', view: 'invite', title: 'The invited person’s view', cap: 'The record is read-only, with an info message to Accept or Decline.', alt: 'A read-only record in Catalyst with an info message at the top offering Accept and Decline.' },
    ],
    related: {
      patterns: ['comments', 'notifications', 'activity', 'workflow', 'canvas'],
      components: ['CollaboratorsMenu', 'CollaboratorsButton', 'CollaboratorsPanel', 'CollaboratorRow', 'RoleSelect', 'RoleFilter', 'InviteCollaboratorModal', 'RemoveCollaboratorModal', 'LiveCursors', 'CollaborationBadge', 'InlineNotification'],
      later: ['Richer presence (busy, away)', 'An “Editing now” ring on avatars', 'Request access', 'Leave a record', 'Invite several people at once'],
    },
    a11y: [
      'The collaborators button shows the counter, has a tooltip and says whether the panel is open. Esc closes the panel (rule 9.6).',
      'Online is in the name too (“Alex Kim, online”), not only the dot.',
      'The reminder bell is an icon button with a tooltip and an accessible name.',
      'Live cursors are hidden from screen readers; “{name} joined” and “{name} left” are announced. A Show cursors switch stops them moving (WCAG 2.2.2).',
      'Dialogs keep focus inside and return it to the row that opened them.',
    ],
  };

  return {
    name: 'Collaboration',
    rowsWide: true,
    rows: {
      variants: [
        { name: 'Collaborators button', code: '<IFS.CollaboratorsButton accepted={3} invited={5} onClick={…} />', text: 'In the record’s header: accepted / invited, the owner included. It opens the collaborators panel.',
          render: () => wrapRow([
            labelled('Owner only', h(I.CollaboratorsButton, { accepted: 1, invited: 1, onClick: noop })),
            labelled('Awaiting answers', h(I.CollaboratorsButton, { accepted: 1, invited: 4, onClick: noop })),
            labelled('Some accepted', h(I.CollaboratorsButton, { accepted: 3, invited: 5, onClick: noop })),
            labelled('All accepted', h(I.CollaboratorsButton, { accepted: 5, invited: 5, onClick: noop }))]) },
        { name: 'Collaborators panel', code: '<IFS.CollaboratorsPanel controller={IFS.useCollaboration({ people, suggested, directory, roles })} />', text: 'Invite by name or role, filter by role, then People with access (owner first), Awaiting and Suggested by Cooper.',
          render: () => h(Panel, { people: [OWNER, ALEX, SAM], suggested: [RILEY] }) },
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
      states: [
        { name: 'Owner only', code: 'people={[owner]}', text: 'Nobody invited yet: the owner is always there, with Cooper’s suggestions of who to add. There is no empty panel.',
          render: () => h(Panel, { people: [OWNER], suggested: [RILEY, MORGAN] }) },
        { name: 'Invite by search', code: 'defaultQuery="Analyst"', text: 'Typing a name or job role lists the people to invite; + on a person opens the invite.',
          render: () => wrapRow([labelled('Results', h(Panel, { people: [OWNER, ALEX], suggested: [], q: 'Analyst' })), labelled('No one found', h(Panel, { people: [OWNER, ALEX], suggested: [], q: 'Hafs' }))]) },
      ],
    },
    page: PAGE,
  };
})();
