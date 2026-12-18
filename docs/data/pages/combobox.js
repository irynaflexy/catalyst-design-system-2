/* Combobox page spec (Dec 11): one real example in Try it; variants, sizes and states as named rows, as on Button.
   Open rows keep room under the field so the list does not cover the next row. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '22rem' } }, node);
  const room = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '22rem', paddingBlockEnd: 'calc(var(--size-control-m) * 5)' } }, node);
  const OPTIONS = ['Option 1', 'Option 2', 'Option 3', 'Option 4', 'Option 5', 'Option 6'].map((l, i) => ({ value: i + 1, label: l }));
  const cb = p => h(I.Combobox, Object.assign({ label: 'Project', options: OPTIONS }, p));
  return {
    name: 'Combobox',
    try: {
      render: () => wrap(cb({ description: 'Type part of the name to find it.', defaultValue: 3 })),
      code: '<IFS.Combobox label="Project" description="Type part of the name to find it." options={options} defaultValue={3} />',
    },
    rows: {
      variants: [
        { name: 'Default', code: 'label', text: 'Type to filter a long list, then pick one value.', render: () => wrap(cb({ defaultValue: 3 })) },
        { name: 'With icon', code: 'iconLeft="asset-type-substation"', text: 'An icon at the start says what kind of value it holds.', render: () => wrap(cb({ iconLeft: 'asset-type-substation', defaultValue: 1 })) },
        { name: 'With suggestions', code: 'suggestions={[…]}', text: 'When nothing matches, chips offer queries that do.', render: () => room(cb({ defaultOpen: true, defaultQuery: 'hospital', suggestions: ['Option 1', 'Option 2'] })) },
      ],
      sizes: [
        { name: 'M', code: 'size="m"', text: 'The default field height.', render: () => wrap(cb({ size: 'm', defaultValue: 3 })) },
        { name: 'L', code: 'size="l"', text: 'A taller field for spacious page forms.', render: () => wrap(cb({ size: 'l', defaultValue: 3 })) },
        { name: 'XL', code: 'size="xl"', text: 'The tallest; the label sits inside the field as a prefix.', render: () => wrap(cb({ size: 'xl', defaultValue: 3 })) },
      ],
      states: [
        { name: 'Rest', text: 'Nothing picked yet.', render: () => wrap(cb({})) },
        { name: 'Hover', code: 'state="hover"', text: 'The field darkens under the pointer.', render: () => wrap(cb({ state: 'hover' })) },
        { name: 'Results', code: 'defaultOpen', text: 'The list narrows to what matches the typed text.', render: () => room(cb({ defaultOpen: true, defaultQuery: 'option' })) },
        { name: 'Searching', code: 'loading', text: 'While results load, the list says “Searching…”.', render: () => room(cb({ defaultOpen: true, defaultQuery: 'option', loading: true })) },
        { name: 'Error', code: 'error="…"', text: 'The danger edge, icon and message together.', render: () => wrap(cb({ error: 'Choose a project.' })) },
        { name: 'Disabled', code: 'disabled', text: 'Does not apply right now.', render: () => wrap(cb({ disabled: true })) },
        { name: 'Required', code: 'required', text: 'The asterisk after the label; a value must be picked.', render: () => wrap(cb({ required: true })) },
      ],
    },
    anatomy: {
    // Owner Dec 17 ("Yes, all inputs"): anatomy names the parts; error and warning looks stay in States
      render: () => h('div', { style: { inlineSize: '100%' } }, h(I.Combobox, { label: 'Parent group', size: 'l', required: true, placeholder: 'Placeholder', description: 'Description', options: OPTIONS, tabIndex: -1 })),
      parts: [
        { selector: '.ifs-field__label', at: 'start' },
        { selector: '.ifs-field__required' },
        { selector: '.ifs-select__field', below: true },
        { selector: '.ifs-select__input' },
        { selector: '.ifs-select__caret' },
        { selector: '.ifs-field__desc', below: true, at: 'start' },
      ],
    },
  };
})();
