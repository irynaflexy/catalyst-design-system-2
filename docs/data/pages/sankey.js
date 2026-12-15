/* Sankey page spec (Dec 11): how a total splits through the stages of a value framework; band width = value. Real kit only. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const columns = [
    { id: 'g', label: 'Goals' }, { id: 'vf', label: 'Value framework' },
    { id: 'o', label: 'Strategic objectives', header: { abbr: 'OBJ.', fromLabel: 'Q1 2027', toLabel: 'Q4 2028', from: '3', to: '3' } },
    { id: 'm', label: 'Measures', header: { abbr: 'MEAS.', fromLabel: 'Q1 2027', toLabel: 'Q4 2028', from: '4', to: '4' } },
  ];
  const nodes = [
    { id: 'g1', column: 'g', type: 'source', color: 'violet', count: 3, label: 'Framework 2027' },
    { id: 'o1', column: 'o', label: 'Grid reliability', from: '$420M', to: '$455M' },
    { id: 'o2', column: 'o', label: 'Affordability', from: '$310M', to: '$298M' },
    { id: 'o3', column: 'o', label: 'Safety', from: '$180M', to: '$192M' },
    { id: 'm1', column: 'm', type: 'measure', label: 'Outage minutes', from: '120', to: '96' },
    { id: 'm2', column: 'm', type: 'measure', label: 'Asset health', from: '72', to: '78' },
    { id: 'm3', column: 'm', type: 'measure', label: 'Unit cost', from: '$41', to: '$39' },
    { id: 'm4', column: 'm', type: 'measure', label: 'Safety incidents', from: '14', to: '9' },
  ];
  const links = [['g1', 'o1', 3], ['g1', 'o2', 2], ['g1', 'o3', 2], ['o1', 'm1', 2], ['o1', 'm2', 1], ['o2', 'm3', 2], ['o3', 'm4', 2]]
    .map(([source, target, value]) => ({ source, target, value }));
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '18rem' } }, node);
  return {
    name: 'Sankey',
    try: {
      wide: true,
      render: () => h('div', { style: { inlineSize: '100%' } }, h(I.Sankey, { columns, nodes, links, height: 360, onNodeClick: () => {} })),
      code: '<IFS.Sankey columns={columns} nodes={nodes} links={links} height={360} onNodeClick={node => …} />',
    },
    parts: {
      SankeyHeader: { code: '<IFS.SankeyHeader abbr="OBJ." fromLabel="Q1 2027" toLabel="Q4 2028" from="3" to="3" />', text: 'The summary box at the top of a column: the count at the start and the end of the period.',
        render: () => h(I.SankeyHeader, { abbr: 'OBJ.', fromLabel: 'Q1 2027', toLabel: 'Q4 2028', from: '3', to: '3' }) },
      SankeyNode: { code: '<IFS.SankeyNode label="Grid reliability" from="$420M" to="$455M" change="8.3%" changeDirection="up" />', text: 'One node: its name and value at the start and end; the change shows on hover.',
        render: () => wrap(h(I.SankeyNode, { label: 'Grid reliability', from: '$420M', to: '$455M', change: '8.3%', changeDirection: 'up' })) },
    },
  };
})();
