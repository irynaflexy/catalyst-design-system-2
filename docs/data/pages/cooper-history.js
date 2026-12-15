/* Cooper history page spec (Dec 11): the chat history behaviour, live (menus, folders, search). It drives its own
   states, so there are no separate rows. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const chats = [
    { id: 'c1', title: 'Strategy framework overview', time: '3h ago', group: 'today', pinned: true },
    { id: 'c2', title: 'Q3 forecast review', time: '6h ago', group: 'today', folder: 'f2' },
    { id: 'c3', title: 'Substation upgrade risks', time: '1d ago', group: 'week', folder: 'f3' },
    { id: 'c4', title: 'Budget reallocation options', time: '3d ago', group: 'week' },
    { id: 'c5', title: 'Asset condition summary', time: 'Mar 26', group: 'earlier' },
    { id: 'r1', title: 'Review pump station budget', time: '2d ago', group: 'week', smart: 'reminders', badge: 'In 4 days', due: 'May 2' },
    { id: 'i1', title: 'Add waste reduction objective', time: '1d ago', group: 'week', smart: 'recommendations' },
    { id: 't1', title: 'Old capital plan notes', time: 'Feb 28', group: 'earlier', trashed: true },
  ];
  const folders = [{ id: 'f1', name: 'Strategy', icon: 'chat-folder' }, { id: 'f2', name: 'Board prep', icon: 'system-briefcase' }, { id: 'f3', name: 'Risk analysis', icon: 'chat-folder' }];
  return {
    name: 'Cooper history',
    try: {
      render: () => h('div', { className: 'ifs-cooper-dock ifs-cooper-surface', style: { blockSize: '36rem', borderRadius: 'var(--radius-floating-l)', overflow: 'hidden' } },
        h(I.CooperHistory, { defaultChats: chats, defaultFolders: folders, activeChatId: 'c2', onOpenChat: () => {}, onNewChat: () => {} })),
      code: '<IFS.CooperHistory defaultChats={chats} defaultFolders={folders} activeChatId="c2" onOpenChat={…} onNewChat={…} />',
    },
  };
})();
