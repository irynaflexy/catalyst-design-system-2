/* FloatingBar page spec (Dec 11). The bar at the top of the map for the current selection. Shown in place (inline). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  const fit = { inlineSize: '100%' };
  return {
    name: 'FloatingBar',
    try: {
      render: () => h(I.FloatingBar, { inline: true, category: 'Selected', item: '24 assets', secondaryAction: { label: 'View details' }, primaryAction: { label: 'Study area' }, onClose: noop }),
      code: '<IFS.FloatingBar category="Selected" item="24 assets" secondaryAction={{ label: "View details" }} primaryAction={{ label: "Study area" }} onClose={…} />',
    },
    rows: {
      variants: [
        { name: 'One item', code: 'category item', text: 'The type and name of the one thing picked.', render: () => h(I.FloatingBar, { inline: true, style: fit, category: 'Folder', item: 'North yard', secondaryAction: { label: 'View details' }, onClose: noop }) },
        { name: 'With badge', code: 'badge={…}', text: 'A badge next to the item, such as its open issues.', render: () => h(I.FloatingBar, { inline: true, style: fit, category: 'Asset', item: 'Pump 4', badge: h(I.Indicator, { type: 'red', size: 'xs' }, '3 issues'), primaryAction: { label: 'Open' }, onClose: noop }) },
        { name: 'Without close', code: 'no onClose', text: 'No ✕, when the screen clears the selection itself.', render: () => h(I.FloatingBar, { inline: true, style: fit, category: 'Selected', item: '24 assets', primaryAction: { label: 'Study area' } }) },
      ],
    },
  };
})();
