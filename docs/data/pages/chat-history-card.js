/* Chat history card page spec (Dec 11): one list in Try it, named variants and states as rows. Shown on Cooper's glass
   surface, as in the history column. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const glass = (...kids) => h('div', { className: 'ifs-cooper-surface', style: { inlineSize: '100%', maxInlineSize: 'var(--layout-region-sidenav)', padding: 'var(--space-200)', borderRadius: 'var(--radius-floating)' } },
    h('div', { className: 'ifs-history__list' }, ...kids));
  const card = p => h(I.ChatHistoryCard, Object.assign({ title: 'Q3 forecast review', time: '3h ago', onClick: () => {} }, p));
  return {
    name: 'Chat history card',
    try: {
      render: () => glass(card({ onMore: () => {} })),
      code: '<IFS.ChatHistoryCard title="Q3 forecast review" time="3h ago" onClick={…} onMore={…} />',
    },
    rows: {
      variants: [
        { name: 'General', text: 'One saved chat with when it was last used. The default.', render: () => glass(card({})) },
        { name: 'Pinned', code: 'pinned', text: 'A pin icon; pinned chats stay at the top.', render: () => glass(card({ pinned: true })) },
      ],
      states: [
        { name: 'Hover', code: 'state="hover"', text: 'The more button replaces the time.', render: () => glass(card({ state: 'hover', onMore: () => {} })) },
        { name: 'Active', code: 'active', text: 'The chat that is open.', render: () => glass(card({ active: true, time: 'Now' })) },
        { name: 'Select mode', code: 'selectable', text: 'A checkbox to pick chats to move or delete.', render: () => glass(card({ selectable: true })) },
        { name: 'Selected', code: 'selectable selected', text: 'Picked in select mode.', render: () => glass(card({ selectable: true, selected: true })) },
        { name: 'Renaming', code: 'renaming', text: 'The title opens for editing.', render: () => glass(card({ renaming: true, onRename: () => {}, onCancelRename: () => {} })) },
      ],
    },
  };
})();
