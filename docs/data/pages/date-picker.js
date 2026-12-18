/* DatePicker page spec (Dec 11): one real example in Try it; variants, sizes and states as named rows, as on Button.
   Open rows keep room under the field so the calendar does not cover the next row. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '18rem' } }, node);
  const room = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '18rem', paddingBlockEnd: 'calc(var(--size-control-m) * 10)' } }, node);
  const TODAY = new Date(2027, 2, 10);
  const DUE = new Date(2027, 2, 18);
  const dp = p => h(I.DatePicker, Object.assign({ label: 'Due date', today: TODAY }, p));
  return {
    name: 'DatePicker',
    try: {
      render: () => wrap(dp({ description: 'When the budget review must be done.', defaultValue: DUE })),
      code: '<IFS.DatePicker label="Due date" description="When the budget review must be done." defaultValue={new Date(2027, 2, 18)} />',
    },
    rows: {
      variants: [
        { name: 'Single date', code: 'label', text: 'Type a date or pick it from the calendar.', render: () => wrap(dp({ defaultValue: DUE })) },
        { name: 'Range', code: 'range', text: 'A start and an end; the range is set on the second click.', render: () => wrap(dp({ label: 'Review period', range: true, defaultValue: { start: new Date(2027, 2, 8), end: new Date(2027, 2, 19) } })) },
        { name: 'Quiet', code: 'variant="quiet"', text: 'Text-style trigger for toolbars and footers.', render: () => dp({ variant: 'quiet', label: 'As of', defaultValue: DUE }) },
        { name: 'With Apply', code: 'showApply', text: 'Picks stay a draft until Apply, for screens that recalculate.', render: () => room(dp({ label: 'Forecast date', defaultOpen: true, showApply: true, defaultValue: DUE })) },
      ],
      sizes: [
        { name: 'M', code: 'size="m"', text: 'The default field height.', render: () => wrap(dp({ size: 'm', defaultValue: DUE })) },
        { name: 'L', code: 'size="l"', text: 'A taller field for spacious page forms.', render: () => wrap(dp({ size: 'l', defaultValue: DUE })) },
        { name: 'XL', code: 'size="xl"', text: 'The tallest; the label sits inside the field as a prefix.', render: () => wrap(dp({ size: 'xl', defaultValue: DUE })) },
      ],
      states: [
        { name: 'Rest', text: 'No date yet; an empty field shows no placeholder.', render: () => wrap(dp({})) },
        { name: 'Hover', code: 'state="hover"', text: 'The field darkens under the pointer.', render: () => wrap(dp({ state: 'hover' })) },
        { name: 'Focus', code: 'state="focus"', text: 'Keyboard focus shows the focus ring.', render: () => wrap(dp({ state: 'focus' })) },
        { name: 'Open', code: 'defaultOpen', text: 'The calendar under the field, today and the picked day marked.', render: () => room(dp({ defaultOpen: true, defaultValue: DUE })) },
        { name: 'Error', code: 'error="…"', text: 'A date it cannot read, or outside min and max, shows the field error.', render: () => wrap(dp({ error: 'Enter a date, for example Mar 18, 2027.' })) },
        { name: 'Warning', code: 'warning="…"', text: 'A triangle and message; saving is still allowed.', render: () => wrap(dp({ defaultValue: DUE, warning: 'This is after the quarter closes. You can still save.' })) },
        { name: 'Disabled', code: 'disabled', text: 'Does not apply right now.', render: () => wrap(dp({ disabled: true })) },
        { name: 'Required', code: 'required', text: 'The asterisk after the label; a date must be set.', render: () => wrap(dp({ required: true })) },
      ],
    },
    anatomy: {
    // Owner Dec 17 ("Yes, all inputs"): anatomy names the parts; error and warning looks stay in States
      render: () => h('div', { style: { inlineSize: '100%' } }, h(I.DatePicker, { label: h('span', null, 'Review start date'), size: 'l', required: true, placeholder: 'Placeholder', description: 'Description', today: TODAY, clearable: false, tabIndex: -1 })),
      parts: [
        { selector: '.ifs-field__label > span' },
        { selector: '.ifs-field__required' },
        { selector: '.ifs-select__icon' },
        { selector: '.ifs-select__field', below: true },
        { selector: '.ifs-select__caret' },
        { selector: '.ifs-field__desc', below: true, at: 'start' },
      ],
    },
    dd: [
      { kind: 'do', cap: 'A date picker for a date', why: 'People can type the date or pick it, and it always reads the same way.', render: () => h('div', { style: { inlineSize: '100%', maxInlineSize: '18rem' } }, dp({ size: 'm', defaultValue: DUE })) },
      { kind: 'dont', cap: 'A text field for a date', why: 'People guess the format, and the screen cannot check it.', render: () => h('div', { style: { inlineSize: '100%', maxInlineSize: '18rem' } }, h(I.TextField, { size: 'm', label: 'Due date', placeholder: 'MM/DD/YYYY' })) },
    ],
  };
})();
