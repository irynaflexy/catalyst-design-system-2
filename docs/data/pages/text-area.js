/* TextArea page spec (Dec 11): one real example in Try it; variants, sizes and states as named rows, as on Button.
   Read-only is one of the states (owner Dec 17). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '22rem' } }, node);
  const CASE = 'Replaces the ageing delivery vans with electric models. The latest review rated their maintenance cost risk high.';
  const ta = p => wrap(h(I.TextArea, Object.assign({ label: 'Business case' }, p)));
  return {
    name: 'TextArea',
    try: {
      render: () => ta({ description: 'Why this project, in a few sentences.', maxLength: 500, defaultValue: CASE }),
      code: '<IFS.TextArea label="Business case" description="Why this project, in a few sentences." maxLength={500} defaultValue="Replaces the ageing delivery vans…" />',
    },
    rows: {
      variants: [
        { name: 'Plain', code: 'label', text: 'Several lines of text; the box grows with it, then scrolls.', render: () => ta({ defaultValue: CASE }) },
        { name: 'With a limit', code: 'maxLength={200}', text: 'The count shows at the end of the description line.', render: () => ta({ label: 'Summary', description: 'One or two sentences.', maxLength: 200, defaultValue: 'Move the fleet to electric vans by Q4.' }) },
        { name: 'Filled by Cooper', code: 'cooper', text: 'Cooper wrote the text; the mark stays until the first edit.', render: () => ta({ cooper: true, defaultValue: CASE }) },
      ],
      sizes: [
        { name: 'L', code: 'size="l"', text: 'The default; starts taller, for page forms.', render: () => ta({ size: 'l' }) },
        { name: 'M', code: 'size="m"', text: 'Starts shorter, for dialogs and comments.', render: () => ta({ size: 'm', label: 'Comment for the reviewer' }) },
      ],
      states: [
        { name: 'Rest', text: 'Empty and ready to type in.', render: () => ta({ size: 'm' }) },
        { name: 'Hover', code: 'state="hover"', text: 'The box darkens under the pointer.', render: () => ta({ size: 'm', state: 'hover' }) },
        { name: 'Typing', code: 'state="typing"', text: 'Focused with text going in.', render: () => ta({ size: 'm', state: 'typing', defaultValue: 'Replaces the' }) },
        { name: 'Focus', code: 'state="focus"', text: 'Keyboard focus shows the focus ring.', render: () => ta({ size: 'm', state: 'focus' }) },
        { name: 'Over the limit', code: 'maxLength={40}', text: 'The count turns red and the field asks to shorten the text.', render: () => ta({ size: 'm', label: 'Summary', maxLength: 40, defaultValue: 'Move the whole fleet to electric vans before the Q4 review.' }) },
        { name: 'Error', code: 'error="…"', text: 'The danger edge, icon and message together.', render: () => ta({ size: 'm', error: 'Add a business case before you send it for approval.' }) },
        { name: 'Warning', code: 'warning="…"', text: 'A triangle and message; saving is still allowed.', render: () => ta({ size: 'm', defaultValue: 'New vans.', warning: 'Approvers usually need more detail. You can still save.' }) },
        { name: 'Read-only', code: 'readOnly', text: 'Can be read and copied, not changed: a quiet box with no fill and a soft outline. The text stays full contrast and Tab still reaches it.', render: () => ta({ size: 'm', readOnly: true, defaultValue: CASE }) },
        { name: 'Disabled', code: 'disabled', text: 'Does not apply right now; the text is faint on purpose.', render: () => ta({ size: 'm', disabled: true, defaultValue: CASE }) },
        { name: 'Required', code: 'required', text: 'The asterisk after the label; it must be filled.', render: () => ta({ size: 'm', required: true }) },
      ],
    },
    anatomy: {
    // Owner Dec 17 ("Yes, all inputs"): anatomy names the parts; error and warning looks stay in States
      render: () => h('div', { style: { inlineSize: '100%' } }, h(I.TextArea, { label: 'Summary', size: 'm', required: true, hint: 'Hint text', placeholder: 'Placeholder', description: 'Description', maxLength: 500, tabIndex: -1 })),
      parts: [
        { selector: '.ifs-field__label', at: 'start' },
        { selector: '.ifs-field__required' },
        { selector: '.ifs-field__hint' },
        { selector: '.ifs-field__control', below: true },
        { selector: '.ifs-field__input' },
        { selector: '.ifs-field__count', below: true },
        { selector: '.ifs-field__msg', below: true, at: 'start' },
      ],
    },
  };
})();
