/* ToolGroup page spec (Dec 11): a box of ghost icon buttons for tools, as actions or pick one. Real kit only. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const ZOOM = [{ value: 'in', icon: 'system-plus', label: 'Zoom in' }, { value: 'out', icon: 'system-minus', label: 'Zoom out' }];
  const TOOLS = [{ value: 'pointer', icon: 'map-tool-bar-cursor', label: 'Pointer' }, { value: 'lasso', icon: 'map-tool-bar-lasso', label: 'Lasso select' }, { value: 'area', icon: 'map-tool-bar-select-area', label: 'Select area' }];
  return {
    name: 'ToolGroup',
    try: {
      render: () => h(I.ToolGroup, { label: 'Map tools', mode: 'single', defaultValue: 'pointer', items: TOOLS }),
      code: '<IFS.ToolGroup label="Map tools" mode="single" defaultValue="pointer" items={tools} />',
    },
    rows: {
      variants: [
        { name: 'Actions', code: 'mode="actions"', text: 'Plain commands with no on state, such as zoom. The default.', render: () => h(I.ToolGroup, { label: 'Zoom', items: ZOOM }) },
        { name: 'Pick one', code: 'mode="single"', text: 'One tool stays on until another is picked.', render: () => h(I.ToolGroup, { label: 'Map tools', mode: 'single', defaultValue: 'lasso', items: TOOLS }) },
        { name: 'Horizontal', code: 'orientation="horizontal"', text: 'Laid out in a row, for a bar along an edge.', render: () => h(I.ToolGroup, { label: 'Map tools', mode: 'single', orientation: 'horizontal', defaultValue: 'pointer', items: TOOLS }) },
      ],
    },
  };
})();
