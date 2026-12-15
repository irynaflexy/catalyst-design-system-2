/* MapPin page spec (Dec 11): the teardrop marker for one asset on an exact spot on the map. Real kit only. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const row = (...kids) => h('div', { style: { display: 'flex', alignItems: 'flex-end', gap: 'var(--space-400)' } }, ...kids);
  return {
    name: 'MapPin',
    try: {
      render: () => h(I.MapPin, { status: 'warning', icon: 'asset-structure', label: 'Riverside substation, medium risk', onSelectedChange: () => {} }),
      code: '<IFS.MapPin status="warning" icon="asset-structure" label="Riverside substation, medium risk" />',
    },
    rows: {
      variants: [
        { name: 'Neutral', code: 'status="neutral"', text: 'An asset with nothing to flag. The default.', render: () => h(I.MapPin, { label: 'Asset' }) },
        { name: 'Danger', code: 'status="danger"', text: 'High risk.', render: () => h(I.MapPin, { status: 'danger', label: 'High risk asset' }) },
        { name: 'Warning', code: 'status="warning"', text: 'Medium risk.', render: () => h(I.MapPin, { status: 'warning', label: 'Medium risk asset' }) },
        { name: 'Success', code: 'status="success"', text: 'In good condition.', render: () => h(I.MapPin, { status: 'success', label: 'Healthy asset' }) },
        { name: 'Info', code: 'status="info"', text: 'Has news to read, such as a recent inspection.', render: () => h(I.MapPin, { status: 'info', label: 'Asset with an update' }) },
        { name: 'With asset icon', code: 'icon="asset-structure"', text: 'The asset type’s icon instead of the white dot.', render: () => row(h(I.MapPin, { icon: 'asset-structure', label: 'Structure' }), h(I.MapPin, { status: 'danger', icon: 'asset-structure', label: 'Structure, high risk' })) },
      ],
      states: [
        { name: 'Rest', text: 'Ready to select.', render: () => h(I.MapPin, { status: 'warning', icon: 'asset-structure', label: 'Substation' }) },
        { name: 'Selected', code: 'selected', text: 'The asset you clicked.', render: () => h(I.MapPin, { status: 'warning', icon: 'asset-structure', state: 'selected', label: 'Substation' }) },
        { name: 'Opened', code: 'opened', text: 'Its details are open in a panel.', render: () => h(I.MapPin, { status: 'warning', icon: 'asset-structure', state: 'opened', label: 'Substation' }) },
        { name: 'Dimmed', code: 'dimmed', text: 'Faded while another pin is in focus.', render: () => h(I.MapPin, { status: 'warning', icon: 'asset-structure', state: 'out-of-hover', label: 'Substation' }) },
      ],
    },
  };
})();
