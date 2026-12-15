/* History panel page spec (Dec 11): the history column in Try it, named states as rows. Shown on Cooper's glass
   surface, inside the chat panel. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const chats = [
    { id: 'c1', title: 'Q3 forecast review', time: '3h ago', group: 'today' },
    { id: 'c2', title: 'Substation upgrade risks', time: '6h ago', group: 'today' },
    { id: 'c3', title: 'Budget reallocation options', time: '3d ago', group: 'week' },
    { id: 'c4', title: 'Asset condition summary', time: 'Mar 26', group: 'earlier' },
  ];
  const folders = [{ id: 'f1', name: 'Strategy', count: 4, icon: 'chat-folder' }, { id: 'f2', name: 'Board prep', count: 2, icon: 'system-briefcase' }];
  const smart = { reminders: 2, recommendations: 3, trash: 1 };
  const glass = (node, block = '34rem') => h('div', { className: 'ifs-cooper-surface', style: { blockSize: block, borderRadius: 'var(--radius-floating-l)', overflow: 'hidden', display: 'flex' } }, node);
  const panel = (p, block) => glass(h(I.HistoryPanel, Object.assign({ chats, folders, smart, activeChatId: 'c1', onOpenChat: () => {}, onNewChat: () => {}, onSearch: () => {}, onOpenFolder: () => {}, onCollapse: () => {}, onChatMore: () => {}, onFolderMore: () => {} }, p)), block);
  return {
    name: 'History panel',
    rowsWide: true, // wider than the 18rem picture column: drawn at real size
    try: { render: () => panel({}), code: '<IFS.HistoryPanel chats={chats} folders={folders} smart={{ reminders: 2, recommendations: 3, trash: 1 }} activeChatId="c1" onOpenChat={…} onNewChat={…} onSearch={…} onCollapse={…} />' },
    rows: {
      states: [
        { name: 'Default', text: 'Smart folders, your folders, then chats by when they were used.', render: () => panel({}, '30rem') },
        { name: 'Select mode', code: 'selecting="chats" selected={[…]}', text: 'Checkboxes to pick chats; the footer holds Move and Delete.', render: () => panel({ selecting: 'chats', selected: ['c1'], footer: h('div', { className: 'ifs-history__bar' }, h('div', { className: 'ifs-history__bar-buttons' }, h(I.Button, { iconLeft: 'chat-folder-move' }, 'Move'), h(I.Button, { iconLeft: 'system-trash-delete' }, 'Delete'))) }, '30rem') },
        { name: 'Empty', code: 'chats={[]}', text: 'No chats yet.', render: () => panel({ chats: [], folders: [], smart: {} }, '14rem') },
      ],
    },
  };
})();
