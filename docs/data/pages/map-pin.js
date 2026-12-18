/* MapPin page spec (Dec 11): the teardrop marker for one asset on an exact spot on the map. Real kit only. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const row = (...kids) => h('div', { style: { display: 'flex', alignItems: 'flex-end', gap: 'var(--space-400)' } }, ...kids);
  return {
    name: 'MapPin',
    try: {
      render: () => h(I.MapPin, { status: 'warning', icon: 'asset-structure', label: 'Warehouse expansion, medium risk', onSelectedChange: () => {} }),
      code: '<IFS.MapPin status="warning" icon="asset-structure" label="Warehouse expansion, medium risk" />',
    },
    rows: {
      variants: [
        { name: 'Neutral', code: 'status="neutral"', text: 'A point with nothing to flag. The default.', render: () => h(I.MapPin, { label: 'Project site' }) },
        { name: 'Danger', code: 'status="danger"', text: 'High risk.', render: () => h(I.MapPin, { status: 'danger', label: 'High risk project' }) },
        { name: 'Warning', code: 'status="warning"', text: 'Medium risk.', render: () => h(I.MapPin, { status: 'warning', label: 'Medium risk project' }) },
        { name: 'Success', code: 'status="success"', text: 'In good condition.', render: () => h(I.MapPin, { status: 'success', label: 'On-track project' }) },
        { name: 'Info', code: 'status="info"', text: 'Has news to read, such as a recent update.', render: () => h(I.MapPin, { status: 'info', label: 'Project with an update' }) },
        { name: 'With type icon', code: 'icon="asset-structure"', text: 'A type icon instead of the white dot.', render: () => row(h(I.MapPin, { icon: 'asset-structure', label: 'Structure' }), h(I.MapPin, { status: 'danger', icon: 'asset-structure', label: 'Structure, high risk' })) },
      ],
      states: [
        { name: 'Rest', text: 'Ready to select.', render: () => h(I.MapPin, { status: 'warning', icon: 'asset-structure', label: 'Warehouse expansion' }) },
        { name: 'Selected', code: 'selected', text: 'The point you clicked.', render: () => h(I.MapPin, { status: 'warning', icon: 'asset-structure', state: 'selected', label: 'Warehouse expansion' }) },
        { name: 'Opened', code: 'opened', text: 'Its details are open in a panel.', render: () => h(I.MapPin, { status: 'warning', icon: 'asset-structure', state: 'opened', label: 'Warehouse expansion' }) },
        { name: 'Dimmed', code: 'dimmed', text: 'Faded while another pin is in focus.', render: () => h(I.MapPin, { status: 'warning', icon: 'asset-structure', state: 'out-of-hover', label: 'Warehouse expansion' }) },
      ],
    },
  };
})();
