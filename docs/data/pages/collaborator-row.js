/* CollaboratorRow page spec (Dec 11): one person in the Collaborators panel, with one control at the end. Real kit only. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '20rem' } }, node);
  const P = (id, name, title, type, initials, extra) => Object.assign({ id, name, title, initials, avatar: { type } }, extra);
  const OWNER = P('jl', 'Jordan Lee', 'Planning manager', 'black', 'JL', { status: 'owner', online: true, you: true });
  const ANA = P('ar', 'Ana Ruiz', 'Asset manager', 'dark-pink', 'AR', { status: 'joined', access: 'editor', online: true });
  const SAM = P('sp', 'Sam Patel', 'Planning engineer', 'green', 'SP', { status: 'awaiting', access: 'viewer' });
  const LENA = P('lf', 'Lena Fischer', 'Cost estimator', 'yellow', 'LF', { status: 'suggested' });
  const row = (person, p) => wrap(h(I.CollaboratorRow, Object.assign({ person, onOpen: () => {}, onRemove: () => {}, onAdd: () => {}, onRoleChange: () => {} }, p)));
  return {
    name: 'CollaboratorRow',
    rowsWide: true, // drawn at real size, full-width rows
    try: {
      render: () => row(ANA),
      code: '<IFS.CollaboratorRow person={{ name: \'Ana Ruiz\', title: \'Asset manager\', status: \'joined\', access: \'editor\', online: true, … }} onOpen={…} onRoleChange={…} onRemove={…} />',
    },
    rows: {
      variants: [
        { name: 'Owner', code: 'status: \'owner\'', text: 'The owner, with an Owner badge instead of a role.', render: () => row(OWNER) },
        { name: 'Joined', code: 'status: \'joined\'', text: 'Has accepted; the role select is at the end.', render: () => row(ANA) },
        { name: 'Awaiting', code: 'status: \'awaiting\'', text: 'Invited, not yet accepted: a dashed avatar.', render: () => row(SAM) },
        { name: 'Reminder', code: 'push="available"', text: 'A day after the invite, a bell sends a reminder.', render: () => row(SAM, { push: 'available' }) },
        { name: 'Notified', code: 'push="notified"', text: 'A reminder was just sent.', render: () => row(SAM, { push: 'notified' }) },
        { name: 'Suggested', code: 'status: \'suggested\'', text: 'Someone you could invite; add shows on hover.', render: () => row(LENA) },
      ],
      states: [
        { name: 'Rest', text: 'The person and their control.', render: () => row(LENA) },
        { name: 'Hover', code: 'state="hover"', text: 'The row lights up; a suggested person shows add.', render: () => row(LENA, { state: 'hover' }) },
      ],
    },
  };
})();
