/* ValueMapButton page spec (Dec 11): fit, expand all and collapse all on the Value Framework canvas. Real kit only. */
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
        { name: 'Shape', code: 'type="shape"', text: 'Collapse all, expand all and fit, for the framework map. The default.', render: () => h(I.ValueMapButton, { type: 'shape' }) },
        { name: 'Fit only', code: 'type="input"', text: 'Only fit, for a chart such as the Sankey.', render: () => h(I.ValueMapButton, { type: 'input' }) },
      ],
    },
  };
})();
