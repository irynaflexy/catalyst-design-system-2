/* Timeline page spec (Dec 11; Dec 17 checklist pass): one real example in Try it, named rows, pinned anatomy, do and don't.
   Every visual is the real kit (IFS.*). Version history and Approval chain are its presets (their own sections, from the kit). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '24rem' } }, node);
  const ITEMS = [
    { key: 'a', avatar: { initials: 'AK', type: 'dark-orange' }, title: 'Alex Kim', badge: 'Comment', subtitle: 'Project manager', time: '3:42 PM · May 12', children: 'Sent the budget request for approval.' },
    { key: 'b', avatar: { type: 'cooper', name: 'Cooper' }, title: 'Cooper', badge: 'Auto-action', time: '3:42 PM · May 12', children: 'Moved the previous draft to archived.' },
    { key: 'c', avatar: { initials: 'SL', type: 'blue' }, title: 'Sam Lee', badge: 'Action', subtitle: 'Finance lead', time: '5:10 PM · May 9', children: 'Approved the budget request.' },
  ];
  const tl = (items, extra) => wrap(h(I.Timeline, Object.assign({ items: items || ITEMS.slice(0, 2) }, extra)));
  const ago = new Date(Date.now() - 2 * 3600 * 1000);
  const col = node => h('div', { style: { display: 'flex', flexDirection: 'column', blockSize: '5rem', inlineSize: 'var(--space-600)' } }, node);
  return {
    name: 'Timeline',
    try: {
      render: () => wrap(h(I.Timeline, { items: ITEMS })),
      code: '<IFS.Timeline items={items} />',
    },
    rows: {
      variants: [
        { name: 'Solid', code: 'connector="solid"', text: 'Things that happened, newest first. The default.', render: () => tl() },
        { name: 'Dashed', code: 'connector="dash"', text: 'Steps still to come, or a loose sequence.', render: () => tl(null, { connector: 'dash' }) },
      ],
      states: [
        { name: 'Time as text', code: 'time="5:10 PM · May 9"', text: 'The time is plain text.', render: () => tl([ITEMS[2]]) },
        { name: 'Exact time on hover', code: 'dateTime={…}', text: 'A relative time (“2 hours ago”) shows the exact date and time in a tooltip on hover and keyboard focus.', render: () => tl([Object.assign({}, ITEMS[0], { time: '2 hours ago', dateTime: ago })]) },
      ],
    },
    anatomy: {
      render: () => h('div', { style: { inlineSize: '100%' }, role: 'list', 'aria-label': 'Activity' },
        h(I.TimelineItem, Object.assign({}, ITEMS[0], { subtitle: undefined, connector: 'solid' }))),
      parts: [
        { selector: '.ifs-tl-marker', at: 'start' },
        { selector: '.ifs-tl-item__title', at: 'text' },
        { selector: '.ifs-badge' },
        { selector: '.ifs-tl-item__time' },
        { selector: '.ifs-tl-connector', below: true },
        { selector: '.ifs-tl-item__body', below: true, at: 'text' },
      ],
    },
    dd: [
      { kind: 'do', cap: 'Solid for what happened', why: 'Newest first, joined by a solid line.', render: () => tl() },
      { kind: 'dont', cap: 'Dashed for history', why: 'A dashed line means steps still to come.', render: () => tl(null, { connector: 'dash' }) },
      { kind: 'do', cap: 'One short sentence per entry', why: 'What happened, in the past tense; details open from the item.', render: () => tl([ITEMS[2]]) },
      { kind: 'dont', cap: 'Long paragraphs in the body', why: 'The feed becomes hard to scan.', render: () => tl([Object.assign({}, ITEMS[2], { children: 'Approved the budget request after reviewing the cost estimate, the schedule, the vendor quotes and the risk register with the finance team.' })]) },
    ],
    parts: {
      TimelineItem: { code: '<IFS.TimelineItem avatar={…} title="Sam Lee" badge="Action" subtitle="Finance lead" time="5:10 PM · May 9">Approved the budget request.</IFS.TimelineItem>', text: 'One entry: marker, connector and content.',
        render: () => wrap(h('div', { role: 'list', 'aria-label': 'Activity' }, h(I.TimelineItem, Object.assign({}, ITEMS[2], { connector: 'none' })))) },
      TimelineMarker: { code: '<IFS.TimelineMarker size="m"><IFS.Avatar … /></IFS.TimelineMarker>', text: 'The slot at the start of an entry: a caret, an avatar or a status icon.',
        render: () => h('div', { style: { display: 'flex', alignItems: 'center', gap: 'var(--space-400)' } }, h(I.TimelineMarker, { size: 's' }), h(I.TimelineMarker, { size: 'm' }, h(I.Avatar, { size: 'm', initials: 'AK', type: 'dark-orange' }))) },
      TimelineConnector: { code: '<IFS.TimelineConnector type="dash" />', text: 'The line between two entries: solid or dashed.',
        render: () => h('div', { style: { display: 'flex', gap: 'var(--space-600)' } }, col(h(I.TimelineConnector)), col(h(I.TimelineConnector, { type: 'dash' }))) },
    },
  };
})();
