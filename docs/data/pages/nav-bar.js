/* NavBar page spec (Dec 11; checklist pass Dec 17 night). Neutral tabs Page 1 / Page 2 / Page 3 (owner Dec 17).
   Try it = the full bar (wide); variants, states and the anatomy draw the real kit bar in two-column rows. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const user = { initials: 'AK', name: 'Alex Kim' };
  const STAGES = [{ value: 'p1', label: 'Page 1' }, { value: 'p2', label: 'Page 2' }, { value: 'p3', label: 'Page 3' }];
  const wrap = node => h('div', { style: { inlineSize: '100%' } }, node);
  // The open bar is wider than a half-width row: its start (logo and tabs) drawn at 80 % (picture geometry, not a token)
  const small = node => h('div', { style: { inlineSize: '100%', overflow: 'hidden' } }, h('div', { style: { zoom: 0.8 } }, node));
  const tabs = (labels, cur) => h('div', { style: { display: 'flex', flexWrap: 'nowrap', gap: 'var(--space-100)' } }, labels.map((l, i) => h(I.NavBarItem, { key: l, active: i === cur }, l)));
  const bar = p => wrap(h(I.NavBar, Object.assign({ stages: STAGES, defaultValue: 'p2', user }, p)));
  const item = (p, label) => h('div', { style: { display: 'flex' } }, h(I.NavBarItem, p, label || 'Page 1'));
  return {
    name: 'NavBar',
    try: {
      wide: true,
      render: () => bar({ hasNotifications: true }),
      code: '<IFS.NavBar stages={[{ value: "p1", label: "Page 1" }, { value: "p2", label: "Page 2" }, { value: "p3", label: "Page 3" }]} defaultValue="p2" hasNotifications user={{ initials: "AK", name: "Alex Kim" }} />',
    },
    rows: {
      variants: [
        { name: 'Stage tabs', code: 'stages', text: 'The default: the logo, then one tab per stage. Search, the bell and the initials sit at the end, as in the rows below.', render: () => small(bar({ collapsed: false, actions: h(React.Fragment), user: undefined })) },
        { name: 'Collapsed', code: 'collapsed', text: 'The stage tabs fold into a menu button. The bar does this by itself below 800 px of its own width.', render: () => bar({ collapsed: true }) },
        { name: 'Own actions', code: 'actions={…}', text: 'The screen’s own buttons take the place of search and the bell.', render: () => bar({ collapsed: true, actions: h(I.IconButton, { icon: 'system-question-hint', label: 'Help', type: 'ghost', size: 's' }) }) },
      ],
      states: [
        { name: 'Rest', text: 'A stage that is not open: soft label.', render: () => item({}) },
        { name: 'Hover', code: 'state="hover"', text: 'Under the pointer: the label turns full strength on the hover fill.', render: () => item({ state: 'hover' }) },
        { name: 'Pressed', code: 'state="pressed"', text: 'While held.', render: () => item({ state: 'pressed' }) },
        { name: 'Current', code: 'active', text: 'The open stage: the pressed fill and a full-strength label.', render: () => item({ active: true }) },
        { name: 'Focus', code: 'state="focus"', text: 'Keyboard focus shows the focus ring.', render: () => item({ state: 'focus' }) },
        { name: 'Disabled', code: 'disabled', text: 'A stage that cannot open right now.', render: () => item({ disabled: true }) },
        { name: 'Unread notifications', code: 'hasNotifications', text: 'A dot on the bell.', render: () => bar({ collapsed: true, hasNotifications: true }) },
        { name: 'Tray open', code: 'notificationsOpen', text: 'The bell keeps the open look while the notification tray shows.', render: () => bar({ collapsed: true, notificationsOpen: true }) },
      ],
    },
    anatomy: {
      render: () => h('div', { style: { inlineSize: '100%' } }, h(I.NavBar, { stages: STAGES, defaultValue: 'p2', collapsed: false, hasNotifications: true, user })),
      parts: [
        { selector: '.ifs-navbar__logo', at: 'start' },
        { selector: '.ifs-navbar__item:not([aria-current])' },
        { selector: '.ifs-navbar__item[aria-current]', below: true },
        { selector: '.ifs-navbar__buttons > :first-child' },
        { selector: '.ifs-navbar__buttons .ifs-dot-button', below: true },
        { selector: '.ifs-avatar' },
      ],
    },
    dd: [
      { kind: 'do', cap: 'Let the bar fold on its own', why: 'Below 800 px of its own width the tabs fold into the menu button (rule 12.7).', render: () => h('div', { style: { inlineSize: '22rem' } }, h(I.NavBar, { stages: STAGES, defaultValue: 'p2', user })) },
      { kind: 'dont', cap: 'Force the tabs to stay in a narrow bar', why: 'The tabs never wrap or scroll; forced open they run out of room.', render: () => h('div', { style: { inlineSize: '22rem', overflow: 'hidden' } }, h(I.NavBar, { stages: STAGES, defaultValue: 'p2', collapsed: false, user })) },
      { kind: 'do', cap: 'One or two words per stage', why: 'A stage name is a short noun people learn once.', render: () => tabs(['Overview', 'Projects', 'Reports'], 1) },
      { kind: 'dont', cap: 'Sentences as stage names', why: 'Long names crowd the bar and are hard to scan.', render: () => tabs(['Portfolio overview', 'All projects and programs'], 1) },
    ],
  };
})();
