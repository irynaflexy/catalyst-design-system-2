/* Evidence chain drawer page spec (Dec 11). Try it = the open drawer behind one Cooper value; rows = its two tabs and the confidence zones.
   Real kit (IFS.*), drawn open in place (floating={false}). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  const RATIONALE = [
    { title: 'Why it’s flagged', items: [
      { key: 'a', title: 'Feeder condition assessment', onOpen: noop, children: '“7 feeder sections show worsening condition.”', badge: 'Aging asset risk increasing' },
      { key: 'b', title: 'Network capacity study', onOpen: noop, children: '“Feeder loading is close to its limits.”', badge: 'Limited network flexibility' }] },
    { title: 'Considered but not included', items: [
      { key: 'c', type: 'user', user: { name: 'L. Moreno', initials: 'LM', type: 'blue' }, children: '“Deferring three years crosses our risk tolerance.”' }] },
  ];
  const C = ['var(--color-data-viz-categorical-1)', 'var(--color-data-viz-categorical-3)', 'var(--color-data-viz-categorical-5)'];
  const BENCH = {
    description: 'Similar feeder renewal ideas most often cover 5–10 feeders.',
    summary: [{ label: 'Similar past ideas', value: '340 ideas' }, { label: 'Peer utilities', value: '27 utilities' }],
    scope: { label: 'Typical scope', value: '5–10 feeders',
      legend: [{ label: '1–5 feeders', color: C[0] }, { label: '5–10 feeders', color: C[1] }, { label: '10+ feeders', color: C[2] }],
      columns: [['<40', [8, 11, 8]], ['40–50', [8, 45, 22]], ['50–60', [10, 24, 34]], ['>60', [13, 10, 10]]]
        .map(([label, v]) => ({ label, segments: [C[2], C[1], C[0]].map((color, i) => ({ value: v[i], color })) })) },
  };
  const drawer = p => h(I.EvidenceChainDrawer, { floating: false, value: 87, rationale: RATIONALE, benchmark: BENCH, ...p });
  // Rows are full width (rowsWide): each panel is drawn at its real size.
  const Fit = ({ w, hgt, children }) => h('div', { style: { inlineSize: w + 'px', maxInlineSize: '100%', blockSize: hgt ? hgt + 'px' : undefined, flex: 'none', display: 'flex' } }, children);
  const fit = p => h(Fit, { w: 380, hgt: 620 }, drawer(p));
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
        { name: 'Peer benchmark', code: 'defaultTab="benchmark"', text: 'How the value compares with similar ideas at peer utilities.', render: () => fit({ defaultTab: 'benchmark' }) },
      ],
      states: [
        { name: 'Low confidence', code: 'value={60}', text: 'Under 70%: the strength bar sits in Reject.', render: () => fit({ value: 60 }) },
        { name: 'High confidence', code: 'value={96}', text: 'Over 90%: the strength bar sits in Approve.', render: () => fit({ value: 96 }) },
      ],
    },
  };
})();
