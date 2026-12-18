/* Checkbox page spec (Dec 11): one real example in Try it; variants and states as named rows, as on Button.
   Checkbox has no size prop. The group is drawn under Grouping (CheckboxGroup). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const cb = (p, label) => h(I.Checkbox, p, label);
  const TOPICS = [{ value: 'status', label: 'Option 1' }, { value: 'due', label: 'Option 2' }, { value: 'owner', label: 'Option 3' }];
  return {
    name: 'Checkbox',
    try: {
      render: () => cb({ defaultChecked: true, description: 'Approvers get an email when it changes.' }, 'Label'),
      code: '<IFS.Checkbox defaultChecked description="Approvers get an email when it changes.">Label</IFS.Checkbox>',
    },
    rows: {
      variants: [
        { name: 'With label', code: 'children', text: 'The box and its label; click either to change it. The default.', render: () => cb({ defaultChecked: true }, 'Label') },
        { name: 'With description', code: 'description="…"', text: 'A hint under the label says what it does.', render: () => cb({ description: 'Approvers get an email when it changes.' }, 'Label') },
        { name: 'Bare box', code: 'aria-label="…"', text: 'Only the box, where a row or column already names it, such as table rows.', render: () => cb({ defaultChecked: true, 'aria-label': 'Select Fleet renewal' }) },
      ],
      states: [
        { name: 'Unchecked', text: 'Off.', render: () => cb({}, 'Label') },
        { name: 'Checked', code: 'checked', text: 'On.', render: () => cb({ defaultChecked: true }, 'Label') },
        { name: 'Indeterminate', code: 'indeterminate', text: 'Some of the items below it are checked, not all.', render: () => cb({ indeterminate: true }, 'Label') },
        { name: 'Hover', code: 'state="hover"', text: 'The box darkens under the pointer.', render: () => cb({ state: 'hover' }, 'Label') },
        { name: 'Pressed', code: 'state="pressed"', text: 'While held.', render: () => cb({ state: 'pressed' }, 'Label') },
        { name: 'Focus', code: 'state="focus"', text: 'Keyboard focus shows the focus ring.', render: () => cb({ state: 'focus' }, 'Label') },
        { name: 'Error', code: 'error="…"', text: 'The danger edge on the box and a message under it.', render: () => cb({ error: 'Confirm before you continue.' }, 'Label') },
        { name: 'Disabled', code: 'disabled', text: 'Shown but not changeable.', render: () => cb({ disabled: true, defaultChecked: true }, 'Label') },
      ],
    },
    parts: {
      CheckboxGroup: { code: '<IFS.CheckboxGroup label="…" options={…} />', text: 'Checkboxes that answer one question, with the group label and hint.', render: () => h(I.CheckboxGroup, { label: 'Notify me when it changes', description: 'Pick at least one.', defaultValue: ['status'], options: TOPICS }) },
    },
  };
})();
