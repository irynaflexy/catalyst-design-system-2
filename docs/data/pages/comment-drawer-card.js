/* CommentDrawerCard page spec (Dec 11): one thread row in the Comments panel. Real kit only. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '24rem' } }, node);
  const TEXT = 'Should the outage risk model use the 2026 failure data?';
  const card = p => wrap(h(I.CommentDrawerCard, Object.assign({ type: 'read', number: '#42', place: 'Value models', name: 'Ana Ruiz', time: '2 days ago', avatar: { initials: 'AR', type: 'dark-pink' },
    onResolve: () => {}, menu: [{ copy: true }] }, p), TEXT));
  return {
    name: 'CommentDrawerCard',
    rowsWide: true, // drawn at real size, full-width rows
    try: {
      render: () => card({ type: 'new', actionRequired: true, onClick: () => {} }),
      code: '<IFS.CommentDrawerCard type="new" number="#42" place="Value models" name="Ana Ruiz" time="2 days ago" avatar={{ initials: \'AR\', type: \'dark-pink\' }} actionRequired onClick={…} onResolve={…}>…</IFS.CommentDrawerCard>',
    },
    rows: {
      variants: [
        { name: 'New', code: 'type="new"', text: 'Unread, with a blue dot.', render: () => card({ type: 'new' }) },
        { name: 'Read', code: 'type="read"', text: 'Seen; the author’s avatar turns inactive. The default.', render: () => card({}) },
        { name: 'Resolved', code: 'type="resolved"', text: 'Done; no resolve button, unresolve is in the menu.', render: () => card({ type: 'resolved', onResolve: undefined, menu: [{ label: 'Unresolve', icon: 'arrow-back-up' }, { copy: true }] }) },
        { name: 'Cooper', code: 'type="cooper"', text: 'Cooper is in the thread and it needs your review.', render: () => card({ type: 'cooper', avatars: [{ type: 'cooper' }] }) },
        { name: 'Action required', code: 'actionRequired', text: 'A badge for a thread that asks you to act.', render: () => card({ type: 'new', actionRequired: true }) },
      ],
      states: [
        { name: 'Rest', text: 'Ready to open.', render: () => card({}) },
        { name: 'Hover', code: 'state="hover"', text: 'Resolve and the menu appear.', render: () => card({ state: 'hover' }) },
        { name: 'Selected', code: 'selected', text: 'Its thread is open on the canvas.', render: () => card({ state: 'selected' }) },
        { name: 'Focus', code: 'state="focus"', text: 'Keyboard focus shows the focus ring.', render: () => card({ state: 'focus' }) },
      ],
    },
  };
})();
