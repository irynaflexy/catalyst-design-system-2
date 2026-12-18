/* TextField page spec (Dec 11): one real example in Try it; variants, sizes and states as named rows, as on Button.
   Read-only is one of the states (owner Dec 17). Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '22rem' } }, node);
  const tf = p => wrap(h(I.TextField, Object.assign({ label: 'Project name' }, p)));
  return {
    name: 'TextField',
    try: {
      render: () => tf({ description: 'Shown on the project card.', defaultValue: 'Fleet renewal' }),
      code: '<IFS.TextField label="Project name" description="Shown on the project card." defaultValue="Fleet renewal" />',
    },
    rows: {
      variants: [
        { name: 'Plain', code: 'label', text: 'One line of text with its label above. The default.', render: () => tf({ defaultValue: 'Fleet renewal' }) },
        { name: 'With icon', code: 'iconLeft="system-link"', text: 'An icon at the start says what kind of value goes in.', render: () => tf({ label: 'Document link', iconLeft: 'system-link', defaultValue: 'intranet/projects/fleet-renewal' }) },
        { name: 'Clearable', code: 'clearable', text: 'A clear button shows once there is text.', render: () => tf({ label: 'Sponsor', clearable: true, defaultValue: 'Operations' }) },
        { name: 'Filled by Cooper', code: 'cooper', text: 'Cooper wrote the value; the mark stays until the first edit.', render: () => tf({ cooper: true, defaultValue: 'Replace 40 delivery vans with electric models' }) },
      ],
      sizes: [
        { name: 'L', code: 'size="l"', text: 'The default, for page forms.', render: () => tf({ size: 'l', defaultValue: 'Fleet renewal' }) },
        { name: 'M', code: 'size="m"', text: 'For dialogs, panels and dense forms.', render: () => tf({ size: 'm', defaultValue: 'Fleet renewal' }) },
      ],
      states: [
        { name: 'Rest', text: 'Empty and ready to type in.', render: () => tf({}) },
        { name: 'Hover', code: 'state="hover"', text: 'The box darkens under the pointer.', render: () => tf({ state: 'hover' }) },
        { name: 'Typing', code: 'state="typing"', text: 'Focused with text going in.', render: () => tf({ state: 'typing', defaultValue: 'Fleet' }) },
        { name: 'Focus', code: 'state="focus"', text: 'Keyboard focus shows the focus ring.', render: () => tf({ state: 'focus' }) },
        { name: 'Error', code: 'error="…"', text: 'The danger edge, icon and message together.', render: () => tf({ error: 'Enter a project name.' }) },
        { name: 'Warning', code: 'warning="…"', text: 'A triangle and message; saving is still allowed.', render: () => tf({ defaultValue: 'Office upgrade', warning: 'Another project has this name. You can still save.' }) },
        { name: 'Read-only', code: 'readOnly', text: 'Can be read and copied, not changed: a quiet box with no fill and a soft outline. The text stays full contrast and Tab still reaches it.', render: () => tf({ readOnly: true, defaultValue: 'Fleet renewal' }) },
        { name: 'Disabled', code: 'disabled', text: 'Does not apply right now; the text is faint on purpose.', render: () => tf({ disabled: true, defaultValue: 'Fleet renewal' }) },
      ],
    },
    anatomy: {
      // Owner Dec 17: anatomy names the parts (label, required mark, hint, box, placeholder, description); states show error and warning. No suffix: units and money are Number field's
      render: () => h('div', { style: { inlineSize: '100%' } }, h(I.TextField, { label: 'Project name', required: true, hint: 'Hint text', placeholder: 'Placeholder', description: 'Description', tabIndex: -1 })),
      parts: [
        { selector: '.ifs-field__label', at: 'start' },
        { selector: '.ifs-field__required' },
        { selector: '.ifs-field__hint' },
        { selector: '.ifs-field__control', below: true },
        { selector: '.ifs-field__input' },
        { selector: '.ifs-field__desc', below: true, at: 'start' },
      ],
    },
    parts: {
      RequiredMark: { code: 'required', text: 'The asterisk the field draws after its label.', render: () => tf({ label: 'Project owner', size: 'm', required: true }) },
      FieldErrorIcon: { code: 'error="…"', text: 'The icon the field draws before its error message.', render: () => tf({ label: 'Project name', size: 'm', error: 'Enter a project name.' }) },
      FieldWarningIcon: { code: 'warning="…"', text: 'The triangle the field draws before its warning message.', render: () => tf({ label: 'Project name', size: 'm', defaultValue: 'Warehouse expansion', warning: 'This project is on hold. You can still save.' }) },
      FieldHint: { code: 'hint="…"', text: 'The hint icon beside the label; hover or focus it to read the hint.', render: () => tf({ label: 'Sponsor', size: 'm', hint: 'The person who answers for the project budget.' }) },
    },
  };
})();
