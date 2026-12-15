/* Chat header page spec (Dec 11): one example in Try it, named variants and states as rows. Shown on Cooper's glass
   surface, as in the chat panels. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const glass = (node, max = 'var(--layout-region-panel)') => h('div', { className: 'ifs-cooper-surface', style: { inlineSize: '100%', maxInlineSize: max, borderRadius: 'var(--radius-floating)', overflow: 'hidden' } }, node);
  const head = p => glass(h(I.ChatHeader, Object.assign({ title: 'Q3 forecast review' }, p)));
  return {
    name: 'Chat header',
    rowsWide: true, // wider than the 18rem picture column: drawn at real size
    try: { render: () => head({ size: 'full' }), code: '<IFS.ChatHeader title="Q3 forecast review" size="full" onNewChat={…} onHistory={…} onResize={…} onMore={…} onClose={…} />' },
    rows: {
      variants: [
        { name: 'Full panel', code: 'size="full"', text: 'In the side panel. The window button collapses it to a floating window.', render: () => head({ size: 'full' }) },
        { name: 'Compact', code: 'size="compact"', text: 'In the floating window. The window button expands it to the side panel.', render: () => head({ size: 'compact' }) },
        { name: 'New chat', code: 'newChat', text: 'Before Cooper’s first answer: titled “New chat”, no more menu.', render: () => head({ title: 'New chat', newChat: true }) },
      ],
      states: [
        { name: 'History open', code: 'historyOpen', text: 'The history button stays selected while the history column is open.', render: () => head({ historyOpen: true }) },
      ],
    },
  };
})();
