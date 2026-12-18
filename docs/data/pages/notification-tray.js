/* NotificationTray page spec (Dec 11): the tray drawn open and inline. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const TABS = ['All', 'Tab 1', 'Tab 2', 'Tab 3'].map(l => ({ value: l, label: l }));
  const CARDS = [
    { key: 'a', tag: 'Tab 1', avatar: { initials: 'JP' }, title: 'J. Patel approved the budget request', details: 'Q3 budget request for $1.2M', meta: 'PRJ-1024 · Budget', time: '11:20' },
    { key: 'b', tag: 'Tab 2', avatar: { initials: 'AK' }, title: 'A. Kim mentioned you', details: 'Can we move the start date to Q2?', meta: 'PRJ-1031 · Comments', time: '10:43' },
    { key: 'c', tag: 'Tab 3', avatar: { type: 'cooper' }, title: 'Cooper updated the forecast', details: '$2.0M → $2.4M (+20%)', meta: 'PRJ-1024 · Forecast', time: '8:45', read: true },
  ];
  const tray = (props, cards, fit) => h('div', { style: Object.assign({ display: 'flex', blockSize: '30rem' }, fit ? { inlineSize: '100%' } : null) },
    h(I.NotificationTray, Object.assign({ inline: true, tabs: TABS, defaultTab: 'All', onMarkAllRead: () => {}, onFilter: () => {} }, props),
      (cards || CARDS).map(c => h(I.Card, Object.assign({ kind: 'notification', onClick: () => {} }, c)))));
  const empty = h(I.RegionState, { cause: 'empty-container', icon: null, heading: 'No notifications', body: 'Updates on your projects, mentions and follows show up here.' });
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
