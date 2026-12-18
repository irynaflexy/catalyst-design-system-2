/* Radio page spec (Dec 11): one real example in Try it; variants and states as named rows, as on Button.
   Radios always come in a RadioGroup; single rows here are shown inside one so they read right. Radio has no size prop. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const OPT = [{ value: 'option-1', label: 'Option 1' }, { value: 'option-2', label: 'Option 2' }, { value: 'option-3', label: 'Option 3' }];
  const one = (p, label) => h('div', { role: 'radiogroup', 'aria-label': 'Rank projects by' }, h(I.Radio, Object.assign({ name: 'r-' + Math.random().toString(36).slice(2), value: 'option-1', onChange: () => {} }, p), label));
  return {
    name: 'Radio',
    try: {
      render: () => h(I.RadioGroup, { label: 'Rank projects by', description: 'Sets the order of the project list.', defaultValue: 'option-1', options: OPT }),
      code: '<IFS.RadioGroup label="Rank projects by" description="Sets the order of the project list." defaultValue="option-1" options={[{ value: "option-1", label: "Option 1" }, …]} />',
    },
    rows: {
      variants: [
        { name: 'With label', code: 'children', text: 'The circle and its label; click either to pick it. The default.', render: () => one({ checked: true }, 'Option 1') },
        { name: 'With description', code: 'description="…"', text: 'A hint under the label says what picking it means.', render: () => one({ checked: true, description: 'Puts the highest expected benefit first.' }, 'Option 1') },
        { name: 'Bare circle', code: 'aria-label="…"', text: 'Only the circle, where a row already names it.', render: () => one({ checked: true, 'aria-label': 'Option 1' }) },
      ],
      states: [
        { name: 'Unselected', text: 'Not picked.', render: () => one({ checked: false }, 'Option 2') },
        { name: 'Selected', code: 'checked', text: 'Picked; one per group.', render: () => one({ checked: true }, 'Option 1') },
        { name: 'Hover', code: 'state="hover"', text: 'The circle darkens under the pointer.', render: () => one({ checked: false, state: 'hover' }, 'Option 2') },
        { name: 'Pressed', code: 'state="pressed"', text: 'While held.', render: () => one({ checked: false, state: 'pressed' }, 'Option 2') },
        { name: 'Focus', code: 'state="focus"', text: 'Keyboard focus shows the focus ring; arrows move the pick.', render: () => one({ checked: true, state: 'focus' }, 'Option 1') },
        { name: 'Error', code: 'error="…" (on RadioGroup)', text: 'The group shows the message; the circles take the danger edge.', render: () => h(I.RadioGroup, { label: 'Rank projects by', required: true, error: 'Choose how to rank projects.', direction: 'horizontal', options: OPT.slice(0, 2) }) },
        { name: 'Disabled', code: 'disabled', text: 'Shown but not pickable.', render: () => one({ checked: false, disabled: true }, 'Option 3') },
      ],
    },
    parts: {
      RadioGroup: { code: '<IFS.RadioGroup direction="horizontal" … />', text: 'The group: one name, one pick, the label and hint above.', render: () => h(I.RadioGroup, { label: 'Forecast', direction: 'horizontal', defaultValue: 'option-1', options: [{ value: 'option-1', label: 'Option 1' }, { value: 'option-2', label: 'Option 2' }] }) },
    },
    anatomy: {
    // Owner Dec 17 ("Yes, all inputs"): anatomy names the parts; error and warning looks stay in States
      render: () => one({ checked: true, description: 'Description', tabIndex: -1 }, 'Option 1'),
      parts: [
        { selector: '.ifs-check__box' },
        { selector: '.ifs-check__label', at: 'start' },
        { selector: '.ifs-check__desc', below: true, at: 'start' },
      ],
    },
    dd: [
      { kind: 'do', cap: 'Two to about five options, all in view', why: 'Seeing every option helps the choice.', render: () => h(I.RadioGroup, { label: 'Group label', defaultValue: 'option-1', options: OPT }) },
      { kind: 'dont', cap: 'A long list of radios', why: 'More than about seven options: use a Select.', render: () => h(I.RadioGroup, { label: 'Group label', defaultValue: 'o1', options: [1, 2, 3, 4, 5, 6, 7, 8].map(n => ({ value: 'o' + n, label: 'Option ' + n })) }) },
    ],
  };
})();
