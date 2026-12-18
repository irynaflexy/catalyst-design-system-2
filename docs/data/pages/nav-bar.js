/* NavBar page spec (Dec 11). Try it = the full bar (wide); the rows stack, each a full bar. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const user = { initials: 'AK', name: 'Alex Kim' };
  const wrap = node => h('div', { style: { inlineSize: '100%' } }, node);
  const bar = p => wrap(h(I.NavBar, Object.assign({ defaultValue: 'value', user }, p)));
  return {
    rowsWide: true,
    name: 'NavBar',
    try: {
      wide: true,
      render: () => wrap(h(I.NavBar, { defaultValue: 'value', hasNotifications: true, user })),
      code: '<IFS.NavBar defaultValue="value" hasNotifications user={{ initials: "AK", name: "Alex Kim" }} />',
    },
    rows: {
      variants: [
        { name: 'Collapsed', code: 'collapsed', text: 'The stage tabs fold into a menu button. The bar does this by itself below 800 px.', render: () => wrap(h('div', { style: { maxInlineSize: '40rem' } }, h(I.NavBar, { collapsed: true, defaultValue: 'value', user }))) },
        { name: 'Own actions', code: 'actions={…}', text: 'The screen’s own buttons replace search, settings and the bell.', render: () => bar({ actions: h(I.IconButton, { icon: 'system-question-hint', label: 'Help', type: 'ghost', size: 's' }) }) },
      ],
      states: [
        { name: 'Unread notifications', code: 'hasNotifications', text: 'A dot on the bell.', render: () => bar({ hasNotifications: true }) },
        { name: 'Tray open', code: 'notificationsOpen', text: 'The bell keeps the open look while the notification tray shows.', render: () => bar({ notificationsOpen: true }) },
      ],
    },
    parts: {
      NavBarItem: {
        code: '<IFS.NavBarItem active>Page 2</IFS.NavBarItem>',
        text: 'One stage tab. NavBar draws them from stages; the current stage is active.',
        render: () => h('div', { style: { display: 'flex', gap: 'var(--space-100)' } }, h(I.NavBarItem, null, 'Page 1'), h(I.NavBarItem, { active: true }, 'Page 2'), h(I.NavBarItem, null, 'Page 3')),
      },
    },
  };
})();
