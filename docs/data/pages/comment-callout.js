/* CommentCallout page spec (Dec 11): the thread opened in place from a pin or a Comments panel row. Real kit only. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '25rem' } }, node);
  const ME = { name: 'Jordan Patel', avatar: { initials: 'JP', type: 'black' } };
  const people = [{ name: 'Alex Kim', role: 'Portfolio analyst', avatar: { initials: 'AK', type: 'dark-pink' } }, { name: 'Sam Lee', role: 'Finance lead', avatar: { initials: 'SL', type: 'green' } }];
  const C = [
    { id: 'a', name: 'Alex Kim', time: '2 days ago', avatar: people[0].avatar, text: 'Can we move the start date to Q2?' },
    { id: 'b', name: 'Sam Lee', time: '1 hour ago', avatar: people[1].avatar, text: 'Yes, the supplier confirmed the new date.' },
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
