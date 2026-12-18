/* ValueMapButton page spec (Dec 11; Dec 17 checklist pass): fit, expand all and collapse all on the Value Framework canvas.
   Real kit only. Commands, not modes: one state (no on state). Pinned anatomy, do and don't. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  return {
    name: 'ValueMapButton',
    try: {
      render: () => h(I.ValueMapButton, { type: 'shape', onFit: () => {}, onExpand: () => {}, onCollapse: () => {} }),
      code: '<IFS.ValueMapButton type="shape" onFit={…} onExpand={…} onCollapse={…} />',
    },
    rows: {
      variants: [
        { name: 'Shape', code: 'type="shape"', text: 'Collapse all, expand all and fit, for a map of nodes. The default.', render: () => h(I.ValueMapButton, { type: 'shape' }) },
        { name: 'Fit only', code: 'type="input"', text: 'Only fit, for a chart such as the Sankey.', render: () => h(I.ValueMapButton, { type: 'input' }) },
      ],
    },
    anatomy: {
      render: () => h(I.ValueMapButton, { type: 'shape' }),
      parts: [
        { selector: '.ifs-map-cluster', at: 'start' },
        { selector: '.ifs-map-cluster .ifs-icon-button' },
        { selector: '.ifs-map-cluster__fit', below: true },
      ],
    },
    dd: [
      { kind: 'do', cap: 'Fit only on a chart', why: 'A chart like the Sankey has nothing to expand or collapse.', render: () => h(I.ValueMapButton, { type: 'input' }) },
      { kind: 'dont', cap: 'Expand and collapse with no tree', why: 'Buttons that do nothing confuse people.', render: () => h(I.ValueMapButton, { type: 'shape' }) },
    ],
  };
})();
