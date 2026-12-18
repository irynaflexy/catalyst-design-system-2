/* Sankey page spec (Dec 11; Dec 17 checklist pass): how a total splits through a chain of stages; band width = value. Real kit only.
   The rows draw a small two-column chart that fits the picture column; the anatomy draws the full chart across the page. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const columns = [
    { id: 'g', label: 'Sources' },
    { id: 'o', label: 'Categories', header: { abbr: 'CAT.', fromLabel: 'Q1 2027', toLabel: 'Q4 2028', from: '3', to: '3' } },
    { id: 'm', label: 'Outcomes', header: { abbr: 'OUT.', fromLabel: 'Q1 2027', toLabel: 'Q4 2028', from: '4', to: '4' } },
  ];
  const nodes = [
    { id: 'g1', column: 'g', type: 'source', color: 'violet', count: 3, label: 'Budget 2027' },
    { id: 'o1', column: 'o', label: 'Operations', from: '$420M', to: '$455M' },
    { id: 'o2', column: 'o', label: 'Technology', from: '$310M', to: '$298M' },
    { id: 'o3', column: 'o', label: 'Facilities', from: '$180M', to: '$192M' },
    { id: 'm1', column: 'm', type: 'measure', label: 'Downtime hours', from: '120', to: '96' },
    { id: 'm2', column: 'm', type: 'measure', label: 'On-time delivery', from: '72', to: '78' },
    { id: 'm3', column: 'm', type: 'measure', label: 'Unit cost', from: '$41', to: '$39' },
    { id: 'm4', column: 'm', type: 'measure', label: 'Safety incidents', from: '14', to: '9' },
  ];
  const links = [['g1', 'o1', 3], ['g1', 'o2', 2], ['g1', 'o3', 2], ['o1', 'm1', 2], ['o1', 'm2', 1], ['o2', 'm3', 2], ['o3', 'm4', 2]]
    .map(([source, target, value]) => ({ source, target, value }));
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '18rem' } }, node);
  // a small chart for the rows: one source and three categories
  const S_COLS = columns.slice(0, 1).concat([{ id: 'o', label: 'Categories' }]);
  const S_NODES = nodes.slice(0, 4);
  const S_LINKS = links.slice(0, 3);
  const small = extra => h('div', { style: { inlineSize: '100%' } }, h(I.Sankey, Object.assign({ columns: S_COLS, nodes: S_NODES, links: S_LINKS, height: 240, showFit: false }, extra)));
  return {
    name: 'Sankey',
    try: {
      wide: true,
      render: () => h('div', { style: { inlineSize: '100%' } }, h(I.Sankey, { columns, nodes, links, height: 360, onNodeClick: () => {} })),
      code: '<IFS.Sankey columns={columns} nodes={nodes} links={links} height={360} onNodeClick={node => …} />',
    },
    rows: {
      variants: [
        { name: 'Full strip', code: 'compact={false}', text: 'Column names in the strip on top, with the zoom ruler under it. The default.', render: () => small({}) },
        { name: 'Compact strip', code: 'compact', text: 'A thin strip, for a chart inside a smaller area.', render: () => small({ compact: true }) },
        { name: 'With Fit', code: 'showFit onFit', text: 'The Fit button in the corner zooms to show the whole chart.', render: () => small({ showFit: true, onFit: () => {} }) },
      ],
      states: [
        { name: 'Rest', text: 'Every band and node at rest.', render: () => small({}) },
        { name: 'Disabled node', code: 'node.disabled', text: 'A node that can’t be opened right now.', render: () => small({ nodes: S_NODES.map(n => n.id === 'o2' ? Object.assign({}, n, { disabled: true }) : n), onNodeClick: () => {} }) },
      ],
    },
    anatomy: {
      // Sources → Categories → Outcomes, two of each, without Fit (Fit is a variant)
      render: () => h('div', { style: { inlineSize: '100%' } }, h(I.Sankey, { columns, height: 260, showFit: false, onNodeClick: () => {},
        nodes: [nodes[0], nodes[1], nodes[2], nodes[4], nodes[6]],
        links: [['g1', 'o1', 3], ['g1', 'o2', 2], ['o1', 'm1', 3], ['o2', 'm3', 2]].map(([source, target, value]) => ({ source, target, value })) })),
      parts: [
        { selector: '.ifs-sankey__column', at: 'text' },
        { selector: '.ifs-sankey__summary', at: 'start' },
        { selector: '.ifs-sankey__source-bar', below: true },
        { selector: '.ifs-sankey__band:nth-child(3)', below: true },
        { selector: '.ifs-sankey__node:nth-child(8) .ifs-sankey-node__card', below: true },
      ],
    },
    dd: [
      { kind: 'do', cap: 'Short node names', why: 'Every value is written on its node; short names leave room for them.', render: () => small({}) },
      { kind: 'dont', cap: 'Long names on the nodes', why: 'They are cut, and the bands lose their labels.', render: () => small({ nodes: S_NODES.map((n, i) => i === 1 ? Object.assign({}, n, { label: 'Operations and maintenance of the regional depots' }) : n) }) },
    ],
    parts: {
      SankeyHeader: { code: '<IFS.SankeyHeader abbr="CAT." fromLabel="Q1 2027" toLabel="Q4 2028" from="3" to="3" />', text: 'The summary box at the top of a column: the count at the start and the end of the period.',
        render: () => h(I.SankeyHeader, { abbr: 'CAT.', fromLabel: 'Q1 2027', toLabel: 'Q4 2028', from: '3', to: '3' }) },
      SankeyNode: { code: '<IFS.SankeyNode label="Operations" from="$420M" to="$455M" change="8.3%" changeDirection="up" />', text: 'One node: its name and value at the start and end; the change shows on hover.',
        render: () => wrap(h(I.SankeyNode, { label: 'Operations', from: '$420M', to: '$455M', change: '8.3%', changeDirection: 'up' })) },
    },
  };
})();
