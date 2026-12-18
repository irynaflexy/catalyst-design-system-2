/* SegmentedControl page spec (Dec 11): one real example in Try it; variants, sizes and states as named rows, as on Button.
   narrowSelect={false} on the counted rows: the rows are narrower than 600, where the kit would swap in a Select. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const VIEWS = ['Option 1', 'Option 2', 'Option 3'];
  const sc = p => h(I.SegmentedControl, Object.assign({ 'aria-label': 'Project view', defaultValue: 'Option 1', options: VIEWS }, p));
  const st = s => sc({ options: VIEWS.map(v => ({ value: v, label: v, state: v === 'Option 2' ? s : undefined })) });
  return {
    name: 'SegmentedControl',
    try: {
      render: () => sc({}),
      code: '<IFS.SegmentedControl aria-label="Project view" defaultValue="Option 1" options={["Option 1", "Option 2", "Option 3"]} />',
    },
    rows: {
      variants: [
        { name: 'Text', code: 'options={["Option 1", …]}', text: 'Two to five short views of the same thing. The default.', render: () => sc({}) },
        { name: 'With icons', code: "options={[{ iconLeft: 'system-table', … }]}", text: 'An icon before each label.', render: () => sc({ 'aria-label': 'Layout', defaultValue: 'table', options: [{ value: 'table', label: 'Option 1', iconLeft: 'system-table' }, { value: 'map', label: 'Option 2', iconLeft: 'map-pin' }] }) },
        { name: 'With counters', code: '{ counter: 3 }', text: 'A count after each label, such as items waiting.', render: () => sc({ 'aria-label': 'Approvals', defaultValue: 'mine', narrowSelect: false, options: [{ value: 'mine', label: 'Option 1', counter: 3 }, { value: 'team', label: 'Option 2', counter: 12 }] }) },
        { name: 'Icon only', code: 'iconOnly', text: 'Square segments with icons; each name shows in a tooltip.', render: () => sc({ iconOnly: true, 'aria-label': 'Layout', defaultValue: 'table', options: [{ value: 'table', label: 'Table', icon: 'system-table' }, { value: 'map', label: 'Map', icon: 'map-pin' }, { value: 'chart', label: 'Chart', icon: 'system-radar-graph' }] }) },
        { name: 'Full width', code: 'fullWidth', text: 'Stretches to its container; the segments share the width.', render: () => h('div', { style: { inlineSize: '100%', maxInlineSize: '22rem' } }, sc({ fullWidth: true, 'aria-label': 'Panel view', defaultValue: 'Option 1', options: ['Option 1', 'Option 2'] })) },
      ],
      sizes: [
        { name: 'M', code: 'size="m"', text: 'The default.', render: () => sc({ size: 'm' }) },
        { name: 'S', code: 'size="s"', text: 'Only in tight, fixed-height bars such as page and entity headers.', render: () => sc({ size: 's' }) },
      ],
      states: [
        { name: 'Rest', text: 'The picked segment is raised.', render: () => st(undefined) },
        { name: 'Hover', code: "{ state: 'hover' }", text: 'A segment under the pointer (Option 2).', render: () => st('hover') },
        { name: 'Pressed', code: "{ state: 'pressed' }", text: 'While a segment is held (Option 2).', render: () => st('pressed') },
        { name: 'Focus', code: "{ state: 'focus' }", text: 'Keyboard focus shows the ring; arrows move the pick (Option 2).', render: () => st('focus') },
        { name: 'Disabled', code: '{ disabled: true }', text: 'A segment that cannot be picked right now (Option 3).', render: () => sc({ options: VIEWS.map(v => ({ value: v, label: v, disabled: v === 'Option 3' })) }) },
      ],
    },
    anatomy: {
    // Owner Dec 17 ("Yes, all inputs"): anatomy names the parts; error and warning looks stay in States
      render: () => sc({ narrowSelect: false, options: [{ value: 'Option 1', label: 'Option 1', iconLeft: 'system-table', counter: 3 }, { value: 'Option 2', label: 'Option 2', iconLeft: 'system-table', counter: 12 }, { value: 'Option 3', label: 'Option 3', iconLeft: 'system-table' }] }),
      parts: [
        { selector: '.ifs-segmented', below: true, at: 'start' },
        { selector: '.ifs-segmented__item.is-selected', below: true },
        { selector: '.ifs-segmented__item:nth-child(2) .ifs-icon' },
        { selector: '.ifs-segmented__item:nth-child(2) > span:not([class])' },
        { selector: '.ifs-segmented__item:nth-child(2) .ifs-selection-counter' },
      ],
    },
    dd: [
      { kind: 'do', cap: 'Two to five short options', why: 'Every option stays in view and reads at a glance.', render: () => sc({}) },
      { kind: 'dont', cap: 'More than five options', why: 'Use a Select for a longer list.', render: () => sc({ options: ['Option 1', 'Option 2', 'Option 3', 'Option 4', 'Option 5', 'Option 6'] }) },
    ],
  };
})();
