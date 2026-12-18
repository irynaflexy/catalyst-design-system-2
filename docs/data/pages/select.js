/* Select page spec (Dec 11): one real example in Try it; variants, sizes and states as named rows, as on Button.
   The open row keeps room under the field so its list does not cover the next row. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '22rem' } }, node);
  const room = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '22rem', paddingBlockEnd: 'calc(var(--size-control-m) * 6)' } }, node);
  const OPTIONS = ['Option 1', 'Option 2', 'Option 3', 'Option 4', 'Option 5'];
  const sel = p => h(I.Select, Object.assign({ label: 'Category', options: OPTIONS }, p));
  return {
    name: 'Select',
    try: {
      render: () => wrap(sel({ description: 'Where the project is reported.', defaultValue: 'Option 1' })),
      code: '<IFS.Select label="Category" description="Where the project is reported." options={options} defaultValue="Option 1" />',
    },
    rows: {
      variants: [
        { name: 'Default', code: 'variant="default"', text: 'A field with its label above; pick one value from a list.', render: () => wrap(sel({ defaultValue: 'Option 1' })) },
        { name: 'Quiet', code: 'variant="quiet"', text: 'Text-style trigger for toolbars and footers.', render: () => sel({ variant: 'quiet', label: 'Sort by', options: ['Option 1', 'Option 2', 'Option 3'], defaultValue: 'Option 1' }) },
        { name: 'With icon', code: 'iconLeft="system-briefcase"', text: 'An icon at the start says what kind of value it holds.', render: () => wrap(sel({ iconLeft: 'system-briefcase', defaultValue: 'Option 4' })) },
      ],
      sizes: [
        { name: 'M', code: 'size="m"', text: 'The default field height.', render: () => wrap(sel({ size: 'm', defaultValue: 'Option 1' })) },
        { name: 'L', code: 'size="l"', text: 'A taller field for spacious page forms.', render: () => wrap(sel({ size: 'l', defaultValue: 'Option 1' })) },
        { name: 'XL', code: 'size="xl"', text: 'The tallest; the label sits inside the field as a prefix.', render: () => wrap(sel({ size: 'xl', defaultValue: 'Option 1' })) },
      ],
      states: [
        { name: 'Rest', text: 'Nothing picked; an empty Select shows no placeholder.', render: () => wrap(sel({})) },
        { name: 'Hover', code: 'state="hover"', text: 'The field darkens under the pointer.', render: () => wrap(sel({ state: 'hover' })) },
        { name: 'Focus', code: 'state="focus"', text: 'Keyboard focus shows the focus ring.', render: () => wrap(sel({ state: 'focus' })) },
        { name: 'Open', code: 'defaultOpen', text: 'The list under the field, the picked value checked. It is the shared Menu list: plain, two-line or grouped (see Menu).', render: () => room(sel({ defaultOpen: true, defaultValue: 'Option 2' })) },
        { name: 'Loading', code: 'loading', text: 'The loader shows while the options arrive.', render: () => wrap(sel({ loading: true })) },
        { name: 'Error', code: 'error="…"', text: 'The danger edge, icon and message together.', render: () => wrap(sel({ error: 'Choose a category.' })) },
        { name: 'Warning', code: 'warning="…"', text: 'A triangle and message; saving is still allowed.', render: () => wrap(sel({ defaultValue: 'Option 4', warning: 'Option 4 is over its budget. You can still save.' })) },
        { name: 'Read-only', code: 'readOnly', text: 'Can be read and copied, not changed.', render: () => wrap(sel({ readOnly: true, defaultValue: 'Option 1' })) },
        { name: 'Disabled', code: 'disabled', text: 'Does not apply right now.', render: () => wrap(sel({ disabled: true })) },
        { name: 'Required', code: 'required', text: 'The asterisk after the label; a value must be picked.', render: () => wrap(sel({ required: true })) },
      ],
    },
    anatomy: {
    // Owner Dec 17 ("Yes, all inputs"): anatomy names the parts; error and warning looks stay in States
      render: () => h('div', { style: { inlineSize: '100%' } }, h(I.Select, { label: 'Category', size: 'l', required: true, placeholder: 'Placeholder', description: 'Description', options: OPTIONS, tabIndex: -1 })),
      parts: [
        { selector: '.ifs-field__label', at: 'start' },
        { selector: '.ifs-field__required' },
        { selector: '.ifs-select__field', below: true },
        { selector: '.ifs-select__value' },
        { selector: '.ifs-select__caret' },
        { selector: '.ifs-field__desc', below: true, at: 'start' },
      ],
    },
    parts: {
      // owner Dec 17: neutral rows, not the gallery's test labels
      RoleSelect: { name: 'Role select', code: '<IFS.RoleSelect onRemove={…} />', text: 'A quiet Select for someone’s access on a collaborator row: Editor or Viewer, and Remove after a divider.', render: () => h('div', { style: { display: 'flex', flexDirection: 'column', gap: 'var(--space-200)', alignItems: 'flex-start' } }, h(I.RoleSelect, { defaultValue: 'editor', onRemove: () => {} }), h(I.RoleSelect, { defaultValue: 'viewer', onRemove: () => {} }), h(I.RoleSelect, { defaultValue: 'viewer', disabled: true })) },
    },
    dd: [
      { kind: 'do', cap: 'A label that says what to pick', why: 'An empty Select shows nothing; the label does the asking (rule 8.46).', render: () => h('div', { style: { inlineSize: '100%', maxInlineSize: '18rem' } }, h(I.Select, { size: 'm', label: 'Category', options: OPTIONS })) },
      { kind: 'dont', cap: 'Instructions in the placeholder', why: 'It vanishes once a value is picked and repeats the label.', render: () => h('div', { style: { inlineSize: '100%', maxInlineSize: '18rem' } }, h(I.Select, { size: 'm', label: 'Category', placeholder: 'Please select a category from the list', options: OPTIONS })) },
      { kind: 'do', cap: 'Many options in a Select', why: 'More than about five options stay tidy in the list.', render: () => h('div', { style: { inlineSize: '100%', maxInlineSize: '18rem' } }, h(I.Select, { size: 'm', label: 'Category', options: OPTIONS, defaultValue: 'Option 3' })) },
      { kind: 'dont', cap: 'Two options in a Select', why: 'Options that should all show belong in a SegmentedControl or radios.', render: () => h('div', { style: { inlineSize: '100%', maxInlineSize: '18rem' } }, h(I.Select, { size: 'm', label: 'Category', options: ['Option 1', 'Option 2'], defaultValue: 'Option 1' })) },
    ],
  };
})();
