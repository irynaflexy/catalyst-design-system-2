/* Notifications pattern page (Dec 17 night, PATTERN-LAYOUT; model: cooper.js). Every message kind on its own. Snackbars and toasts
   are drawn in place here; on a screen IFS.snackbar() shows a snackbar bottom centre and IFS.toast() a toast notification top end
   (the snackbar / toast notification split, owner Dec 17). Generic content. Real kit (IFS.*), drawn by assets/component-page.js. */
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
  const STAGES = [{ value: 'p1', label: 'Page 1' }, { value: 'p2', label: 'Page 2' }];
  const undo = { label: 'Undo', iconLeft: 'arrow-back-up', onClick: noop };

  // The anatomy picture: where each message shows on a screen. The bell in the nav bar, an inline notification on top of the content,
  // a toast notification at the top end and a snackbar at the bottom centre. Positioned in a sized, relative box.
  const screen = () => h('div', { style: { position: 'relative', inlineSize: '46rem', maxInlineSize: '100%', blockSize: '26rem', overflow: 'hidden', border: 'var(--border-width-default) solid var(--color-border-soft)', borderRadius: 'var(--radius-card)', background: 'var(--color-surface-canvas)' } },
    h(I.NavBar, { stages: STAGES, defaultValue: 'p1', user: { initials: 'AK', name: 'Alex Kim' }, onSearch: noop, onNotifications: noop, hasNotifications: true }),
    h('div', { style: { padding: 'var(--layout-page-margin)', maxInlineSize: '20rem' } },
      h(I.InlineNotification, { type: 'warning', title: '2 projects have no owner', action: 'Assign owners', onAction: noop, closable: false })),
    h('div', { style: { position: 'absolute', insetBlockStart: 'calc(var(--layout-global-header-height) + var(--space-400))', insetInlineEnd: 'var(--space-400)', inlineSize: '22rem', maxInlineSize: 'calc(100% - 2 * var(--space-400))' } },
      h(I.ToastNotification, { avatar: { initials: 'JP', type: 'purple' }, title: 'J. Patel approved the budget request', secondaryAction: { label: 'View', onClick: noop }, onClose: noop })),
    h('div', { style: { position: 'absolute', insetBlockEnd: 'var(--space-400)', insetInline: 0, display: 'flex', justifyContent: 'center' } },
      h(I.Snackbar, { message: 'Project archived', action: undo })));

  const PAGE = {
    overview: 'Which message goes where. The result of the person’s own action is a snackbar; news from someone else or the system is a toast notification; a problem with the page is an inline notification; and the tray keeps what happened while they were away.',
    when: [
      'The person’s own action worked (“Project archived”, with Undo): a snackbar.',
      'Someone else did something, or the system has news (an upload failed, a job is running): a toast notification.',
      'A problem or condition of the page in view: an inline notification.',
      'Catching up on what happened: the tray, from the bell.',
    ],
    whenNot: [
      'A choice the person must make before going on: use a dialog.',
      'A to-do: to-dos live on the home page, not in the tray.',
      'An error in one field: the field’s own message (see [Forms](forms.html)).',
      'Success on the page: never an inline notification. It is a snackbar or a toast.',
    ],
    variantsIntro: 'Four kinds of message, each with one job, then the tray and its cards.',
    statesIntro: 'The tray with nothing in it.',
    states: [
      '**No matches for the filters:** “No notifications match these filters” with Clear all.',
      '**Unavailable item:** the card says “Unavailable” and opens nothing.',
      '**No unread updates:** the bell has no dot.',
      '**Loading and error in the tray:** not written yet.',
    ],
    anatomy: {
      render: screen,
      wide: true,
      marks: ['.ifs-dot-button--notification', '.ifs-alert', '.ifs-snackbar', '.ifs-snackbar-bar'],
      parts: [
        { name: 'Bell', text: 'In the nav bar. The dot means new since the tray was last opened; opening the tray clears it.' },
        { name: 'Inline notification', text: 'At the top of the content, above what it is about. Info, warning or error, never success. Stays until the problem is fixed.' },
        { name: 'Toast notification', text: 'From someone else or the system: top end, near the bell, newest on top. It also lands in the tray.' },
        { name: 'Snackbar', text: 'The result of the person’s own action: one line at the bottom centre, Undo at the end. Only the latest shows.' },
      ],
    },
    steps: [
      '**Act.** The person saves or archives; a snackbar confirms it, with Undo when the action can be undone. A new snackbar replaces the one on screen.',
      '**Someone else acts.** A toast with their avatar shows at the top end, the card lands on top of the tray, unread, and the bell gets its dot.',
      '**Tray open.** No toast: the card lands quietly on top, unread.',
      '**Open a card.** The item opens on what changed; the card turns read.',
      '**Mark all as read.** Reads what is in view (the tab and the filters). No snackbar, no Undo.',
    ],
    dd: [
      { kind: 'do', cap: 'Confirm the person’s own action with a snackbar.', why: 'One line at the bottom, with Undo.',
        render: () => h(I.Snackbar, { message: 'Project archived', action: undo }) },
      { kind: 'dont', cap: 'Show success as an inline notification.', why: 'Inline notifications are for problems that stay until fixed.',
        render: () => box('100%', h(I.InlineNotification, { type: 'info', title: 'Project archived' })) },
      { kind: 'do', cap: 'Keep inline errors until the problem is fixed.', why: 'The action says what fixes it.',
        render: () => box('100%', h(I.InlineNotification, { type: 'error', title: 'The project can’t be sent for approval yet', action: 'Add a budget', onAction: noop, closable: false })) },
      { kind: 'dont', cap: 'Give an inline error a close button.', why: 'Closing it hides the problem; it doesn’t fix it.' },
      { kind: 'do', cap: 'Keep the tray to updates.', why: 'Who did what, where and when.' },
      { kind: 'dont', cap: 'Put buttons or “Action required” on cards.', why: 'To-dos live on the home page.' },
    ],
    writing: [
      'Snackbars: past tense, object first (“Project archived”).',
      'Someone else’s action: their name, the verb, the item in curly quotes (“J. Patel approved “Fleet renewal””).',
      'Errors say what happened and how to fix it (“The project can’t be sent for approval yet”, action “Add a budget”).',
    ],
    placement: [
      '**Snackbar:** bottom centre of the content area, `--float-inset` above the context bar. Beside an open end-side panel it centres in the room left.',
      '**Toast notification:** top end, near the bell; at most 3 show, older ones fold into “+n more”. While a panel, drawer or Cooper window is open on the end side, toasts sit just to the start of it.',
      '**Inline notification:** at the top of the page content, the full width of the region it is about.',
      '**Tray:** opens from the bell, `--layout-region-panel` wide.',
      '**Narrow screens:** not written yet. The tray’s tabs scroll sideways when they don’t fit.',
    ],
    inContext: [
      { id: 'snackbar', view: '', title: 'A snackbar after an action', cap: 'The person deferred the project: one line at the bottom centre, with Undo.', alt: 'An investment page in Catalyst with a snackbar at the bottom centre: “Investment deferred to FY29” and Undo.',
        run: "const b = [...document.querySelectorAll('button')].find(x => /Defer to FY29/.test(x.textContent)); b && b.click();", after: 900 },
      { id: 'toast', view: '', title: 'A toast notification from the system', cap: 'An upload failed: the toast shows at the top end, near the bell, with Try again.', alt: 'The same page with an error toast at the top end: the file wasn’t uploaded because it is over 25 MB, with Try again.',
        run: "const b = [...document.querySelectorAll('button')].find(x => /An upload fails/.test(x.textContent)); b && b.click();", after: 900 },
      { id: 'inline', view: '', title: 'Inline notifications on the page', cap: 'An error the person must fix before sending, above a warning about the spend. Both stay at the top of the content until fixed.', alt: 'The same page with an inline error at the top of the content: the investment can’t be sent for approval yet, with Add a value model.',
        run: "const b = [...document.querySelectorAll('button')].find(x => /Show an approval error/.test(x.textContent)); b && b.click();" },
      { id: 'tray', view: '', title: 'The tray', cap: 'The bell opens every update, newest first, with category tabs and unread dots.', alt: 'The same page with the notification tray open under the bell: category tabs and a list of notification cards.',
        run: "const b = document.querySelector('.ifs-navbar [aria-label*=\"otification\"]'); b && b.click();" },
    ],
    related: {
      patterns: ['app-shell', 'activity', 'forms', 'cooper'],
      components: ['Snackbar', 'ToastNotification', 'InlineNotification', 'NotificationTray', 'Card', 'FilterPanel', 'NavBar'],
      later: ['A notification preferences page', 'An app-wide banner'],
    },
    a11y: [
      'Snackbars and toasts are announced through the kit’s live region. Esc closes the newest toast; focus stays where it is (rule 9.6).',
      'Hover or focus holds a snackbar or toast on screen.',
      'The tray returns focus to the bell when it closes.',
      'Unread is said in words on each card, not only by the dot.',
      'Every inline notification and toast has an icon and a title, so colour is never the only signal.',
    ],
  };

  return {
    name: 'Notifications',
    rowsWide: true,
    rows: {
      variants: [
        { name: 'Snackbar', code: 'IFS.snackbar({ message: "Project archived", action: { label: "Undo" } })', text: 'The result of the person’s own action: one line, bottom centre, often with Undo; no close button, and only the latest shows.', render: () => row(
          h(I.Snackbar, { message: 'Project archived', action: undo }),
          h(I.Snackbar, { message: 'Link copied' })) },
        { name: 'Toast notification', code: 'IFS.toast({ title: "Budget request approved", secondaryAction: { label: "View" } })', text: 'Something someone else or the system did while the person works: top end, several lines if needed, and it stays in the tray.', render: () => row(
          box('26rem', h(I.ToastNotification, { title: 'Budget request approved', secondaryAction: { label: 'View', onClick: noop }, onClose: noop })),
          box('26rem', h(I.ToastNotification, { avatar: { initials: 'SL', type: 'green' }, title: 'S. Lee shared “Spend by quarter” with you', secondaryAction: { label: 'Open', onClick: noop }, onClose: noop }))) },
        { name: 'Toast with a status', code: 'status="warning" | "error"', text: 'When the event needs attention: the status icon before the title, one body line only when it helps. Stays until closed.', render: () => row(
          box('26rem', h(I.ToastNotification, { status: 'warning', title: 'Report finished with gaps', onClose: noop }, '2 projects have no budget yet.')),
          box('26rem', h(I.ToastNotification, { status: 'error', title: 'Upload failed', secondaryAction: { label: 'Try again', onClick: noop }, onClose: noop }, 'The file is larger than 50 MB.'))) },
        { name: 'Progress toast', code: 'IFS.toast({ title: "Exporting 240 projects…", progress: { value: 40 }, onCancel })', text: 'A job that runs in the background: what is running and how far, with Cancel.', render: () => box('26rem', h(I.ToastNotification, { title: 'Exporting 240 projects…', progress: { value: 40, valueText: '96 of 240' }, onCancel: noop, onClose: noop })) },
        { name: 'Inline notification', code: '<IFS.InlineNotification type="warning" title="…" action="…" />', text: 'About this region, while the person looks at it: full width of the region, stays until it is resolved.', render: () => row(
          box('100%', h(I.InlineNotification, { type: 'info', title: 'This project is read-only' }, 'It was approved on Mar 4, 2027. Copy it to make changes.')),
          box('100%', h(I.InlineNotification, { type: 'warning', title: '2 projects have no owner', action: 'Assign owners', onAction: noop })),
          box('100%', h(I.InlineNotification, { type: 'error', title: 'The data could not be loaded', action: 'Try again', onAction: noop }))) },
        { name: 'Notification tray', code: '<IFS.NotificationTray tabs={tabs} onMarkAllRead={…}>{cards}</IFS.NotificationTray>', text: 'Opens from the bell in the nav bar: every update, newest first, with category tabs. Updates only, no to-dos.', render: () => tray({}) },
        { name: 'Notification card', code: '<IFS.Card kind="notification" title="…" details="…" meta="…" time="…" />', text: 'One update in the tray: who did what, where, when, and an unread dot until it is opened. A deleted item shows as unavailable.', render: () => box('24rem', h('div', { style: { display: 'flex', flexDirection: 'column', gap: 'var(--space-200)' } }, CARDS.slice(0, 2).map(c => h(I.Card, Object.assign({ kind: 'notification', onClick: noop }, c))), h(I.Card, { key: 'u', kind: 'notification', unavailable: true, avatar: { initials: 'RC', type: 'orange' }, title: 'R. Chen deleted PRJ-1040', meta: 'PRJ-1040 · Projects', time: 'Mon' }))) },
      ],
      states: [
        { name: 'Notification tray, empty', code: 'empty={<IFS.RegionState … />}', text: 'One line about what will show up here.', render: () => tray({ empty: h(I.RegionState, { cause: 'empty-container', icon: null, heading: 'No notifications', body: 'Updates on your projects, mentions and follows show up here.' }) }, []) },
      ],
    },
    page: PAGE,
  };
})();
