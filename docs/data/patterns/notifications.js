/* Notifications showcase (Dec 17, owner): every message kind on its own. Toasts and snackbars are drawn in place here; on a screen
   IFS.toast() shows a toast top end and IFS.snackbar() a snackbar bottom centre. Generic content. Real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  const box = (w, node) => h('div', { style: { inlineSize: '100%', maxInlineSize: w } }, node);
  const row = (...kids) => h('div', { style: { display: 'flex', flexDirection: 'column', gap: 'var(--space-400)', alignItems: 'flex-start', inlineSize: '100%' } }, ...kids);
  const TABS = ['All', 'Tab 1', 'Tab 2', 'Tab 3'].map(l => ({ value: l, label: l }));
  const CARDS = [
    { key: 'a', tag: 'Tab 1', avatar: { initials: 'JP', type: 'purple' }, title: 'J. Patel approved the budget request', details: 'Q3 budget request for $1.2M', meta: 'PRJ-1024 · Budget', time: '11:20' },
    { key: 'b', tag: 'Tab 2', avatar: { initials: 'AK', type: 'blue' }, title: 'A. Kim mentioned you', details: 'Can we move the start date to Q2?', meta: 'PRJ-1031 · Comments', time: '10:43' },
    { key: 'c', tag: 'Tab 3', avatar: { type: 'cooper' }, title: 'Cooper updated the forecast', details: '$2.0M → $2.4M (+20%)', meta: 'PRJ-1024 · Forecast', time: '8:45', read: true },
  ];
  const tray = (props, cards) => h('div', { style: { display: 'flex', blockSize: '30rem' } },
    h(I.NotificationTray, Object.assign({ inline: true, tabs: TABS, defaultTab: 'All', onMarkAllRead: noop, onFilter: noop }, props),
      (cards || CARDS).map(c => h(I.Card, Object.assign({ kind: 'notification', onClick: noop }, c)))));
  return {
    name: 'Notifications',
    rowsWide: true,
    rows: {
      types: [
        { name: 'Toast notification', code: 'IFS.toast({ title: "Budget request approved", secondaryAction: { label: "View" } })', text: 'Something the system did, or someone else did, while the person works: top end, closes by itself and stays in the tray.', render: () => row(
          box('26rem', h(I.ToastNotification, { title: 'Budget request approved', secondaryAction: { label: 'View', onClick: noop }, onClose: noop })),
          box('26rem', h(I.ToastNotification, { avatar: { initials: 'SL', type: 'green' }, title: 'S. Lee shared “Spend by quarter” with you', secondaryAction: { label: 'Open', onClick: noop }, onClose: noop }))) },
        { name: 'Toast with a status', code: 'status="warning" | "error"', text: 'When the event needs attention: the status icon before the title, one body line only when it helps.', render: () => row(
          box('26rem', h(I.ToastNotification, { status: 'warning', title: 'Report finished with gaps', onClose: noop }, '2 projects have no budget yet.')),
          box('26rem', h(I.ToastNotification, { status: 'error', title: 'Upload failed', secondaryAction: { label: 'Try again', onClick: noop }, onClose: noop }, 'The file is larger than 50 MB.'))) },
        { name: 'Progress toast', code: 'IFS.toast({ title: "Exporting 240 projects…", progress: { value: 40 }, onCancel })', text: 'A job that runs in the background: what is running and how far, with Cancel.', render: () => box('26rem', h(I.ToastNotification, { title: 'Exporting 240 projects…', progress: { value: 40, valueText: '96 of 240' }, onCancel: noop, onClose: noop })) },
        { name: 'Snackbar', code: 'IFS.snackbar({ message: "Project archived", action: { label: "Undo" } })', text: 'The result of the person’s own action: one line, bottom centre, often with Undo; only the latest shows.', render: () => row(
          h(I.Snackbar, { message: 'Project archived', action: { label: 'Undo', iconLeft: 'arrow-back-up', onClick: noop } }),
          h(I.Snackbar, { message: 'Link copied' })) },
        { name: 'Inline notification', code: '<IFS.InlineNotification type="warning" title="…" action="…" />', text: 'About this region, while the person looks at it: full width of the region, stays until it is resolved.', render: () => row(
          box('100%', h(I.InlineNotification, { type: 'info', title: 'This project is read-only' }, 'It was approved on Mar 4, 2027. Copy it to make changes.')),
          box('100%', h(I.InlineNotification, { type: 'warning', title: '2 projects have no owner', action: 'Assign owners', onAction: noop })),
          box('100%', h(I.InlineNotification, { type: 'error', title: 'The data could not be loaded', action: 'Try again', onAction: noop }))) },
        { name: 'Notification tray', code: '<IFS.NotificationTray tabs={tabs} onMarkAllRead={…}>{cards}</IFS.NotificationTray>', text: 'Opens from the bell in the nav bar: every update, newest first, with category tabs. Updates only, no to-dos.', render: () => tray({}) },
        { name: 'Notification tray, empty', code: 'empty={<IFS.RegionState … />}', text: 'One line about what will show up here.', render: () => tray({ empty: h(I.RegionState, { cause: 'empty-container', icon: null, heading: 'No notifications', body: 'Updates on your projects, mentions and follows show up here.' }) }, []) },
        { name: 'Notification card', code: '<IFS.Card kind="notification" title="…" details="…" meta="…" time="…" />', text: 'One update in the tray: who did what, where, when, and an unread dot until it is opened.', render: () => box('24rem', h('div', { style: { display: 'flex', flexDirection: 'column', gap: 'var(--space-200)' } }, CARDS.slice(0, 2).map(c => h(I.Card, Object.assign({ kind: 'notification', onClick: noop }, c))), h(I.Card, { key: 'u', kind: 'notification', unavailable: true, avatar: { initials: 'RC', type: 'orange' }, title: 'R. Chen deleted PRJ-1040', meta: 'PRJ-1040 · Projects', time: 'Mon' }))) },
      ],
    },
  };
})();
