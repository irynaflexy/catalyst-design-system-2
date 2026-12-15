/* CanvasBackground page spec (Dec 11): the pannable, zoomable ground plane under a node graph or map. Real kit only. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const box = (blk, node) => h('div', { style: { position: 'relative', inlineSize: '100%', blockSize: blk, borderRadius: 'var(--radius-card)', overflow: 'hidden' } }, node);
  const at = (x, y, node) => h('div', { style: { left: x, top: y } }, node);
  return {
    name: 'CanvasBackground',
    try: {
      wide: true,
      render: () => box('18rem', h(I.CanvasBackground, {
        summary: '2 nodes: Value framework 2027 links to Grid reliability.', 'aria-label': 'Value framework canvas',
        overlay: h('div', { style: { position: 'absolute', insetInlineStart: 'var(--space-400)', insetBlockEnd: 'var(--space-400)' } }, h(I.ValueMapButton, { type: 'shape' })),
      },
        h(I.CanvasConnector, { from: { x: 260, y: 119 }, to: { x: 360, y: 119 } }),
        at(60, 80, h(I.NodeCard, { type: 'value-framework', badge: 'Framework', title: 'Value framework 2027', caption: 'Draft' })),
        at(360, 80, h(I.NodeCard, { type: 'strategic-objective', badge: 'Objective', title: 'Grid reliability', caption: '4 value models' })))),
      code: '<IFS.CanvasBackground summary="2 nodes: …" overlay={<IFS.ValueMapButton type="shape" />}>{nodes and connectors}</IFS.CanvasBackground>',
    },
    rows: {
      variants: [
        { name: 'Ground plane', text: 'Only the canvas: drag to pan, Ctrl or ⌘ and the wheel to zoom.', render: () => box('10rem', h(I.CanvasBackground, { 'aria-label': 'Empty canvas' })) },
        { name: 'With overlay', code: 'overlay={…}', text: 'Fixed tools on top that do not pan or zoom with the content.', render: () => box('10rem', h(I.CanvasBackground, { 'aria-label': 'Canvas with tools',
          overlay: h('div', { style: { position: 'absolute', insetInlineStart: 'var(--space-300)', insetBlockStart: 'var(--space-300)' } }, h(I.ValueMapButton, { type: 'input' })) })) },
      ],
    },
  };
})();
