/* Folder content page spec (Dec 11): one open folder in Try it, named variants and states as rows. Shown on Cooper's
   glass surface, as the second history column. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const glass = (node, block = '16rem') => h('div', { className: 'ifs-cooper-surface', style: { blockSize: block, borderRadius: 'var(--radius-floating-l)', overflow: 'hidden', display: 'flex' } }, node);
  const chat = (title, time, key) => h(I.ChatHistoryCard, { key, title, time, onClick: () => {} });
  const folder = (p, kids, block) => glass(h(I.FolderContent, Object.assign({ onCollapse: () => {} }, p), kids), block);
  return {
    name: 'Folder content',
    rowsWide: true, // wider than the 18rem picture column: drawn at real size
    try: {
      render: () => folder({ title: 'Board prep', onBack: () => {}, onMore: () => {} }, [chat('Q3 forecast review', '3h ago', 1), chat('Budget reallocation options', '3d ago', 2)], '20rem'),
      code: '<IFS.FolderContent title="Board prep" onBack={…} onMore={…}>\n  <IFS.ChatHistoryCard title="Q3 forecast review" time="3h ago" />\n</IFS.FolderContent>',
    },
    rows: {
      variants: [
        { name: 'General', code: 'type="general"', text: 'A folder someone made, with Back and a more menu. The default.', render: () => folder({ title: 'Board prep', onBack: () => {}, onMore: () => {} }, [chat('Q3 forecast review', '3h ago', 1)]) },
        { name: 'Reminders', code: 'type="reminders"', text: 'Chats with a reminder, as reminder cards.', render: () => folder({ type: 'reminders', title: 'Reminders' }, [h(I.ChatHistoryCard, { kind: 'reminder', key: 1, title: 'Review pump station budget', badge: 'In 4 days', due: 'May 2' })]) },
        { name: 'Recommendations', code: 'type="insight"', text: 'A chat for every recommendation Cooper made.', render: () => folder({ type: 'insight', title: 'Recommendations' }, [chat('Add waste reduction objective', '1d ago', 1)]) },
        { name: 'Trash', code: 'type="trash"', text: 'Deleted chats, kept for 30 days.', render: () => folder({ type: 'trash', title: 'Trash' }, [chat('Old capital plan notes', 'Feb 28', 1)]) },
      ],
      states: [
        { name: 'Empty', code: 'empty="…"', text: 'A folder with no chats says so.', render: () => folder({ title: 'Board prep', onBack: () => {}, empty: 'No chats in this folder yet' }) },
      ],
    },
  };
})();
