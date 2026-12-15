/* Compare view page spec (Dec 11). Try it = one compare screen body: the header, four stat cards and the Sankey. Real kit (IFS.*).
   Rows are full width (rowsWide). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const GROUPS = [
    { title: 'Top benchmarks', items: [{ value: 'best', label: 'Best in class' }, { value: 'peer', label: 'Peer average' }] },
    { title: 'Versions', items: [{ value: 'v3', label: 'Version 3', status: { type: 'archive', label: 'Archived' } }] },
  ];
  const STATS = [
    { key: 'risk', title: 'Risk coverage', trend: '6%', trendDirection: 'up', fromLabel: 'Peer average', from: '84%', toLabel: 'FY27', to: '90%', description: 'of investments scored' },
    { key: 'cap', title: 'Total capital', trend: '4.1%', trendDirection: 'up', fromLabel: 'Peer average', from: '$1.18B', toLabel: 'FY27', to: '$1.23B' },
    { key: 'bcr', title: 'Benefit-cost ratio', trend: '0.3', trendDirection: 'up', fromLabel: 'Peer average', from: '2.1', toLabel: 'FY27', to: '2.4' },
    { key: 'obj', title: 'Strategic objectives', trend: '1', trendDirection: 'down', fromLabel: 'Peer average', from: '6', toLabel: 'FY27', to: '5' },
  ];
  const SANKEY = {
    columns: [{ id: 'g', label: 'Goals' }, { id: 'o', label: 'Strategic objectives' }, { id: 'm', label: 'Measures' }],
    nodes: [
      { id: 'g1', column: 'g', type: 'source', color: 'violet', count: 3, label: 'FY27 framework' },
      { id: 'g2', column: 'g', type: 'source', color: 'green', count: 3, label: 'Peer average' },
      { id: 'o1', column: 'o', label: 'Reliability', from: '$420M', to: '$455M' },
      { id: 'o2', column: 'o', label: 'Safety', from: '$310M', to: '$298M' },
      { id: 'o3', column: 'o', label: 'Environment', from: '$180M', to: '$192M' },
      { id: 'm1', column: 'm', type: 'measure', label: 'Outage minutes', from: '$260M', to: '$281M' },
      { id: 'm2', column: 'm', type: 'measure', label: 'Asset risk', from: '$160M', to: '$174M' },
      { id: 'm3', column: 'm', type: 'measure', label: 'Public safety', from: '$310M', to: '$298M' },
      { id: 'm4', column: 'm', type: 'measure', label: 'Emissions avoided', from: '$180M', to: '$192M' },
    ],
    links: [['g1', 'o1', 2], ['g1', 'o2', 1], ['g2', 'o2', 1], ['g2', 'o3', 2], ['o1', 'm1', 1], ['o1', 'm2', 1], ['o2', 'm3', 2], ['o3', 'm4', 2]]
      .map(([source, target, value]) => ({ source, target, value })),
  };
  return {
    name: 'Compare view',
    rowsWide: true,
    try: {
      render: () => h('div', { style: { inlineSize: '100%' } }, h(I.CompareView, { groups: GROUPS, defaultValue: 'peer', stats: STATS, sankey: SANKEY, height: 360 })),
      code: '<IFS.CompareView groups={baselines} defaultValue="peer" stats={stats} sankey={sankey} height={360} />',
      wide: true,
    },
    rows: {
      variants: [
        { name: 'No baseline', text: 'Before a baseline is picked: each stat shows only this record, and the Sankey has one source.', render: () => h('div', { style: { inlineSize: '100%' } }, h(I.CompareView, { groups: GROUPS, stats: STATS, sankey: { ...SANKEY, nodes: SANKEY.nodes.filter(n => n.id !== 'g2'), links: SANKEY.links.map(l => (l.source === 'g2' ? { ...l, source: 'g1' } : l)) }, height: 300 })) },
      ],
    },
  };
})();
