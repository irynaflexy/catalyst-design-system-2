/* CommentCallout page spec (Dec 11): the thread opened in place from a pin or a Comments panel row. Real kit only. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '25rem' } }, node);
  const ME = { name: 'Jordan Lee', avatar: { initials: 'JL', type: 'black' } };
  const people = [{ name: 'Ana Ruiz', role: 'Asset manager', avatar: { initials: 'AR', type: 'dark-pink' } }, { name: 'Sam Patel', role: 'Planning engineer', avatar: { initials: 'SP', type: 'green' } }];
  const C = [
    { id: 'a', name: 'Ana Ruiz', time: '2 days ago', avatar: people[0].avatar, text: 'Should the outage risk model use the 2026 failure data?' },
    { id: 'b', name: 'Sam Patel', time: '1 hour ago', avatar: people[1].avatar, text: 'Yes, the 2025 data misses the winter storms.' },
  ];
  const thread = (extra) => Object.assign({ id: 't42', number: '#42', comments: C }, extra);
  // A thread that keeps its own state, as the page's thread store would (useCommentThreads).
  function Callout({ start, cooperSuggestion }) {
    const [t, setT] = React.useState(start);
    return h(I.CommentCallout, { thread: t, currentUser: ME, people, cooperSuggestion, onClose: () => {},
      onCommentsChange: cm => setT(Object.assign({}, t, { comments: cm })), onResolve: () => setT(Object.assign({}, t, { resolved: true })), onUnresolve: () => setT(Object.assign({}, t, { resolved: false })) });
  }
  return {
    name: 'CommentCallout',
    rowsWide: true, // drawn at real size, full-width rows
    try: {
      render: () => wrap(h(Callout, { start: thread() })),
      code: '<IFS.CommentCallout thread={thread} currentUser={me} people={people} onCommentsChange={…} onResolve={…} onUnresolve={…} onClose={…} />',
    },
    rows: {
      variants: [
        { name: 'Open thread', text: 'Replies, the reply field, and resolve in the header.', render: () => wrap(h(Callout, { start: thread() })) },
        { name: 'Resolved', code: 'thread={{ resolved: true, … }}', text: 'Authors turn inactive; unresolve is in the menu.', render: () => wrap(h(Callout, { start: thread({ resolved: true }) })) },
        { name: 'Cooper suggestion', code: 'cooperSuggestion={…}', text: 'For a thread that needs action, Cooper offers to do it.', render: () => wrap(h(Callout, { start: thread({ comments: C.slice(0, 1) }), cooperSuggestion: { label: 'Do it with Cooper' } })) },
      ],
    },
  };
})();
