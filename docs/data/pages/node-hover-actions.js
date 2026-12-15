/* NodeHoverActions page spec (Dec 11): the small action menu beside a framework node on hover. Real kit only. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  return {
    name: 'NodeHoverActions',
    try: {
      render: () => h(I.NodeHoverActions, { type: 'collapse', onAction: () => {} }),
      code: '<IFS.NodeHoverActions type="collapse" onAction={id => …} />',
    },
    rows: {
      variants: [
        { name: 'Expand', code: 'type="expand"', text: 'On a collapsed node: show what sits under it. The default.', render: () => h(I.NodeHoverActions, { type: 'expand' }) },
        { name: 'Collapse', code: 'type="collapse"', text: 'On an expanded node: hide what sits under it.', render: () => h(I.NodeHoverActions, { type: 'collapse' }) },
        { name: 'Isolate path', code: 'type="isolate-path"', text: 'Show only this node’s path through the framework.', render: () => h(I.NodeHoverActions, { type: 'isolate-path' }) },
        { name: 'Submodel', code: 'type="submodel"', text: 'Isolate the path or open the formula of a submodel.', render: () => h(I.NodeHoverActions, { type: 'submodel' }) },
      ],
    },
  };
})();
