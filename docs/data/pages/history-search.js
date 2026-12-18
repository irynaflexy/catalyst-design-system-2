/* History search page spec (Dec 11): the search overlay in Try it, named states as rows. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const chats = [
    { id: 'c1', title: 'Risk review', time: 'Now', group: 'today' },
    { id: 'c2', title: 'Fleet renewal risks', time: '6h ago', group: 'today' },
    { id: 'c3', title: 'Risk by department', time: '2d ago', group: 'week' },
    { id: 'c4', title: 'Q3 budget review', time: '3d ago', group: 'week' },
    { id: 'c5', title: 'Schedule risk on Data platform', time: 'Mar 20', group: 'earlier' },
  ];
  return {
    name: 'History search',
    rowsWide: true, // wider than the 18rem picture column: drawn at real size
    try: {
      render: () => h(I.HistorySearch, { chats, defaultQuery: 'risk', activeChatId: 'c1', onOpenChat: () => {}, onClose: () => {} }),
      code: '<IFS.HistorySearch chats={chats} defaultQuery="risk" activeChatId="c1" onOpenChat={…} onClose={…} />',
      wide: true,
    },
    rows: {
      states: [
        { name: 'Results', code: 'query="risk"', text: 'Hits grouped by when they were used, the word highlighted.', render: () => h(I.HistorySearch, { chats, query: 'risk' }) },
        { name: 'No results', text: 'Nothing matches: says so, with a hint.', render: () => h(I.HistorySearch, { chats, query: 'pipeline' }) },
      ],
    },
  };
})();
