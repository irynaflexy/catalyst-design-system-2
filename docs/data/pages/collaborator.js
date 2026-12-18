/* Collaborator page spec (Dec 11; page checklist Dec 17 night). Deprecated: the one row about a person is CollaboratorRow. one person on the collaborators list, with their role or an add button. Real kit only. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '20rem' } }, node);
  const ROLES = ['Editor', 'Viewer'];
  const one = p => wrap(h(I.Collaborator, Object.assign({ type: 'joined', name: 'Person 1', position: 'Role', avatar: { initials: 'P1', type: 'dark-pink' }, roles: ROLES, defaultRole: 'Editor' }, p)));
  return {
    name: 'Collaborator',
    try: {
      render: () => one({ onRoleChange: () => {} }),
      code: '<IFS.Collaborator type="joined" name="Person 1" position="Role" avatar={{ initials: \'P1\', type: \'dark-pink\' }} roles={[\'Editor\', \'Viewer\']} defaultRole="Editor" />',
    },
    anatomy: {
      render: () => one({ iconButton: { icon: 'system-trash-delete', label: 'Remove Person 1' } }),
      parts: [
        { selector: '.ifs-collab', below: true, at: 'start' },
        { selector: '.ifs-collab .ifs-avatar' },
        { selector: '.ifs-collab__name', at: 'start' },
        { selector: '.ifs-collab__position', at: 'start', below: true },
        { selector: '.ifs-collab .ifs-select' },
        { selector: '.ifs-collab__buttons .ifs-icon-button' },
      ],
    },
    rows: {
      variants: [
        { name: 'Joined', code: 'type="joined"', text: 'Has accepted; the role can be changed. The default.', render: () => one({}) },
        { name: 'Awaiting', code: 'type="awaiting"', text: 'Invited but has not accepted yet.', render: () => one({ type: 'awaiting', name: 'Person 2', position: 'Role', avatar: { initials: 'P2' } }) },
        { name: 'Recommended', code: 'type="recommended"', text: 'Someone you could invite; add shows on hover.', render: () => one({ type: 'recommended', name: 'Person 3', position: 'Role', avatar: { initials: 'P3' }, roles: undefined, defaultRole: undefined, onAdd: () => {} }) },
        { name: 'With icon button', code: 'iconButton={…}', text: 'One extra action at the end, such as remove.', render: () => one({ iconButton: { icon: 'system-trash-delete', label: 'Remove Person 1' } }) },
      ],
      states: [
        { name: 'Rest', text: 'The row and its controls.', render: () => one({}) },
        { name: 'Hover', code: 'state="hover"', text: 'The pointer is on the row.', render: () => one({ state: 'hover' }) },
        { name: 'Focus', code: 'state="focus"', text: 'One of its controls has keyboard focus.', render: () => one({ state: 'focus' }) },
        { name: 'Loading', code: 'loading', text: 'A skeleton while the person loads.', render: () => one({ loading: true }) },
      ],
    },
  };
})();
