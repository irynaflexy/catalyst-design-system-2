/* CanvasConnector page spec (Dec 11): the hairline curve between two nodes on the canvas. Drawn inside its parent, CanvasBackground. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const box = (blk, node) => h('div', { style: { position: 'relative', inlineSize: '100%', blockSize: blk, borderRadius: 'var(--radius-card)', overflow: 'hidden' } }, node);
  const at = (x, y, node) => h('div', { style: { left: x, top: y } }, node);
  const line = hl => box('8rem', h(I.CanvasBackground, { 'aria-label': 'Canvas' }, h(I.CanvasConnector, { from: { x: 24, y: 24 }, to: { x: 210, y: 100 }, highlighted: hl })));
  return {
    name: 'CanvasConnector',
    try: {
      wide: true,
      render: () => box('16rem', h(I.CanvasBackground, { 'aria-label': 'Value framework canvas' },
        h(I.CanvasConnector, { from: { x: 260, y: 79 }, to: { x: 360, y: 159 }, highlighted: true }),
        h(I.CanvasConnector, { from: { x: 260, y: 79 }, to: { x: 360, y: 39 } }),
        at(60, 40, h(I.NodeCard, { type: 'value-framework', badge: 'Framework', title: 'Value framework 2027', caption: 'Draft' })),
        at(360, 0, h(I.NodeCard, { type: 'strategic-objective', badge: 'Objective', title: 'Affordability', caption: '2 value models' })),
        at(360, 120, h(I.NodeCard, { type: 'strategic-objective', badge: 'Objective', title: 'Grid reliability', caption: '4 value models', selected: true })))),
      code: '<IFS.CanvasConnector from={{ x: 260, y: 79 }} to={{ x: 360, y: 159 }} highlighted />',
    },
    rows: {
      variants: [
        { name: 'Default', text: 'A soft hairline between two linked nodes.', render: () => line(false) },
        { name: 'Highlighted', code: 'highlighted', text: 'A link of the selected node, in the strong border colour.', render: () => line(true) },
      ],
    },
  };
})();
