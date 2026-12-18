/* LiveCursors page spec (Dec 11): the cursors of the other people on the canvas right now. Real kit only. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const box = (blk, node) => h('div', { style: { position: 'relative', inlineSize: '100%', blockSize: blk, overflow: 'hidden', borderRadius: 'var(--radius-card)', background: 'var(--color-surface-canvas)' } }, node);
  const users = [
    { id: 'ar', name: 'Alex Kim', avatar: { type: 'dark-pink' } },
    { id: 'sp', name: 'Sam Lee', avatar: { type: 'green' } },
    { id: 'oh', name: 'Jordan Patel', avatar: { type: 'blue' } },
  ];
  const positions = { ar: { x: 60, y: 40 }, sp: { x: 300, y: 120 }, oh: { x: 160, y: 190 } };
  return {
    name: 'LiveCursors',
    try: {
      wide: true,
      render: () => box('16rem', h(I.LiveCursors, { users, positions })),
      code: '<IFS.LiveCursors users={people} positions={positions} />',
    },
    parts: {
      CollaboratorCursor: { code: '<IFS.CollaboratorCursor user={3} name="Alex Kim" />', text: 'One person’s pointer with their name, in their collaboration colour.',
        render: () => h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 'var(--space-400)' } },
          h(I.CollaboratorCursor, { user: 3, name: 'Alex Kim' }), h(I.CollaboratorCursor, { user: 12, name: 'Sam Lee' }), h(I.CollaboratorCursor, { user: 'cooper' })) },
    },
  };
})();
