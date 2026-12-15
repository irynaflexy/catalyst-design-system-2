/* NotificationTray page spec (Dec 11): the tray drawn open and inline. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const TABS = ['All', 'My work', 'Mentions', 'Follows'].map(l => ({ value: l, label: l }));
  const CARDS = [
    { key: 'a', tag: 'My work', avatar: { initials: 'JC' }, title: 'J. Carter changed estimated cost', details: '$2M → $4M (+100%)', meta: 'INV-0842 · Cost range', time: '11:20' },
    { key: 'b', tag: 'Mentions', avatar: { initials: 'AK' }, title: 'A. Kim mentioned you', details: 'Can you check the Q3 forecast?', meta: 'INV-0910 · Comments', time: '10:43' },
    { key: 'c', tag: 'Follows', avatar: { type: 'cooper' }, title: 'Cooper updated energization date', details: 'Mar 2027 → Jun 2027', meta: 'INV-0842 · Timing', time: '8:45', read: true },
  ];
  const tray = (props, cards, fit) => h('div', { style: Object.assign({ display: 'flex', blockSize: '30rem' }, fit ? { inlineSize: '100%' } : null) },
    h(I.NotificationTray, Object.assign({ inline: true, tabs: TABS, defaultTab: 'All', onMarkAllRead: () => {}, onFilter: () => {} }, props),
      (cards || CARDS).map(c => h(I.Card, Object.assign({ kind: 'notification', onClick: () => {} }, c)))));
  const empty = h(I.RegionState, { cause: 'empty-container', icon: null, heading: 'No notifications', body: 'Updates on your work, mentions and follows show up here.' });
  return {
    name: 'NotificationTray',
    rowsWide: true,
    try: {
      render: () => tray({}, null, true),
      code: '<IFS.NotificationTray inline tabs={tabs} defaultTab="All" onMarkAllRead={…} onFilter={…}>{cards}</IFS.NotificationTray>',
    },
    rows: {
      variants: [
        { name: 'With updates', code: 'children', text: 'The cards, newest first, in one continuous list.', render: () => tray({}) },
        { name: 'Empty', code: 'empty={…}', text: 'One line about what shows up here when there is nothing yet.', render: () => tray({ empty }, []) },
      ],
      states: [
        { name: 'Unread updates', code: 'hasUnread', text: 'Mark all as read is ready to use.', render: () => tray({}, CARDS.slice(0, 2)) },
        { name: 'Nothing unread', code: 'hasUnread={false}', text: 'Mark all as read is disabled.', render: () => tray({ hasUnread: false }, [CARDS[2]]) },
      ],
    },
  };
})();
