/* TextArea page spec (Dec 11): one real example in Try it; variants, sizes and states as named rows, as on Button.
   Read-only has its own section on the page (decided Dec 7, 2-A), so it is not repeated here. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '22rem' } }, node);
  const CASE = 'Replaces the 1968 transformer at the north substation. The latest inspection rated its failure risk high.';
  const ta = p => wrap(h(I.TextArea, Object.assign({ label: 'Business case' }, p)));
  return {
    name: 'TextArea',
    try: {
      render: () => ta({ description: 'Why this investment, in a few sentences.', maxLength: 500, defaultValue: CASE }),
      code: '<IFS.TextArea label="Business case" description="Why this investment, in a few sentences." maxLength={500} defaultValue="Replaces the 1968 transformer…" />',
    },
    rows: {
      variants: [
        { name: 'Plain', code: 'label', text: 'Several lines of text; the box grows with it, then scrolls.', render: () => ta({ defaultValue: CASE }) },
        { name: 'With a limit', code: 'maxLength={200}', text: 'The count shows at the end of the description line.', render: () => ta({ label: 'Summary', description: 'One or two sentences.', maxLength: 200, defaultValue: 'Refurbish the north substation before winter.' }) },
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
        { name: 'Over the limit', code: 'maxLength={40}', text: 'The count turns red and the field asks to shorten the text.', render: () => ta({ size: 'm', label: 'Summary', maxLength: 40, defaultValue: 'Refurbish the north substation before the winter peak.' }) },
        { name: 'Error', code: 'error="…"', text: 'The danger edge, icon and message together.', render: () => ta({ size: 'm', error: 'Add a business case before you send it for approval.' }) },
        { name: 'Warning', code: 'warning="…"', text: 'A triangle and message; saving is still allowed.', render: () => ta({ size: 'm', defaultValue: 'Refurbish.', warning: 'Approvers usually need more detail. You can still save.' }) },
        { name: 'Disabled', code: 'disabled', text: 'Does not apply right now; the text is faint on purpose.', render: () => ta({ size: 'm', disabled: true, defaultValue: CASE }) },
        { name: 'Required', code: 'required', text: 'The asterisk after the label; it must be filled.', render: () => ta({ size: 'm', required: true }) },
      ],
    },
  };
})();
