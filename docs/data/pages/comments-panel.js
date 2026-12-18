/* CommentsPanel page spec (Dec 11): the Comments panel (docked, DRAWER-STD): unresolved or resolved threads, search, one row per thread. Real kit only. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const box = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '24rem', blockSize: '32rem', display: 'flex', flexDirection: 'column' } }, node);
  const AK = { initials: 'AK', type: 'dark-pink' }, SL = { initials: 'SL', type: 'green' }, TB = { initials: 'TB', type: 'yellow' };
  const cm = (name, avatar, time, text) => [{ id: 'a', name, avatar, time, text }];
  const THREADS = [
    { id: 't42', number: '#42', place: 'Budget', type: 'action', unread: true, comments: cm('Alex Kim', AK, '2 days ago', 'Can we move the start date to Q2?') },
    { id: 't41', number: '#41', place: 'Schedule', type: 'question', unread: true, comments: cm('Sam Lee', SL, '3 days ago', 'Should the contingency be 10% or 15%?') },
    { id: 't40', number: '#40', place: 'Overview', type: 'info', comments: cm('Taylor Brooks', TB, '1 week ago', 'Costs now match the vendor quote.') },
    { id: 't39', number: '#39', place: 'Budget', type: 'info', resolved: true, comments: cm('Sam Lee', SL, '2 weeks ago', 'The budget split is updated.') },
  ];
  const panel = p => box(h(I.CommentsPanel, Object.assign({ threads: THREADS, onOpen: () => {}, onResolve: () => {}, onUnresolve: () => {}, onClose: () => {}, style: { flex: '1 1 auto', minBlockSize: 0 } }, p)));
  return {
    name: 'CommentsPanel',
    rowsWide: true, // drawn at real size, full-width rows
    try: {
      render: () => panel({}),
      code: '<IFS.CommentsPanel threads={threads} onOpen={thread => …} onResolve={thread => …} onClose={…} />',
    },
    rows: {
      variants: [
        { name: 'Unresolved', code: 'filter="unresolved"', text: 'Threads still open, newest first. The default.', render: () => panel({ selectedId: 't42' }) },
        { name: 'Resolved', code: 'filter="resolved"', text: 'Threads that are done; each can be unresolved.', render: () => panel({ defaultFilter: 'resolved' }) },
        { name: 'All resolved', text: 'Nothing left open: an empty state says you are ready for review.', render: () => panel({ threads: THREADS.slice(3) }) },
      ],
    },
  };
})();
