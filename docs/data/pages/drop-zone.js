/* DropZone page spec (Dec 11): the dashed area where a dragged widget will land in dashboard edit mode. Real kit only. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const zone = (p, kids) => h(I.DropZone, Object.assign({ style: { inlineSize: '100%', blockSize: '8rem' } }, p), kids);
  return {
    name: 'DropZone',
    try: {
      render: () => h('div', { style: { inlineSize: '100%', maxInlineSize: '24rem' } }, zone({ text: true, onDrop: () => {} })),
      code: '<IFS.DropZone text onDrop={data => …} />',
    },
    rows: {
      variants: [
        { name: 'Empty', text: 'Only the dashed edge. The default.', render: () => zone({}) },
        { name: 'With text', code: 'text', text: 'Says “Drop here to place”.', render: () => zone({ text: true }) },
        { name: 'Custom label', code: 'children', text: 'Your own words for what lands here.', render: () => zone({}, 'Drop a chart here') },
      ],
      states: [
        { name: 'Rest', text: 'Waiting for something to be dragged over it.', render: () => zone({ text: true }) },
        { name: 'Drag over', code: 'active', text: 'Highlighted while a widget is over it.', render: () => zone({ text: true, active: true }) },
      ],
    },
  };
})();
