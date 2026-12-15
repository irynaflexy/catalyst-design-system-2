/* Select page spec (Dec 11): one real example in Try it; variants, sizes and states as named rows, as on Button.
   The open row keeps room under the field so its list does not cover the next row. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '22rem' } }, node);
  const room = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '22rem', paddingBlockEnd: 'calc(var(--size-control-m) * 6)' } }, node);
  const PORTFOLIOS = ['Substations', 'Transmission', 'Distribution', 'Fleet', 'Facilities'];
  const sel = p => h(I.Select, Object.assign({ label: 'Portfolio', options: PORTFOLIOS }, p));
  return {
    name: 'Select',
    try: {
      render: () => wrap(sel({ description: 'Where the investment is planned and funded.', defaultValue: 'Substations' })),
      code: '<IFS.Select label="Portfolio" description="Where the investment is planned and funded." options={portfolios} defaultValue="Substations" />',
    },
    rows: {
      variants: [
        { name: 'Default', code: 'variant="default"', text: 'A field with its label above; pick one value from a list.', render: () => wrap(sel({ defaultValue: 'Substations' })) },
        { name: 'Quiet', code: 'variant="quiet"', text: 'Text-style trigger for toolbars and footers.', render: () => sel({ variant: 'quiet', label: 'Sort by', options: ['Newest first', 'Oldest first', 'Name'], defaultValue: 'Newest first' }) },
        { name: 'With icon', code: 'iconLeft="system-briefcase"', text: 'An icon at the start says what kind of value it holds.', render: () => wrap(sel({ iconLeft: 'system-briefcase', defaultValue: 'Fleet' })) },
        { name: 'Grouped list', code: "options={[{ title: 'Capital' }, …]}", text: 'Group titles, with a divider before each new group.', render: () => room(sel({ defaultOpen: true, label: 'Budget line', defaultValue: 'q3', options: [{ title: 'Capital' }, { value: 'q3', label: 'Q3 forecast' }, { value: 'q4', label: 'Q4 forecast' }, { title: 'Operating' }, { value: 'maint', label: 'Maintenance' }, { value: 'staff', label: 'Staffing' }] })) },
      ],
      sizes: [
        { name: 'M', code: 'size="m"', text: 'The default field height.', render: () => wrap(sel({ size: 'm', defaultValue: 'Substations' })) },
        { name: 'L', code: 'size="l"', text: 'A taller field for spacious page forms.', render: () => wrap(sel({ size: 'l', defaultValue: 'Substations' })) },
        { name: 'XL', code: 'size="xl"', text: 'The tallest; the label sits inside the field as a prefix.', render: () => wrap(sel({ size: 'xl', defaultValue: 'Substations' })) },
      ],
      states: [
        { name: 'Rest', text: 'Nothing picked; an empty Select shows no placeholder.', render: () => wrap(sel({})) },
        { name: 'Hover', code: 'state="hover"', text: 'The field darkens under the pointer.', render: () => wrap(sel({ state: 'hover' })) },
        { name: 'Focus', code: 'state="focus"', text: 'Keyboard focus shows the focus ring.', render: () => wrap(sel({ state: 'focus' })) },
        { name: 'Open', code: 'defaultOpen', text: 'The list under the field, the picked value checked.', render: () => room(sel({ defaultOpen: true, defaultValue: 'Transmission' })) },
        { name: 'Loading', code: 'loading', text: 'The loader shows while the options arrive.', render: () => wrap(sel({ loading: true })) },
        { name: 'Error', code: 'error="…"', text: 'The danger edge, icon and message together.', render: () => wrap(sel({ error: 'Choose a portfolio.' })) },
        { name: 'Warning', code: 'warning="…"', text: 'A triangle and message; saving is still allowed.', render: () => wrap(sel({ defaultValue: 'Fleet', warning: 'Fleet is over its FY27 budget. You can still save.' })) },
        { name: 'Read-only', code: 'readOnly', text: 'Can be read and copied, not changed.', render: () => wrap(sel({ readOnly: true, defaultValue: 'Substations' })) },
        { name: 'Disabled', code: 'disabled', text: 'Does not apply right now.', render: () => wrap(sel({ disabled: true })) },
        { name: 'Required', code: 'required', text: 'The asterisk after the label; a value must be picked.', render: () => wrap(sel({ required: true })) },
      ],
    },
  };
})();
