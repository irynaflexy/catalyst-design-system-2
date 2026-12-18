/* NumberField page spec (Dec 11): one real example in Try it; variants, sizes and states as named rows, as on Button. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '22rem' } }, node);
  const nf = p => wrap(h(I.NumberField, Object.assign({ label: 'Budget', format: 'money' }, p)));
  return {
    name: 'NumberField',
    try: {
      render: () => nf({ description: 'The total for this fiscal year.', min: 0, defaultValue: 2400000 }),
      code: '<IFS.NumberField label="Budget" format="money" description="The total for this fiscal year." min={0} defaultValue={2400000} />',
    },
    rows: {
      variants: [
        { name: 'Number', code: 'format="number"', text: 'A count; thousands separators show once you leave the field.', render: () => nf({ label: 'Team size', format: 'number', defaultValue: 4200 }) },
        { name: 'Money', code: 'format="money"', text: 'An amount: the exact figure in the field, the short one under it.', render: () => nf({ defaultValue: 2400000 }) },
        { name: 'With unit', code: 'suffix="km"', text: 'The unit sits at the end of the box.', render: () => nf({ label: 'Site distance', format: 'number', suffix: 'km', defaultValue: 38 }) },
        { name: 'Fixed decimals', code: 'decimals={2}', text: 'Always shows the same number of decimals once you leave the field.', render: () => nf({ label: 'Discount rate', format: 'number', suffix: '%', decimals: 2, defaultValue: 7.5 }) },
      ],
      sizes: [
        { name: 'L', code: 'size="l"', text: 'The default, for page forms.', render: () => nf({ size: 'l', defaultValue: 2400000 }) },
        { name: 'M', code: 'size="m"', text: 'For dialogs, panels and dense forms.', render: () => nf({ size: 'm', defaultValue: 2400000 }) },
      ],
      states: [
        { name: 'Rest', text: 'Empty and ready to type in.', render: () => nf({}) },
        { name: 'Focus', code: 'state="focus"', text: 'Keyboard focus shows the focus ring; ↑ and ↓ step the value.', render: () => nf({ state: 'focus' }) },
        { name: 'Out of range', code: 'min={0}', text: 'A value outside min or max shows the field error by itself.', render: () => nf({ label: 'Budget for FY2028', min: 0, defaultValue: -200 }) },
        { name: 'Warning', code: 'warning="…"', text: 'A triangle and message; saving is still allowed.', render: () => nf({ min: 0, defaultValue: 2400000, warning: 'Above the approved budget. You can still save.' }) },
        { name: 'Read-only', code: 'readOnly', text: 'Can be read and copied, not changed, such as an approved budget.', render: () => nf({ label: 'Approved budget', readOnly: true, defaultValue: 1250000 }) },
        { name: 'Disabled', code: 'disabled', text: 'Does not apply right now; the text is faint on purpose.', render: () => nf({ label: 'Approved budget', disabled: true, defaultValue: 1250000 }) },
        { name: 'Required', code: 'required', text: 'The asterisk after the label; it must be filled.', render: () => nf({ required: true }) },
      ],
    },
    anatomy: {
    // Owner Dec 17 ("Yes, all inputs"): anatomy names the parts; error and warning looks stay in States
      render: () => h('div', { style: { inlineSize: '100%' } }, h(I.NumberField, { label: 'Budget', format: 'money', required: true, hint: 'Hint text', suffix: 'USD', placeholder: 'Placeholder', description: 'Description', tabIndex: -1 })),
      parts: [
        { selector: '.ifs-field__label', at: 'start' },
        { selector: '.ifs-field__required' },
        { selector: '.ifs-field__hint' },
        { selector: '.ifs-field__control', below: true },
        { selector: '.ifs-field__input' },
        { selector: '.ifs-field__suffix', below: true },
        { selector: '.ifs-field__desc', below: true, at: 'start' },
      ],
    },
  };
})();
