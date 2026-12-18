/* Evidence chain drawer page spec (Dec 11). Try it = the open drawer behind one Cooper value; rows = its two tabs and the confidence zones.
   DRAWER-STD (owner Dec 17): the drawer is only for the map and the canvas; everywhere else the same content is the docked EvidenceChainPanel (row below).
   Real kit (IFS.*), drawn open in place (floating={false}). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  const RATIONALE = [
    { title: 'Why it’s flagged', items: [
      { key: 'a', title: 'Cost estimate review', onOpen: noop, children: '“Three vendor quotes came in 18% over the estimate.”', badge: 'Cost risk rising' },
      { key: 'b', title: 'Resourcing plan', onOpen: noop, children: '“The delivery team is fully booked until Q3.”', badge: 'Limited team capacity' }] },
    { title: 'Considered but not included', items: [
      { key: 'c', type: 'user', user: { name: 'Sam Lee', initials: 'SL', type: 'blue' }, children: '“Waiting a year would push the cost past the budget.”' }] },
  ];
  const C = ['var(--color-data-viz-categorical-1)', 'var(--color-data-viz-categorical-3)', 'var(--color-data-viz-categorical-5)'];
  const BENCH = {
    description: 'Similar past projects most often run 6–12 months.',
    summary: [{ label: 'Similar past projects', value: '340 projects' }, { label: 'Peer organizations', value: '27 organizations' }],
    scope: { label: 'Typical duration', value: '6–12 months',
      legend: [{ label: 'Under 6 months', color: C[0] }, { label: '6–12 months', color: C[1] }, { label: '12+ months', color: C[2] }],
      columns: [['<40', [8, 11, 8]], ['40–50', [8, 45, 22]], ['50–60', [10, 24, 34]], ['>60', [13, 10, 10]]]
        .map(([label, v]) => ({ label, segments: [C[2], C[1], C[0]].map((color, i) => ({ value: v[i], color })) })) },
  };
  const drawer = p => h(I.EvidenceChainDrawer, { floating: false, value: 87, rationale: RATIONALE, benchmark: BENCH, ...p });
  // Rows are full width (rowsWide): each panel is drawn at its real size.
  const Fit = ({ w, hgt, children }) => h('div', { style: { inlineSize: w + 'px', maxInlineSize: '100%', blockSize: hgt ? hgt + 'px' : undefined, flex: 'none', display: 'flex' } }, children);
  const fit = p => h(Fit, { w: 380, hgt: 620 }, drawer(p));
  const Docked = I.EvidenceChainPanel || I.EvidenceChainDrawer; // the site's kit copy may predate EvidenceChainPanel until the next sync
  return {
    name: 'Evidence chain drawer',
    rowsWide: true,
    try: {
      render: () => h('div', { style: { blockSize: '44rem', display: 'flex' } }, drawer({})),
      code: '<IFS.EvidenceChainDrawer floating={false} value={87} rationale={rationale} benchmark={benchmark} onOpenChange={…} />',
    },
    rows: {
      variants: [
        { name: 'Rationale', code: 'defaultTab="rationale"', text: 'The sources and reasoning behind the value. The default tab.', render: () => fit({}) },
        { name: 'Docked panel', code: '<IFS.EvidenceChainPanel …/>', text: 'Off the map and canvas: the same content as a docked push panel, in the place of the panel it was opened from.', render: () => h(Fit, { w: 380, hgt: 620 }, h(Docked, { floating: false, value: 87, rationale: RATIONALE, benchmark: BENCH })) },
        { name: 'Peer benchmark', code: 'defaultTab="benchmark"', text: 'How the value compares with similar ideas at peer organizations.', render: () => fit({ defaultTab: 'benchmark' }) },
      ],
      states: [
        { name: 'Low confidence', code: 'value={60}', text: 'Under 70%: the strength bar sits in Reject.', render: () => fit({ value: 60 }) },
        { name: 'High confidence', code: 'value={96}', text: 'Over 90%: the strength bar sits in Approve.', render: () => fit({ value: 96 }) },
      ],
    },
  };
})();
