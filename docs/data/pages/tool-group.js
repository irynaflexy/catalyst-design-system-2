/* ToolGroup page spec (Dec 11; Dec 17 checklist pass): a box of ghost icon buttons for tools, as actions or pick one. Real kit only. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const ZOOM = [{ value: 'in', icon: 'system-plus', label: 'Zoom in' }, { value: 'out', icon: 'system-minus', label: 'Zoom out' }];
  const TOOLS = [{ value: 'pointer', icon: 'map-tool-bar-cursor', label: 'Pointer' }, { value: 'lasso', icon: 'map-tool-bar-lasso', label: 'Lasso select' }, { value: 'area', icon: 'map-tool-bar-select-area', label: 'Select area' }];
  const tg = extra => h(I.ToolGroup, Object.assign({ label: 'Map tools', mode: 'single', defaultValue: 'pointer', items: TOOLS }, extra));
  return {
    name: 'ToolGroup',
    try: {
      render: () => tg({}),
      code: '<IFS.ToolGroup label="Map tools" mode="single" defaultValue="pointer" items={tools} />',
    },
    rows: {
      variants: [
        { name: 'Actions', code: 'mode="actions"', text: 'Plain commands with no on state, such as zoom. The default.', render: () => h(I.ToolGroup, { label: 'Zoom', items: ZOOM }) },
        { name: 'Pick one', code: 'mode="single"', text: 'One tool stays on until another is picked.', render: () => tg({ defaultValue: 'lasso' }) },
        { name: 'Horizontal', code: 'orientation="horizontal"', text: 'Laid out in a row, for a bar along an edge.', render: () => tg({ orientation: 'horizontal' }) },
      ],
      states: [
        { name: 'Rest', text: 'Every tool ready, with its name in a tooltip.', render: () => h(I.ToolGroup, { label: 'Zoom', items: ZOOM }) },
        { name: 'Tool on', code: 'value="lasso"', text: 'In pick-one mode the chosen tool takes the tool-on look (Lasso select).', render: () => tg({ defaultValue: 'lasso' }) },
        { name: 'Disabled tool', code: '{ disabled: true }', text: 'A tool that does not apply right now (Select area).', render: () => tg({ items: TOOLS.map(t => t.value === 'area' ? Object.assign({}, t, { disabled: true }) : t) }) },
      ],
    },
    anatomy: {
      render: () => tg({ defaultValue: 'area' }),
      parts: [
        { selector: '.ifs-tool-group', at: 'start' },
        { selector: '.ifs-tool-group .ifs-icon-button' },
        { selector: '.ifs-tool-group .ifs-icon-button[aria-pressed="true"]', below: true },
      ],
    },
    dd: [
      { kind: 'do', cap: 'A tool group for tools', why: 'Pick one tool; it stays on until another is picked.', render: () => tg({ orientation: 'horizontal' }) },
      { kind: 'dont', cap: 'A segmented control for tools', why: 'A segmented control switches a view, not a tool.', render: () => h(I.SegmentedControl, { size: 's', 'aria-label': 'Map tools', defaultValue: 'Pointer', options: ['Pointer', 'Lasso select', 'Select area'] }) },
      { kind: 'do', cap: 'Actions mode for commands', why: 'Zoom in runs once; nothing stays on.', render: () => h(I.ToolGroup, { label: 'Zoom', items: ZOOM }) },
      { kind: 'dont', cap: 'Pick-one mode for commands', why: 'Zoom in would look on after it has run.', render: () => h(I.ToolGroup, { label: 'Zoom', mode: 'single', defaultValue: 'in', items: ZOOM }) },
    ],
  };
})();
