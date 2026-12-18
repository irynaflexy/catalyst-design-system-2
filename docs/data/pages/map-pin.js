/* MapPin page spec (Dec 11; Dec 17 checklist pass: pinned anatomy, do and don't): the teardrop marker for one asset on an exact spot on the map. Real kit only. */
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
        { name: 'Neutral', code: 'status="neutral"', text: 'No risk, or nothing to flag. The default.', render: () => h(I.MapPin, { label: 'Project site' }) },
        { name: 'Danger', code: 'status="danger"', text: 'High risk.', render: () => h(I.MapPin, { status: 'danger', label: 'High risk project' }) },
        { name: 'Warning', code: 'status="warning"', text: 'Medium risk.', render: () => h(I.MapPin, { status: 'warning', label: 'Medium risk project' }) },
        { name: 'With type icon', code: 'icon="asset-structure"', text: 'A type icon instead of the white dot.', render: () => row(h(I.MapPin, { icon: 'asset-structure', label: 'Structure' }), h(I.MapPin, { status: 'danger', icon: 'asset-structure', label: 'Structure, high risk' })) },
      ],
      states: [
        { name: 'Rest', text: 'Ready to select.', render: () => h(I.MapPin, { status: 'warning', icon: 'asset-structure', label: 'Warehouse expansion' }) },
        { name: 'Selected', code: 'selected', text: 'The point you clicked.', render: () => h(I.MapPin, { status: 'warning', icon: 'asset-structure', state: 'selected', label: 'Warehouse expansion' }) },
        { name: 'Opened', code: 'opened', text: 'Its details are open in a panel.', render: () => h(I.MapPin, { status: 'warning', icon: 'asset-structure', state: 'opened', label: 'Warehouse expansion' }) },
        { name: 'Dimmed', code: 'dimmed', text: 'Faded while another pin is in focus.', render: () => h(I.MapPin, { status: 'warning', icon: 'asset-structure', state: 'out-of-hover', label: 'Warehouse expansion' }) },
      ],
    },
    anatomy: {
      render: () => h(I.MapPin, { status: 'warning', icon: 'asset-structure', label: 'Warehouse expansion, medium risk' }),
      parts: [
        { selector: '.ifs-map-pin__circle' },
        { selector: '.ifs-map-pin__shape', below: true },
      ],
    },
    dd: [
      { kind: 'do', cap: 'One pin for one asset', why: 'The tip marks its exact spot.', render: () => row(h(I.MapPin, { status: 'warning', icon: 'asset-structure', label: 'Project 1, medium risk' })) },
      { kind: 'dont', cap: 'A crowd of teardrops', why: 'They hide each other; many points or a cluster use the dot pin.', render: () => h('div', { style: { display: 'flex', alignItems: 'flex-end' } }, [0, 1, 2, 3, 4, 5].map(i => h('div', { key: i, style: { marginInlineStart: i ? 'calc(-1 * var(--space-300))' : 0, marginBlockEnd: i % 2 ? 'var(--space-200)' : 0 } }, h(I.MapPin, { status: i % 2 ? 'warning' : 'neutral', label: 'Project ' + (i + 1) })))) },
    ],
  };
})();
