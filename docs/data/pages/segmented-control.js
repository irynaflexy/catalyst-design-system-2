/* SegmentedControl page spec (Dec 11): one real example in Try it; variants, sizes and states as named rows, as on Button.
   narrowSelect={false} on the counted rows: the rows are narrower than 600, where the kit would swap in a Select. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const VIEWS = ['Overview', 'Spend', 'Risk'];
  const sc = p => h(I.SegmentedControl, Object.assign({ 'aria-label': 'Investment view', defaultValue: 'Overview', options: VIEWS }, p));
  const st = s => sc({ options: VIEWS.map(v => ({ value: v, label: v, state: v === 'Spend' ? s : undefined })) });
  return {
    name: 'SegmentedControl',
    try: {
      render: () => sc({}),
      code: '<IFS.SegmentedControl aria-label="Investment view" defaultValue="Overview" options={["Overview", "Spend", "Risk"]} />',
    },
    rows: {
      variants: [
        { name: 'Text', code: 'options={["Overview", …]}', text: 'Two to five short views of the same thing. The default.', render: () => sc({}) },
        { name: 'With icons', code: "options={[{ iconLeft: 'system-table', … }]}", text: 'An icon before each label.', render: () => sc({ 'aria-label': 'Layout', defaultValue: 'table', options: [{ value: 'table', label: 'Table', iconLeft: 'system-table' }, { value: 'map', label: 'Map', iconLeft: 'map-pin' }] }) },
        { name: 'With counters', code: '{ counter: 3 }', text: 'A count after each label, such as items waiting.', render: () => sc({ 'aria-label': 'Approvals', defaultValue: 'mine', narrowSelect: false, options: [{ value: 'mine', label: 'Mine', counter: 3 }, { value: 'team', label: 'Team', counter: 12 }] }) },
        { name: 'Icon only', code: 'iconOnly', text: 'Square segments with icons; each name shows in a tooltip.', render: () => sc({ iconOnly: true, 'aria-label': 'Layout', defaultValue: 'table', options: [{ value: 'table', label: 'Table', icon: 'system-table' }, { value: 'map', label: 'Map', icon: 'map-pin' }, { value: 'chart', label: 'Chart', icon: 'system-radar-graph' }] }) },
        { name: 'Full width', code: 'fullWidth', text: 'Stretches to its container; the segments share the width.', render: () => h('div', { style: { inlineSize: '100%', maxInlineSize: '22rem' } }, sc({ fullWidth: true, 'aria-label': 'Panel view', defaultValue: 'Versions', options: ['Versions', 'Approvals'] })) },
      ],
      sizes: [
        { name: 'M', code: 'size="m"', text: 'The default.', render: () => sc({ size: 'm' }) },
        { name: 'S', code: 'size="s"', text: 'Only in tight, fixed-height bars such as page and entity headers.', render: () => sc({ size: 's' }) },
      ],
      states: [
        { name: 'Rest', text: 'The picked segment is raised.', render: () => st(undefined) },
        { name: 'Hover', code: "{ state: 'hover' }", text: 'A segment under the pointer (Spend).', render: () => st('hover') },
        { name: 'Pressed', code: "{ state: 'pressed' }", text: 'While a segment is held (Spend).', render: () => st('pressed') },
        { name: 'Focus', code: "{ state: 'focus' }", text: 'Keyboard focus shows the ring; arrows move the pick (Spend).', render: () => st('focus') },
        { name: 'Disabled', code: '{ disabled: true }', text: 'A segment that cannot be picked right now (Risk).', render: () => sc({ options: VIEWS.map(v => ({ value: v, label: v, disabled: v === 'Risk' })) }) },
      ],
    },
  };
})();
