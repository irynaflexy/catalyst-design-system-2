/* Collaborator page spec (Dec 11): one person on the collaborators list, with their role or an add button. Real kit only. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '20rem' } }, node);
  const ROLES = ['Editor', 'Viewer'];
  const one = p => wrap(h(I.Collaborator, Object.assign({ type: 'joined', name: 'Ana Ruiz', position: 'Asset manager', avatar: { initials: 'AR', type: 'dark-pink' }, roles: ROLES, defaultRole: 'Editor' }, p)));
  return {
    name: 'Collaborator',
    rowsWide: true, // drawn at real size, full-width rows
    try: {
      render: () => one({ onRoleChange: () => {} }),
      code: '<IFS.Collaborator type="joined" name="Ana Ruiz" position="Asset manager" avatar={{ initials: \'AR\', type: \'dark-pink\' }} roles={[\'Editor\', \'Viewer\']} defaultRole="Editor" />',
    },
    rows: {
      variants: [
        { name: 'Joined', code: 'type="joined"', text: 'Has accepted; the role can be changed. The default.', render: () => one({}) },
        { name: 'Awaiting', code: 'type="awaiting"', text: 'Invited but has not accepted yet.', render: () => one({ type: 'awaiting', name: 'Sam Patel', position: 'Planning engineer', avatar: { initials: 'SP' } }) },
        { name: 'Recommended', code: 'type="recommended"', text: 'Someone you could invite; add shows on hover.', render: () => one({ type: 'recommended', name: 'Lena Fischer', position: 'Cost estimator', avatar: { initials: 'LF' }, roles: undefined, defaultRole: undefined, onAdd: () => {} }) },
        { name: 'With icon button', code: 'iconButton={…}', text: 'One extra action at the end, such as remove.', render: () => one({ iconButton: { icon: 'system-trash-delete', label: 'Remove Ana Ruiz' } }) },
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
