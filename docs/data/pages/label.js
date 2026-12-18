/* Label page spec (Dec 11): one real example in Try it; variants and states as named rows, as on Button. Label has no size prop. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const col = (...kids) => h('div', { style: { display: 'flex', flexDirection: 'column', gap: 'var(--space-200)' } }, ...kids);
  const uid = p => p + Math.random().toString(36).slice(2, 8);
  const group = (lp) => h('fieldset', { style: { border: 0, padding: 0, margin: 0 } },
    h(I.Label, Object.assign({ as: 'legend' }, lp), 'Send updates to'),
    col(h(I.Checkbox, { defaultChecked: true }, 'Option 1'), h(I.Checkbox, null, 'Option 2')));
  return {
    name: 'Label',
    try: {
      render: () => group({ required: true }),
      code: '<fieldset><IFS.Label as="legend" required>Send updates to</IFS.Label>…checkboxes…</fieldset>',
    },
    rows: {
      variants: [
        { name: 'For one control', code: 'htmlFor="…"', text: 'Names one control that has no label of its own, such as a slider.', render: () => { const id = uid('lb'); return col(h(I.Label, { htmlFor: id }, 'Risk tolerance'), h('div', { style: { inlineSize: '100%', maxInlineSize: '22rem' } }, h(I.Slider, { id, 'aria-label': 'Risk tolerance', defaultValue: 40 }))); } },
        { name: 'Group legend', code: 'as="legend"', text: 'The first child of a fieldset; names a group built by hand.', render: () => group({}) },
        { name: 'Named by id', code: 'as="span" id="…"', text: 'A control points to it with aria-labelledby.', render: () => { const id = uid('ls'); return col(h(I.Label, { as: 'span', id }, 'Project icon'), h(I.IconPicker, { 'aria-labelledby': id, bare: true, columns: 4, icons: ['system-book', 'chat-folder', 'system-briefcase', 'system-building'], defaultValue: 'chat-folder' })); } },
        { name: 'Required', code: 'required', text: 'The asterisk after the text; the control says “required” itself.', render: () => h(I.Label, { as: 'span', required: true }, 'Project name') },
        { name: 'With hint', code: 'hint="…"', text: 'The hint icon; hover or focus it to read the hint.', render: () => h(I.Label, { as: 'span', hint: 'The name people see in lists.' }, 'Project name') },
      ],
      states: [
        { name: 'Rest', text: 'Full-contrast label text.', render: () => h(I.Label, { as: 'span' }, 'Project name') },
        { name: 'Disabled', code: 'disabled', text: 'Faint, with a control that does not apply right now.', render: () => h(I.Label, { as: 'span', disabled: true }, 'Project name') },
      ],
    },
    anatomy: {
    // Owner Dec 17 ("Yes, all inputs"): anatomy names the parts; error and warning looks stay in States
      render: () => h('div', { style: { inlineSize: '100%' } }, h(I.Label, { as: 'span', required: true, hint: 'Hint text' }, 'Group label')),
      parts: [
        { selector: '.ifs-field__label', at: 'start' },
        { selector: '.ifs-field__required' },
        { selector: '.ifs-field__hint' },
      ],
    },
  };
})();
