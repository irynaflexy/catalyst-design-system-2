/* NotificationCard page spec (Dec 11; Dec 17 checklist pass): Card kind="notification", one update in the notification tray.
   Updates only, no buttons. One real example in Try it, named rows, pinned anatomy, do and don't. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '24rem' } }, node);
  const BASE = { avatar: { initials: 'JP' }, title: 'J. Patel approved the budget request', details: 'Budget request for $1.2M', meta: 'Project 1 · Budget', time: '11:20', onClick: () => {} };
  const UPDATES = [
    { key: 2, avatar: { initials: 'AK' }, title: 'A. Kim updated the schedule', details: 'Start: Mar 2027 → Jun 2027', meta: 'Project 1 · Schedule', time: '10:43', onClick: () => {} },
    { key: 3, avatar: { type: 'cooper' }, title: 'Cooper updated the forecast', details: '$2.0M → $2.4M (+20%)', meta: 'Project 1 · Forecast', time: '8:45', read: true, onClick: () => {} },
  ];
  const card = extra => wrap(h(I.Card, Object.assign({ kind: 'notification' }, BASE, extra)));
  const stack = (...k) => h('div', { style: { display: 'flex', flexDirection: 'column', gap: 'var(--space-100)', inlineSize: '100%', maxInlineSize: '24rem' } }, ...k);
  return {
    name: 'NotificationCard',
    try: {
      render: () => card({ tag: 'My work' }),
      code: '<IFS.Card kind="notification" tag="My work" avatar={{ initials: "JP" }} title="J. Patel approved the budget request" details="Budget request for $1.2M" meta="Project 1 · Budget" time="11:20" onClick={…} />',
    },
    rows: {
      variants: [
        { name: 'Update', code: 'title details meta', text: 'One update about an item, by a person.', render: () => card({}) },
        { name: 'With category', code: 'tag="Mentions"', text: 'The category tag, shown in the All tab of the tray.', render: () => card({ tag: 'Mentions', avatar: { initials: 'AK' }, title: 'A. Kim mentioned you', details: 'Can we move the start date to Q2?', meta: 'Project 2 · Comments' }) },
        { name: 'Group of updates', code: 'group={…}', text: 'Several updates about one item, stacked; click to expand.', render: () => card({ group: UPDATES }) },
        { name: 'Cooper summary', code: 'summary="Your summary"', text: 'Cooper sums up a group of updates in one card.', render: () => card({ summary: 'Your summary', avatar: undefined, details: 'Budget, schedule and forecast changed', meta: 'Project 1 · Fleet renewal', group: [Object.assign({ key: 1 }, BASE)].concat(UPDATES) }) },
      ],
      states: [
        { name: 'Unread', text: 'A dot shows until it is opened.', render: () => card({}) },
        { name: 'Read', code: 'read', text: 'Opened or marked as read; the dot is gone.', render: () => card({ read: true }) },
        { name: 'Expanded group', code: 'defaultExpanded', text: 'Every update in the group shows, with Show less.', render: () => card({ group: UPDATES, defaultExpanded: true }) },
        { name: 'Unavailable', code: 'unavailable', text: 'The item was deleted; the card can’t be opened.', render: () => card({ unavailable: true, read: true, onClick: undefined, avatar: { initials: 'JO' }, title: 'J. Ortiz deleted Project 3', details: 'Removed from the portfolio', meta: 'Project 3 · Office upgrade', time: 'Tue' }) },
      ],
    },
    anatomy: {
      render: () => h('div', { style: { inlineSize: '100%' } }, h(I.Card, Object.assign({ kind: 'notification', tag: 'My work' }, BASE, { title: 'J. Patel approved', meta: 'Project 1', details: 'Budget request for $1.2M' }))),
      parts: [
        { selector: '.ifs-notification__lead', at: 'start' },
        { selector: '.ifs-notification__main', at: 'text' },
        { selector: '.ifs-notification .ifs-badge' },
        { selector: '.ifs-notification__unread' },
        { selector: '.ifs-notification__meta', below: true, at: 'text' },
        { selector: '.ifs-notification__details', below: true, at: 'text' },
        { selector: '.ifs-notification__time', below: true },
      ],
    },
    dd: [
      { kind: 'do', cap: 'One card for several updates about one item', why: 'A group keeps the tray short; it opens to show each update.', render: () => card({ group: UPDATES }) },
      { kind: 'dont', cap: 'A card for each update about the same item', why: 'The tray fills with one item and hides the rest.', render: () => stack(card({}), card(UPDATES[0])) },
      { kind: 'do', cap: 'Say who did what in the title', why: 'The update reads at a glance, without opening it.', render: () => card({}) },
      { kind: 'dont', cap: 'A vague title', why: '“Update” or “Something changed” makes people open every card.', render: () => card({ title: 'Update', details: 'Something changed' }) },
    ],
  };
})();
