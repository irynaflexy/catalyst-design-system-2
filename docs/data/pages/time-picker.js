/* TimePicker page spec (Dec 11): one real example in Try it; variants, sizes and states as named rows, as on Button. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '18rem' } }, node);
  const tp = p => wrap(h(I.TimePicker, Object.assign({ label: 'Start time' }, p)));
  return {
    name: 'TimePicker',
    try: {
      render: () => tp({ description: 'When the budget review starts.', defaultValue: '09:30' }),
      code: '<IFS.TimePicker label="Start time" description="When the budget review starts." defaultValue="09:30" />',
    },
    rows: {
      variants: [
        { name: '12-hour clock', code: 'hour12', text: 'With AM and PM, as many locales write times.', render: () => tp({ hour12: true, defaultValue: '14:30' }) },
        { name: '24-hour clock', code: 'hour12={false}', text: 'Hours 00 to 23; the list has no AM / PM switch.', render: () => tp({ hour12: false, defaultValue: '14:30' }) },
      ],
      sizes: [
        { name: 'M', code: 'size="m"', text: 'The default field height.', render: () => tp({ size: 'm', defaultValue: '09:30' }) },
        { name: 'L', code: 'size="l"', text: 'A taller field for spacious page forms.', render: () => tp({ size: 'l', defaultValue: '09:30' }) },
        { name: 'XL', code: 'size="xl"', text: 'The tallest field.', render: () => tp({ size: 'xl', defaultValue: '09:30' }) },
      ],
      states: [
        { name: 'Rest', text: 'No time yet.', render: () => tp({}) },
        { name: 'Hover', code: 'state="hover"', text: 'The field darkens under the pointer.', render: () => tp({ state: 'hover' }) },
        { name: 'Focus', code: 'state="focus"', text: 'Keyboard focus shows the focus ring.', render: () => tp({ state: 'focus' }) },
        { name: 'Error', code: 'error="…"', text: 'A time it cannot read shows the field error.', render: () => tp({ error: 'Enter a time, for example 9:30 AM.' }) },
        { name: 'Warning', code: 'warning="…"', text: 'A triangle and message; saving is still allowed.', render: () => tp({ defaultValue: '22:00', warning: 'This is outside working hours. You can still save.' }) },
        { name: 'Disabled', code: 'disabled', text: 'Does not apply right now.', render: () => tp({ disabled: true }) },
        { name: 'Required', code: 'required', text: 'The asterisk after the label; a time must be set.', render: () => tp({ required: true }) },
      ],
    },
    anatomy: {
    // Owner Dec 17 ("Yes, all inputs"): anatomy names the parts; error and warning looks stay in States
      render: () => h('div', { style: { inlineSize: '100%' } }, h(I.TimePicker, { label: h('span', null, 'Review start time'), size: 'l', required: true, placeholder: 'Placeholder', description: 'Description', tabIndex: -1 })),
      parts: [
        { selector: '.ifs-field__label > span' },
        { selector: '.ifs-field__required' },
        { selector: '.ifs-select__icon' },
        { selector: '.ifs-select__field', below: true },
        { selector: '.ifs-select__caret' },
        { selector: '.ifs-field__desc', below: true, at: 'start' },
      ],
    },
  };
})();
