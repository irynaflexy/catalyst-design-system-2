/* Timeline page spec (Dec 11): one real example in Try it, named rows below, its parts drawn on their own.
   Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '24rem' } }, node);
  const ITEMS = [
    { key: 'a', avatar: { initials: 'JC', type: 'dark-orange' }, title: 'J. Carter', badge: 'Comment', subtitle: 'Portfolio manager', time: '3:42 PM · May 12', children: 'Sent the investment for approval.' },
    { key: 'b', avatar: { type: 'cooper', name: 'Cooper' }, title: 'Cooper', badge: 'Auto-action', time: '3:42 PM · May 12', children: 'Moved the previous plan to archived.' },
    { key: 'c', avatar: { initials: 'AP', type: 'blue' }, title: 'Ada Park', badge: 'Action', subtitle: 'Finance lead', time: '5:10 PM · May 9', children: 'Approved the Q3 forecast.' },
  ];
  const col = node => h('div', { style: { display: 'flex', flexDirection: 'column', blockSize: '5rem', inlineSize: 'var(--space-600)' } }, node);
  return {
    name: 'Timeline',
    rowsWide: true,
    try: {
      render: () => wrap(h(I.Timeline, { items: ITEMS })),
      code: '<IFS.Timeline items={items} />',
    },
    rows: {
      variants: [
        { name: 'Solid', code: 'connector="solid"', text: 'Things that happened, newest first. The default.', render: () => wrap(h(I.Timeline, { items: ITEMS.slice(0, 2) })) },
        { name: 'Dashed', code: 'connector="dash"', text: 'Steps still to come, or a loose sequence.', render: () => wrap(h(I.Timeline, { connector: 'dash', items: ITEMS.slice(0, 2) })) },
      ],
    },
    parts: {
      TimelineItem: { code: '<IFS.TimelineItem avatar={…} title="Ada Park" badge="Action" subtitle="Finance lead" time="5:10 PM · May 9">Approved the Q3 forecast.</IFS.TimelineItem>', text: 'One entry: marker, connector and content.',
        render: () => wrap(h('div', { role: 'list', 'aria-label': 'Activity' }, h(I.TimelineItem, Object.assign({}, ITEMS[2], { connector: 'none' })))) },
      TimelineMarker: { code: '<IFS.TimelineMarker size="m"><IFS.Avatar … /></IFS.TimelineMarker>', text: 'The slot at the start of an entry: a caret, an avatar or a status icon.',
        render: () => h('div', { style: { display: 'flex', alignItems: 'center', gap: 'var(--space-400)' } }, h(I.TimelineMarker, { size: 's' }), h(I.TimelineMarker, { size: 'm' }, h(I.Avatar, { size: 'm', initials: 'JC', type: 'dark-orange' }))) },
      TimelineConnector: { code: '<IFS.TimelineConnector type="dash" />', text: 'The line between two entries: solid or dashed.',
        render: () => h('div', { style: { display: 'flex', gap: 'var(--space-600)' } }, col(h(I.TimelineConnector)), col(h(I.TimelineConnector, { type: 'dash' }))) },
    },
  };
})();
