/* Chat reminder card page spec (Dec 11; page checklist Dec 17 night). Deprecated alias of ChatHistoryCard kind="reminder": a list in Try it, named states as rows. Shown on Cooper's glass surface, as in
   the Reminders folder. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const glass = (...kids) => h('div', { className: 'ifs-cooper-surface', style: { inlineSize: '100%', maxInlineSize: 'var(--layout-region-sidenav)', padding: 'var(--space-200)', borderRadius: 'var(--radius-floating)' } },
    h('div', { className: 'ifs-history__list' }, ...kids));
  const card = p => h(I.ChatHistoryCard, Object.assign({ kind: 'reminder', title: 'Review Project 1', badge: 'In 4 days', due: 'May 2', onClick: () => {} }, p));
  return {
    name: 'Chat reminder card',
    try: {
      render: () => glass(card({ onMore: () => {} })),
      code: '<IFS.ChatHistoryCard kind="reminder" title="Review Project 1" badge="In 4 days" due="May 2" onClick={…} onMore={…} />',
    },
    anatomy: {
      render: () => glass(card({ state: 'hover', onMore: () => {} })),
      parts: [
        { selector: '.ifs-hrow', below: true, at: 'start' },
        { selector: '.ifs-hrow__label', at: 'start' },
        { selector: '.ifs-hrow .ifs-badge' },
        { selector: '.ifs-hrow__due', below: true },
        { selector: '.ifs-hrow .ifs-icon-button' },
      ],
    },
    rows: {
      states: [
        { name: 'Rest', text: 'A chat with a reminder: how soon, and the date.', render: () => glass(card({})) },
        { name: 'Hover', code: 'state="hover"', text: 'The more button appears.', render: () => glass(card({ state: 'hover', onMore: () => {} })) },
        { name: 'Active', code: 'active', text: 'The chat that is open.', render: () => glass(card({ active: true })) },
      ],
    },
  };
})();
