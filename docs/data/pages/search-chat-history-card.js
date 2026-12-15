/* Search chat history card page spec (Dec 11): search hits in Try it, named variants and states as rows. Shown on
   Cooper's glass surface, as in the search overlay. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const glass = (...kids) => h('div', { className: 'ifs-cooper-surface', style: { inlineSize: '100%', maxInlineSize: '22rem', padding: 'var(--space-200)', borderRadius: 'var(--radius-floating)' } }, ...kids);
  const hit = p => h(I.ChatHistoryCard, Object.assign({ kind: 'search', title: 'Substation upgrade risks', query: 'risk', time: '1d ago', onClick: () => {} }, p));
  return {
    name: 'Search chat history card',
    try: {
      render: () => glass(hit({})),
      code: '<IFS.ChatHistoryCard kind="search" title="Substation upgrade risks" query="risk" time="1d ago" onClick={…} />',
    },
    rows: {
      variants: [
        { name: 'Match', code: 'query="risk"', text: 'A hit with the searched word highlighted in its title.', render: () => glass(hit({})) },
        { name: 'Current chat', code: 'currentChat', text: 'The hit is the chat that is open: marked “Current”.', render: () => glass(hit({ title: 'Risk register review', time: 'Now', currentChat: true })) },
      ],
      states: [
        { name: 'Hover', code: 'state="hover"', text: 'Under the pointer.', render: () => glass(hit({ state: 'hover' })) },
      ],
    },
  };
})();
