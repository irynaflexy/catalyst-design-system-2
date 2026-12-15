/* Icon page spec (Dec 11): one real example in Try it; variants (icon families) and sizes as named rows, as on Button.
   Icons only show content, so there are no states. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const row = names => h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'var(--space-300)' } }, names.map(n => h(I.Icon, { key: n, name: n, size: 24 })));
  return {
    name: 'Icon',
    try: {
      render: () => h(I.Icon, { name: 'asset-type-substation', size: 24, title: 'Substation' }),
      code: '<IFS.Icon name="asset-type-substation" size={24} title="Substation" />',
    },
    rows: {
      variants: [
        { name: 'System', code: 'name="system-…"', text: 'Everyday actions and objects.', render: () => row(['system-search', 'system-filter', 'system-download', 'system-calendar-date', 'system-settings']) },
        { name: 'Status', code: 'name="status-…"', text: 'Success, warning, error and info; always beside text.', render: () => row(['status-success-filled', 'status-warning-triangle-filled', 'status-error-filled', 'status-info-filled']) },
        { name: 'Arrow', code: 'name="arrow-…"', text: 'Direction, carets and trends.', render: () => row(['arrow-chevron-down', 'arrow-right', 'arrow-trend-up', 'arrow-refresh']) },
        { name: 'Asset type', code: 'name="asset-type-…"', text: 'The kinds of asset on maps and in lists.', render: () => row(['asset-type-substation', 'asset-type-transformer', 'asset-type-pole', 'asset-type-wind-turbine']) },
        { name: 'Map and risk', code: 'name="map-…"', text: 'Map tools, layers and hazards.', render: () => row(['map-layers', 'map-pin', 'map-risk-wildfire', 'map-risk-flood']) },
        { name: 'With a name', code: 'title="Substation"', text: 'An icon that carries meaning alone gets a title for screen readers.', render: () => h(I.Icon, { name: 'asset-type-substation', size: 24, title: 'Substation' }) },
      ],
      sizes: [
        { name: '12', code: 'size={12}', text: 'Inside small parts, such as counters and tags.', render: () => h(I.Icon, { name: 'system-calendar-date', size: 12 }) },
        { name: '16', code: 'size={16}', text: 'The default, beside body text and in controls.', render: () => h(I.Icon, { name: 'system-calendar-date', size: 16 }) },
        { name: '24', code: 'size={24}', text: 'Larger controls, headers and empty states.', render: () => h(I.Icon, { name: 'system-calendar-date', size: 24 }) },
      ],
    },
  };
})();
