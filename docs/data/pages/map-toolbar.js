/* MapToolbar page spec (Dec 11): the floating stack of map tools: zoom, selection tools, layers and settings. Real kit only. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  return {
    name: 'MapToolbar',
    rowsWide: true, // drawn at real size, full-width rows
    try: {
      render: () => h(I.MapToolbar, { onAction: () => {}, onToolChange: () => {} }),
      code: '<IFS.MapToolbar onAction={id => …} onToolChange={tool => …} />',
    },
    rows: {
      variants: [
        { name: 'Default', text: 'Zoom in and out, lasso and select area, layers and map settings.', render: () => h(I.MapToolbar, {}) },
        { name: 'Tool picked', code: 'tool="area"', text: 'A selection tool stays on until another is picked.', render: () => h(I.MapToolbar, { defaultTool: 'area' }) },
        { name: 'Panel open', code: 'openPanel="layers"', text: 'The tool whose panel is open takes the open look.', render: () => h(I.MapToolbar, { openPanel: 'layers' }) },
      ],
      states: [
        { name: 'At the zoom limit', code: 'zoomInDisabled', text: 'Zoom in is off; its tooltip says why.', render: () => h(I.MapToolbar, { zoomInDisabled: true }) },
      ],
    },
    parts: {
      MapToolCluster: { code: '<IFS.MapToolCluster label="Zoom">…</IFS.MapToolCluster>', text: 'One rounded box of related tools; gaps separate clusters.',
        render: () => h(I.MapToolbar, null, h(I.MapToolCluster, { label: 'Zoom' }, h(I.MapToolButton, { icon: 'system-plus', label: 'Zoom in' }), h(I.MapToolButton, { icon: 'system-minus', label: 'Zoom out' }))) },
      MapToolButton: { code: '<IFS.MapToolButton icon="system-layers" label="Layers" />', text: 'One tool: an icon with its name in a tooltip.',
        render: () => h(I.MapToolbar, null, h(I.MapToolCluster, { label: 'Layers' }, h(I.MapToolButton, { icon: 'map-tool-bar-select-area', label: 'Select area', active: true }))) },
      MapToolDivider: { code: '<IFS.MapToolDivider />', text: 'A hairline between two families of tools in one cluster.',
        render: () => h(I.MapToolbar, null, h(I.MapToolCluster, { label: 'Selection' }, h(I.MapToolButton, { icon: 'map-tool-bar-lasso', label: 'Lasso select' }), h(I.MapToolDivider), h(I.MapToolButton, { icon: 'map-tool-bar-select-area', label: 'Select area' }))) },
    },
  };
})();
