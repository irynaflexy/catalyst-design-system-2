/* CommentThread page spec (Dec 11): the full thread of a comment: replies, resolve and the reply field. Real kit only. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '25rem' } }, node);
  const ME = { name: 'Jordan Patel', avatar: { initials: 'JP', type: 'black' } };
  const T = [
    { id: 1, name: 'Alex Kim', time: '2 days ago', avatar: { initials: 'AK', type: 'dark-pink' }, text: 'Can we move the start date to Q2?' },
    { id: 2, name: 'Sam Lee', time: '1 hour ago', avatar: { initials: 'SL', type: 'green' }, text: '@Jordan Patel can you confirm before we send it for approval?', mentions: ['Jordan Patel'] },
    { id: 3, name: 'Jordan Patel', time: 'Just now', avatar: ME.avatar, text: 'Yes, I updated the budget this morning.', you: true },
  ];
  const t = p => wrap(h(I.CommentThread, Object.assign({ number: '#42', defaultComments: T, currentUser: ME, onClose: () => {} }, p)));
  return {
    name: 'CommentThread',
    rowsWide: true, // drawn at real size, full-width rows
    try: {
      render: () => t({}),
      code: '<IFS.CommentThread number="#42" defaultComments={comments} currentUser={{ name: \'Jordan Patel\', avatar: { initials: \'JP\', type: \'black\' } }} onClose={…} />',
    },
    rows: {
      variants: [
        { name: 'Default', text: 'An open thread: resolve, copy link and close in the header.', render: () => t({ defaultComments: T.slice(0, 2) }) },
        { name: 'Cooper suggestion', code: 'cooperSuggestion={…}', text: 'Cooper offers to do what the thread asks.', render: () => t({ defaultComments: T.slice(0, 1), cooperSuggestion: { label: 'Do it with Cooper' } }) },
        { name: 'Resolved', code: 'resolved', text: 'Done: authors turn inactive; unresolve is in the menu.', render: () => t({ defaultComments: T.slice(0, 2), defaultResolved: true }) },
        { name: 'Editing', code: 'editingId={3}', text: 'Changing your own reply in place.', render: () => t({ defaultComments: T.slice(2), editingId: 3 }) },
      ],
    },
    parts: {
      Comment: { code: '<IFS.Comment name="Alex Kim" time="2 days ago" avatar={{ initials: \'AK\', type: \'dark-pink\' }}>…</IFS.Comment>', text: 'One reply: the author, when, and the text with any @mentions.',
        render: () => wrap(h(I.Comment, { name: 'Alex Kim', time: '2 days ago', avatar: { initials: 'AK', type: 'dark-pink' } }, 'Can we move the start date to Q2?')) },
    },
  };
})();
