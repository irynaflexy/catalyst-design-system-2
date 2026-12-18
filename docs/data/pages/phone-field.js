/* PhoneField page spec (Dec 11): one real example in Try it; variants, sizes and states as named rows, as on Button.
   Read-only is one of the states (owner Dec 17). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '22rem' } }, node);
  const pf = p => wrap(h(I.PhoneField, Object.assign({ label: 'Project contact' }, p)));
  const NUM = '(604)555-0142';
  return {
    name: 'PhoneField',
    try: {
      render: () => pf({ description: 'We call this number about schedule changes.', defaultValue: NUM }),
      code: '<IFS.PhoneField label="Project contact" description="We call this number about schedule changes." defaultValue="(604)555-0142" />',
    },
    rows: {
      variants: [
        { name: 'United States', code: 'defaultCountry="US"', text: 'The default country; the mask follows it.', render: () => pf({ defaultValue: NUM }) },
        { name: 'Another country', code: 'defaultCountry="SE"', text: 'The country list sets the dial code and the mask.', render: () => pf({ defaultCountry: 'SE', defaultValue: '081234567' }) },
        { name: 'Filled by Cooper', code: 'cooper', text: 'Cooper filled in the number; the mark stays until the first edit.', render: () => pf({ cooper: true, defaultValue: NUM }) },
      ],
      sizes: [
        { name: 'L', code: 'size="l"', text: 'The default, for page forms.', render: () => pf({ size: 'l', defaultValue: NUM }) },
        { name: 'M', code: 'size="m"', text: 'For dialogs, panels and dense forms.', render: () => pf({ size: 'm', defaultValue: NUM }) },
      ],
      states: [
        { name: 'Rest', text: 'Empty; the mask shows the expected format.', render: () => pf({}) },
        { name: 'Hover', code: 'state="hover"', text: 'The box darkens under the pointer.', render: () => pf({ state: 'hover' }) },
        { name: 'Typing', code: 'state="typing"', text: 'Focused with digits going in.', render: () => pf({ state: 'typing', defaultValue: '(604)' }) },
        { name: 'Focus', code: 'state="focus"', text: 'Keyboard focus shows the focus ring.', render: () => pf({ state: 'focus' }) },
        { name: 'Error', code: 'error="…"', text: 'The danger edge, icon and message together.', render: () => pf({ defaultValue: '(604)555', error: 'Enter a 10-digit number.' }) },
        { name: 'Warning', code: 'warning="…"', text: 'A triangle and message; saving is still allowed.', render: () => pf({ defaultValue: NUM, warning: 'This number is on another contact. You can still save.' }) },
        { name: 'Read-only', code: 'readOnly', text: 'Can be read and copied, not changed: a quiet box with no fill and a soft outline. The text stays full contrast and Tab still reaches it.', render: () => pf({ readOnly: true, defaultValue: '+1 604 555 0142' }) },
        { name: 'Disabled', code: 'disabled', text: 'Does not apply right now.', render: () => pf({ disabled: true }) },
        { name: 'Required', code: 'required', text: 'The asterisk after the label; it must be filled.', render: () => pf({ required: true }) },
      ],
    },
    anatomy: {
    // Owner Dec 17 ("Yes, all inputs"): anatomy names the parts; error and warning looks stay in States
      render: () => h('div', { style: { inlineSize: '100%' } }, h(I.PhoneField, { label: 'Phone', required: true, hint: 'Hint text', description: 'Description', tabIndex: -1 })),
      parts: [
        { selector: '.ifs-field__label', at: 'start' },
        { selector: '.ifs-field__required' },
        { selector: '.ifs-field__hint' },
        { selector: '.ifs-phone__country .ifs-icon' },
        { selector: '.ifs-field__control', below: true },
        { selector: '.ifs-field__input' },
        { selector: '.ifs-field__desc', below: true, at: 'start' },
      ],
    },
  };
})();
