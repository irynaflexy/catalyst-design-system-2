/* MapToolbar page spec (Dec 11; Dec 17 checklist pass): the floating stack of map tools: zoom, selection tools, layers and settings.
   Real kit only. Named rows (states hold the tool on, panel open and zoom limit), pinned anatomy, do and don't. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const B = (icon, label, extra) => h(I.MapToolButton, Object.assign({ icon, label }, extra));
  const custom = () => h(I.MapToolbar, null,
    h(I.MapToolCluster, { label: 'Zoom' }, B('system-plus', 'Zoom in'), B('system-minus', 'Zoom out')),
    h(I.MapToolCluster, { label: 'Tools' }, B('map-tool-bar-lasso', 'Lasso select'), h(I.MapToolDivider), B('map-layers', 'Layers')));
  return {
    name: 'MapToolbar',
    try: {
      render: () => h(I.MapToolbar, { onAction: () => {}, onToolChange: () => {} }),
      code: '<IFS.MapToolbar onAction={id => …} onToolChange={tool => …} />',
    },
    rows: {
      variants: [
        { name: 'Default set', text: 'With no children: zoom in and out, lasso and select area, layers and map settings.', render: () => h(I.MapToolbar, {}) },
        { name: 'Own clusters', code: '<IFS.MapToolCluster>…', text: 'Clusters of MapToolButton, with MapToolDivider between families of tools.', render: () => custom() },
      ],
      states: [
        { name: 'Rest', text: 'Every tool ready; each shows its name in a tooltip.', render: () => h(I.MapToolbar, {}) },
        { name: 'Tool on', code: 'tool="area"', text: 'A selection tool stays on until another is picked.', render: () => h(I.MapToolbar, { defaultTool: 'area' }) },
        { name: 'Panel open', code: 'openPanel="layers"', text: 'The tool whose panel is open takes the open look.', render: () => h(I.MapToolbar, { openPanel: 'layers' }) },
        { name: 'At the zoom limit', code: 'zoomInDisabled', text: 'Zoom in is off; it stays focusable and its tooltip says why.', render: () => h(I.MapToolbar, { zoomInDisabled: true }) },
      ],
    },
    anatomy: {
      render: () => custom(),
      parts: [
        { selector: '.ifs-map-cluster', at: 'start' },
        { selector: '.ifs-map-tool, .ifs-map-cluster .ifs-icon-button' },
        { selector: '.ifs-map-cluster__divider', below: true },
      ],
    },
    dd: [
      { kind: 'do', cap: 'Related tools in one cluster', why: 'Gaps separate clusters; a hairline separates families inside one.', render: () => custom() },
      { kind: 'dont', cap: 'A cluster for every tool', why: 'The stack grows long and nothing reads as a group.', render: () => h(I.MapToolbar, null, ['Zoom in', 'Zoom out', 'Lasso select', 'Layers'].map((l, i) => h(I.MapToolCluster, { key: l, label: l }, B(['system-plus', 'system-minus', 'map-tool-bar-lasso', 'map-layers'][i], l)))) },
    ],
  };
})();
