/* Radio page spec (Dec 11): one real example in Try it; variants and states as named rows, as on Button.
   Radios always come in a RadioGroup; single rows here are shown inside one so they read right. Radio has no size prop. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const OPT = [{ value: 'value', label: 'Value' }, { value: 'risk', label: 'Risk reduction' }, { value: 'cost', label: 'Lowest cost' }];
  const one = (p, label) => h('div', { role: 'radiogroup', 'aria-label': 'Optimize for' }, h(I.Radio, Object.assign({ name: 'r-' + Math.random().toString(36).slice(2), value: 'value', onChange: () => {} }, p), label));
  return {
    name: 'Radio',
    try: {
      render: () => h(I.RadioGroup, { label: 'Optimize for', description: 'What the optimizer ranks first.', defaultValue: 'value', options: OPT }),
      code: '<IFS.RadioGroup label="Optimize for" description="What the optimizer ranks first." defaultValue="value" options={[{ value: "value", label: "Value" }, …]} />',
    },
    rows: {
      variants: [
        { name: 'With label', code: 'children', text: 'The circle and its label; click either to pick it. The default.', render: () => one({ checked: true }, 'Value') },
        { name: 'With description', code: 'description="…"', text: 'A hint under the label says what picking it means.', render: () => one({ checked: true, description: 'Ranks investments by the value they add.' }, 'Value') },
        { name: 'Bare circle', code: 'aria-label="…"', text: 'Only the circle, where a row already names it.', render: () => one({ checked: true, 'aria-label': 'Value' }) },
      ],
      states: [
        { name: 'Unselected', text: 'Not picked.', render: () => one({ checked: false }, 'Risk reduction') },
        { name: 'Selected', code: 'checked', text: 'Picked; one per group.', render: () => one({ checked: true }, 'Value') },
        { name: 'Hover', code: 'state="hover"', text: 'The circle darkens under the pointer.', render: () => one({ checked: false, state: 'hover' }, 'Risk reduction') },
        { name: 'Pressed', code: 'state="pressed"', text: 'While held.', render: () => one({ checked: false, state: 'pressed' }, 'Risk reduction') },
        { name: 'Focus', code: 'state="focus"', text: 'Keyboard focus shows the focus ring; arrows move the pick.', render: () => one({ checked: true, state: 'focus' }, 'Value') },
        { name: 'Error', code: 'error="…" (on RadioGroup)', text: 'The group shows the message; the circles take the danger edge.', render: () => h(I.RadioGroup, { label: 'Optimize for', required: true, error: 'Choose what to optimize for.', direction: 'horizontal', options: OPT.slice(0, 2) }) },
        { name: 'Disabled', code: 'disabled', text: 'Shown but not pickable.', render: () => one({ checked: false, disabled: true }, 'Lowest cost') },
      ],
    },
    parts: {
      RadioGroup: { code: '<IFS.RadioGroup direction="horizontal" … />', text: 'The group: one name, one pick, the label and hint above.', render: () => h(I.RadioGroup, { label: 'Scenario', direction: 'horizontal', defaultValue: 'base', options: [{ value: 'base', label: 'Base plan' }, { value: 'stretch', label: 'Stretch plan' }] }) },
    },
  };
})();
