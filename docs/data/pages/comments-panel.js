/* CommentsPanel page spec (Dec 11): the Comments drawer: unresolved or resolved threads, search, one row per thread. Real kit only. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const box = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '24rem', blockSize: '32rem', display: 'flex', flexDirection: 'column' } }, node);
  const AR = { initials: 'AR', type: 'dark-pink' }, SP = { initials: 'SP', type: 'green' }, LF = { initials: 'LF', type: 'yellow' };
  const cm = (name, avatar, time, text) => [{ id: 'a', name, avatar, time, text }];
  const THREADS = [
    { id: 't42', number: '#42', place: 'Value models', type: 'action', unread: true, comments: cm('Ana Ruiz', AR, '2 days ago', 'Should the outage risk model use the 2026 failure data?') },
    { id: 't41', number: '#41', place: 'Strategic objectives', type: 'question', unread: true, comments: cm('Sam Patel', SP, '3 days ago', 'Do we need a separate objective for wildfire risk?') },
    { id: 't40', number: '#40', place: 'Enterprise goals', type: 'info', comments: cm('Lena Fischer', LF, '1 week ago', 'Goals now match the 2027 regulatory targets.') },
    { id: 't39', number: '#39', place: 'Value models', type: 'info', resolved: true, comments: cm('Sam Patel', SP, '2 weeks ago', 'The cost model weights are updated.') },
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
