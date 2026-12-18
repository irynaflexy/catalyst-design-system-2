/* NotificationCard page spec (Dec 11): one real example in Try it, named rows below. Updates only, no buttons.
   Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '24rem' } }, node);
  const BASE = { avatar: { initials: 'JP' }, title: 'J. Patel approved the budget request', details: 'Q3 budget request for $1.2M', meta: 'PRJ-1024 · Budget', time: '11:20', onClick: () => {} };
  const UPDATES = [
    { key: 2, avatar: { initials: 'AK' }, title: 'A. Kim updated the schedule', details: 'Start: Mar 2027 → Jun 2027', meta: 'PRJ-1024 · Schedule', time: '10:43', onClick: () => {} },
    { key: 3, avatar: { type: 'cooper' }, title: 'Cooper updated the forecast', details: '$2.0M → $2.4M (+20%)', meta: 'PRJ-1024 · Forecast', time: '8:45', read: true, onClick: () => {} },
  ];
  const card = extra => wrap(h(I.Card, Object.assign({ kind: 'notification' }, BASE, extra)));
  return {
    name: 'NotificationCard',
    rowsWide: true,
    try: {
      render: () => card({ tag: 'My work' }),
      code: '<IFS.Card kind="notification" tag="My work" avatar={{ initials: "JP" }} title="J. Patel approved the budget request" details="Q3 budget request for $1.2M" meta="PRJ-1024 · Budget" time="11:20" onClick={…} />',
    },
    rows: {
      variants: [
        { name: 'Update', code: 'title details meta', text: 'One update about an item, by a person.', render: () => card({}) },
        { name: 'With category', code: 'tag="Mentions"', text: 'The category tag, shown in the All tab of the tray.', render: () => card({ tag: 'Mentions', avatar: { initials: 'AK' }, title: 'A. Kim mentioned you', details: 'Can we move the start date to Q2?', meta: 'PRJ-1031 · Comments' }) },
        { name: 'Group of updates', code: 'group={…}', text: 'Several updates about one item, stacked; click to expand.', render: () => card({ group: UPDATES }) },
        { name: 'Cooper summary', code: 'summary="Your summary"', text: 'Cooper sums up a group of updates in one card.', render: () => card({ summary: 'Your summary', avatar: undefined, details: 'Budget, schedule and forecast changed', meta: 'PRJ-1024 · Fleet renewal', group: [Object.assign({ key: 1 }, BASE)].concat(UPDATES) }) },
      ],
      states: [
        { name: 'Unread', text: 'A dot shows until it is opened.', render: () => card({}) },
        { name: 'Read', code: 'read', text: 'Opened or marked as read; the dot is gone.', render: () => card({ read: true }) },
        { name: 'Expanded group', code: 'defaultExpanded', text: 'Every update in the group shows, with Show less.', render: () => card({ group: UPDATES, defaultExpanded: true }) },
        { name: 'Unavailable', code: 'unavailable', text: 'The item was deleted; the card can’t be opened.', render: () => card({ unavailable: true, read: true, onClick: undefined, avatar: { initials: 'JO' }, title: 'J. Ortiz deleted PRJ-0987', details: 'Removed from the portfolio', meta: 'PRJ-0987 · Office upgrade', time: 'Tue' }) },
      ],
    },
  };
})();
