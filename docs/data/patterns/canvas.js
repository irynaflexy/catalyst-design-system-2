/* Canvas pattern showcase (Dec 17, owner): every part of the canvas pattern on its own, with no app around it. Generic content
   (an investment-planning app: categories, cost drivers, projects), part names for controls and columns. The node types keep their
   kit type names in code; their badges are generic. Every visual is the real kit (IFS.*); drawn by assets/component-page.js. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  const full = node => h('div', { style: { inlineSize: '100%' } }, node);
  const line = (...kids) => h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: 'var(--space-400)', inlineSize: '100%' } }, ...kids);
  const box = (blk, node) => h('div', { style: { position: 'relative', inlineSize: '100%', blockSize: blk, borderRadius: 'var(--radius-card)', overflow: 'hidden' } }, node);
  const at = (x, y, node) => h('div', { style: { left: x, top: y } }, node);
  const node = p => h(I.NodeCard, Object.assign({ type: 'strategic-objective', badge: 'Type 1', title: 'Node 1', caption: 'Caption' }, p));

  // Column strip with the fold toggle on each column that holds more than one node
  function Strip() {
    const [open, setOpen] = React.useState({ c2: true, c3: false });
    const tog = k => ({ expanded: open[k], onExpandedChange: v => setOpen(o => Object.assign({}, o, { [k]: v })) });
    return full(h(I.CanvasColumns, null,
      h(I.CanvasColumn, null, 'Column 1'),
      h(I.CanvasColumn, tog('c2'), 'Column 2'),
      h(I.CanvasColumn, tog('c3'), 'Column 3'),
      h(I.CanvasColumn, { action: { icon: 'system-plus', label: 'Add item', onClick: noop } }, 'Column 4')));
  }

  // A small map: three columns of nodes joined by connectors, with the canvas controls on top
  const tools = h('div', { style: { position: 'absolute', insetInlineStart: 'var(--space-400)', insetBlockEnd: 'var(--space-400)', display: 'flex', alignItems: 'flex-end', gap: 'var(--space-200)' } },
    h(I.ValueMapButton, { type: 'shape', onFit: noop, onExpand: noop, onCollapse: noop }),
    h(I.ToolGroup, { label: 'Zoom', items: [{ value: 'in', icon: 'system-plus', label: 'Zoom in' }, { value: 'out', icon: 'system-minus', label: 'Zoom out' }] }));
  const map = () => box('22rem', h(I.CanvasBackground, { fixed: true /* the example stays still, as the Sankey, so nothing pans out of view */, 'aria-label': 'Canvas', summary: '4 nodes in 3 columns: Cost savings links to Operating cost and Energy use; Operating cost links to Fleet renewal.', overlay: tools },
    h(I.CanvasConnector, { from: { x: 240, y: 99 }, to: { x: 300, y: 59 } }),
    h(I.CanvasConnector, { from: { x: 240, y: 99 }, to: { x: 300, y: 159 }, highlighted: true }),
    h(I.CanvasConnector, { from: { x: 500, y: 159 }, to: { x: 560, y: 159 }, highlighted: true }),
    at(40, 60, node({ type: 'value-framework', badge: 'Goal', title: 'Cost savings', caption: '2 drivers' })),
    at(300, 20, node({ badge: 'Driver', title: 'Energy use', caption: '2 projects', outOfFocus: true })),
    at(300, 120, node({ badge: 'Driver', title: 'Operating cost', caption: '4 projects', selected: true })),
    at(560, 120, node({ type: 'value-model', badge: 'Project', title: 'Fleet renewal', caption: '$4.2M' }))));

  // Sankey: how a budget splits through categories to outcomes
  const S_COLS = [
    { id: 'a', label: 'Column 1' }, { id: 'b', label: 'Column 2' },
    { id: 'c', label: 'Column 3', header: { abbr: 'CAT.', fromLabel: 'Q1 2027', toLabel: 'Q4 2028', from: '3', to: '3' } },
    { id: 'd', label: 'Column 4', header: { abbr: 'OUT.', fromLabel: 'Q1 2027', toLabel: 'Q4 2028', from: '4', to: '4' } },
  ];
  const S_NODES = [
    { id: 'g1', column: 'a', type: 'source', color: 'violet', count: 3, countLabel: 'Areas', label: 'Budget 2027' },
    { id: 'o1', column: 'c', label: 'Operations', from: '$420M', to: '$455M' },
    { id: 'o2', column: 'c', label: 'Technology', from: '$310M', to: '$298M' },
    { id: 'o3', column: 'c', label: 'Facilities', from: '$180M', to: '$192M' },
    { id: 'm1', column: 'd', type: 'measure', label: 'Downtime hours', from: '120', to: '96' },
    { id: 'm2', column: 'd', type: 'measure', label: 'On-time delivery', from: '72', to: '78' },
    { id: 'm3', column: 'd', type: 'measure', label: 'Unit cost', from: '$41', to: '$39' },
    { id: 'm4', column: 'd', type: 'measure', label: 'Safety incidents', from: '14', to: '9' },
  ];
  const S_LINKS = [['g1', 'o1', 3], ['g1', 'o2', 2], ['g1', 'o3', 2], ['o1', 'm1', 2], ['o1', 'm2', 1], ['o2', 'm3', 2], ['o3', 'm4', 2]].map(([source, target, value]) => ({ source, target, value }));

  // Timeline: the phases of one project
  const groups = ['2027', '2028', '2029'].map(y => ({ label: y, slots: ['Q1', 'Q2', 'Q3', 'Q4'] }));
  const phases = [
    { id: 1, title: 'Design', subtitle: 'Internal', color: 1, start: 0, end: 1.8, defaultExpanded: true, tasks: [
      { title: 'Requirements', label: 'Q1 2027', start: 0, end: 0.8 }, { title: 'Vendor selection', label: 'Q1 2027', start: 0.6, end: 1.8 }] },
    { id: 2, title: 'Procurement', subtitle: 'Vendor', color: 3, start: 2, end: 4.5 },
    { id: 3, title: 'Delivery', badge: '6 weeks behind', color: 7, start: 4.5, end: 9.5 },
    { id: 4, title: 'Handover', subtitle: 'Internal', color: 9, start: 9.5, end: 11.5 },
  ];

  return {
    name: 'Canvas',
    rowsWide: true,
    rows: {
      types: [
        { name: 'Column strip', code: '<IFS.CanvasColumns>\n  <IFS.CanvasColumn expanded={open} onExpandedChange={…}>Column 2</IFS.CanvasColumn>\n</IFS.CanvasColumns>',
          text: 'One heading per column with the zoom ruler; a column that folds has one Expand / Collapse toggle on its heading.',
          render: () => h(Strip) },
        { name: 'Canvas with nodes', code: '<IFS.CanvasBackground summary="…" overlay={<controls />}>\n  <IFS.NodeCard … />  <IFS.CanvasConnector from={…} to={…} highlighted />\n</IFS.CanvasBackground>',
          text: 'Nodes in columns on the dotted ground, joined by connectors; the selected node’s path is highlighted and the rest dims. On a screen the canvas pans and zooms; this example stays still and fits, so every node stays in view.',
          render: () => map() },
        { name: 'Node types', code: 'type="enterprise-goal" · "value-framework" · "strategic-objective" · "value-model" · "measure" · "subnode" · "document"',
          text: 'One type per column: five coloured types for the levels, a neutral subnode and a linked document.',
          render: () => line(
            node({ type: 'enterprise-goal', badge: 'Type 1', title: 'Node 1' }),
            node({ type: 'value-framework', badge: 'Type 2', title: 'Node 2' }),
            node({ type: 'strategic-objective', badge: 'Type 3', title: 'Node 3' }),
            node({ type: 'value-model', badge: 'Type 4', title: 'Node 4', counter: 7 }),
            node({ type: 'measure', badge: 'Type 5', title: 'Node 5' }),
            node({ type: 'subnode', badge: undefined, title: 'Subnode 1' }),
            node({ type: 'document', badge: undefined, title: 'Cost estimate.pdf' })) },
        { name: 'Node states', code: 'state="hover" · selected · cooper · outOfFocus · checkbox · editing',
          text: 'Hover shows the drag handle; selected lights its links; Cooper marks a suggestion; dimmed while another path is in focus; checkboxes to pick several; renaming in place.',
          render: () => line(
            node({ state: 'hover', title: 'Hover' }), node({ state: 'select', title: 'Selected' }), node({ state: 'cooper', title: 'Cooper' }),
            node({ state: 'out-of-focus', title: 'Out of focus' }), node({ type: 'subnode', badge: undefined, title: 'Subnode 1', state: 'checkbox' }),
            node({ type: 'subnode', badge: undefined, title: 'Subnode 2', state: 'edit' })) },
        { name: 'Node menu', code: '<IFS.NodeCard hoverActions="expand" />  ·  <IFS.NodeHoverActions type="isolate-path" />',
          text: 'On hover or focus, a small menu under the node: Expand or Collapse what sits under it, Isolate its path.',
          render: () => line(h(I.NodeHoverActions, { type: 'expand', onAction: noop }), h(I.NodeHoverActions, { type: 'collapse', onAction: noop }), h(I.NodeHoverActions, { type: 'isolate-path', onAction: noop }), h(I.NodeHoverActions, { type: 'submodel', onAction: noop })) },
        { name: 'Adding nodes', code: '<IFS.SidebarNodeCard title="…" description="…" onAdd={…} />  ·  <IFS.AddNodeButton onAdd={name => …} />',
          text: 'Cards in the Add nodes panel that drag (or Enter) onto their column, and the button under a column that adds a node by name.',
          render: () => line(
            h('div', { style: { inlineSize: '18rem' } }, h(I.SidebarNodeCard, { title: 'Cost estimate', description: 'Scores projects by their total cost.', onAdd: noop })),
            h('div', { style: { inlineSize: '18rem' } }, h(I.SidebarNodeCard, { cooper: true, title: 'Schedule risk', description: 'Suggested by Cooper for this portfolio.', onAdd: noop })),
            h('div', { style: { inlineSize: '18rem' } }, h(I.SidebarNodeCard, { state: 'hover', title: 'Asset condition', description: 'Hovered: the drag handle shows before the title.', onAdd: noop })), // owner Dec 18: the handle seen without hovering
            h(I.AddNodeButton, { onAdd: noop }), h(I.AddNodeButton, { state: 'typing', defaultValue: 'Operating cost' })) },
        { name: 'Canvas controls', code: '<IFS.ValueMapButton type="shape" onFit={…} onExpand={…} onCollapse={…} />  ·  <IFS.ToolGroup label="Zoom" items={[…]} />',
          text: 'Fixed tools over the canvas that do not pan or zoom with it: Collapse all, Expand all and Fit, then zoom in and out.',
          render: () => line(h(I.ValueMapButton, { type: 'shape', onFit: noop, onExpand: noop, onCollapse: noop }), h(I.ValueMapButton, { type: 'input', onFit: noop }),
            h(I.ToolGroup, { label: 'Zoom', items: [{ value: 'in', icon: 'system-plus', label: 'Zoom in' }, { value: 'out', icon: 'system-minus', label: 'Zoom out' }] })) },
        { name: 'Loading', code: '<IFS.NodeCard type="skeleton" />',
          text: 'One skeleton node per column, in the node’s place; the strip and the tools are already there.',
          render: () => line(h(I.NodeCard, { type: 'skeleton' }), h(I.NodeCard, { type: 'skeleton' }), h(I.NodeCard, { type: 'skeleton' })) },
        { name: 'Flow', code: '<IFS.Sankey columns={columns} nodes={nodes} links={links} height={360} onNodeClick={…} />',
          text: 'How a total splits through the same columns; the width of each band is its value.',
          render: () => full(h(I.Sankey, { columns: S_COLS, nodes: S_NODES, links: S_LINKS, height: 360, onNodeClick: noop })) },
        { name: 'Schedule', code: '<IFS.TimelineChart groups={[{ label: "2027", slots: ["Q1", "Q2", "Q3", "Q4"] }, …]} phases={phases} />',
          text: 'When each phase of a project happens, on a quarterly axis; a phase opens to list its tasks.',
          render: () => full(h(I.TimelineChart, { groups, phases })) },
      ],
    },
  };
})();
