/* FloatingBar page spec (Dec 11). The bar at the top of the map for the current selection. Shown in place (inline). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  return {
    name: 'FloatingBar',
    try: {
      wide: true, // Dark above Light: side by side leaves no room for the whole bar
      render: () => h(I.FloatingBar, { inline: true, category: 'Selected', item: '24 projects', secondaryAction: { label: 'Secondary button' }, primaryAction: { label: 'Primary button' }, onClose: noop }),
      code: '<IFS.FloatingBar category="Selected" item="24 projects" secondaryAction={{ label: "Secondary button" }} primaryAction={{ label: "Primary button" }} onClose={…} />',
    },
    rows: {
      variants: [
        { name: 'One item', code: 'category item', text: 'The type and name of the one thing picked.', render: () => h(I.FloatingBar, { inline: true, category: 'Folder', item: 'Facilities', secondaryAction: { label: 'Secondary button' }, onClose: noop }) },
        { name: 'With badge', code: 'badge={…}', text: 'A badge next to the item, such as its open issues.', render: () => h(I.FloatingBar, { inline: true, category: 'Project', item: 'Data platform', badge: h(I.Indicator, { type: 'red', size: 'xs' }, '3 issues'), primaryAction: { label: 'Primary button' }, onClose: noop }) },
        { name: 'Without close', code: 'no onClose', text: 'No ✕, when the screen clears the selection itself.', render: () => h(I.FloatingBar, { inline: true, category: 'Selected', item: '24 projects', primaryAction: { label: 'Primary button' } }) },
      ],
    },
  };
})();
