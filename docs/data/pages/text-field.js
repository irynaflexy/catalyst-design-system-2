/* TextField page spec (Dec 11): one real example in Try it; variants, sizes and states as named rows, as on Button.
   Read-only has its own section on the page (decided Dec 7, 2-A), so it is not repeated here. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '22rem' } }, node);
  const tf = p => wrap(h(I.TextField, Object.assign({ label: 'Investment name' }, p)));
  return {
    name: 'TextField',
    try: {
      render: () => tf({ description: 'The name people see in lists and reports.', defaultValue: 'Substation 12 refurbishment' }),
      code: '<IFS.TextField label="Investment name" description="The name people see in lists and reports." defaultValue="Substation 12 refurbishment" />',
    },
    rows: {
      variants: [
        { name: 'Plain', code: 'label', text: 'One line of text with its label above. The default.', render: () => tf({ defaultValue: 'Substation 12 refurbishment' }) },
        { name: 'With icon', code: 'iconLeft="system-link"', text: 'An icon at the start says what kind of value goes in.', render: () => tf({ label: 'Document link', iconLeft: 'system-link', defaultValue: 'intranet/plans/q3-forecast' }) },
        { name: 'With suffix', code: 'suffix="CAP"', text: 'A code or unit at the end of the box.', render: () => tf({ label: 'Project code', suffix: 'CAP', defaultValue: '2027-014' }) },
        { name: 'Clearable', code: 'clearable', text: 'A clear button shows once there is text.', render: () => tf({ label: 'Feeder', clearable: true, defaultValue: 'North feeder upgrade' }) },
        { name: 'Filled by Cooper', code: 'cooper', text: 'Cooper wrote the value; the mark stays until the first edit.', render: () => tf({ cooper: true, defaultValue: 'Replace transformer T2 at the north substation' }) },
      ],
      sizes: [
        { name: 'L', code: 'size="l"', text: 'The default, for page forms.', render: () => tf({ size: 'l', defaultValue: 'Substation 12 refurbishment' }) },
        { name: 'M', code: 'size="m"', text: 'For dialogs, panels and dense forms.', render: () => tf({ size: 'm', defaultValue: 'Substation 12 refurbishment' }) },
      ],
      states: [
        { name: 'Rest', text: 'Empty and ready to type in.', render: () => tf({}) },
        { name: 'Hover', code: 'state="hover"', text: 'The box darkens under the pointer.', render: () => tf({ state: 'hover' }) },
        { name: 'Typing', code: 'state="typing"', text: 'Focused with text going in.', render: () => tf({ state: 'typing', defaultValue: 'Substation' }) },
        { name: 'Focus', code: 'state="focus"', text: 'Keyboard focus shows the focus ring.', render: () => tf({ state: 'focus' }) },
        { name: 'Error', code: 'error="…"', text: 'The danger edge, icon and message together.', render: () => tf({ error: 'Enter a name.' }) },
        { name: 'Warning', code: 'warning="…"', text: 'A triangle and message; saving is still allowed.', render: () => tf({ defaultValue: 'Q3 forecast', warning: 'Another investment has this name. You can still save.' }) },
        { name: 'Disabled', code: 'disabled', text: 'Does not apply right now; the text is faint on purpose.', render: () => tf({ disabled: true, defaultValue: 'Substation 12 refurbishment' }) },
      ],
    },
    parts: {
      RequiredMark: { code: 'required', text: 'The asterisk the field draws after its label.', render: () => tf({ label: 'Business owner', size: 'm', required: true }) },
      FieldErrorIcon: { code: 'error="…"', text: 'The icon the field draws before its error message.', render: () => tf({ label: 'Budget owner', size: 'm', error: 'Enter the budget owner.' }) },
      FieldWarningIcon: { code: 'warning="…"', text: 'The triangle the field draws before its warning message.', render: () => tf({ label: 'Asset name', size: 'm', defaultValue: 'Harbour feeder', warning: 'This asset is retired. You can still save.' }) },
      FieldHint: { code: 'hint="…"', text: 'The hint icon beside the label; hover or focus it to read the hint.', render: () => tf({ label: 'Risk owner', size: 'm', hint: 'The person who answers for this risk.' }) },
    },
  };
})();
