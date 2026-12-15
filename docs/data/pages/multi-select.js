/* MultiSelect page spec (Dec 11): one real example in Try it; variants, sizes and states as named rows, as on Button.
   Open rows keep room under the field so the list does not cover the next row. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '22rem' } }, node);
  const room = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '22rem', paddingBlockEnd: 'calc(var(--size-control-m) * 7)' } }, node);
  const REGIONS = ['North region', 'South region', 'East region', 'West region', 'Coastal region', 'Mountain region', 'Central region'];
  const ms = p => h(I.MultiSelect, Object.assign({ label: 'Regions', options: REGIONS }, p));
  const TWO = ['North region', 'Coastal region'];
  return {
    name: 'MultiSelect',
    try: {
      render: () => wrap(ms({ description: 'The investment shows in each region’s plan.', defaultValue: TWO })),
      code: '<IFS.MultiSelect label="Regions" description="The investment shows in each region’s plan." options={regions} defaultValue={["North region", "Coastal region"]} />',
    },
    rows: {
      variants: [
        { name: 'Default', code: 'variant="default"', text: 'Picks show as tags in the field; past the room, “+N”.', render: () => wrap(ms({ defaultValue: ['North region', 'South region', 'East region', 'West region', 'Coastal region', 'Central region'] })) },
        { name: 'Searchable', code: 'searchable', text: 'Type in the field to narrow a long list.', render: () => wrap(ms({ searchable: true, defaultValue: TWO })) },
        { name: 'Quiet', code: 'variant="quiet"', text: 'Text-style trigger for toolbars; shows “N selected”.', render: () => ms({ variant: 'quiet', defaultValue: TWO }) },
      ],
      sizes: [
        { name: 'M', code: 'size="m"', text: 'The default field height.', render: () => wrap(ms({ size: 'm', defaultValue: TWO })) },
        { name: 'L', code: 'size="l"', text: 'A taller field for spacious page forms.', render: () => wrap(ms({ size: 'l', defaultValue: TWO })) },
        { name: 'XL', code: 'size="xl"', text: 'The tallest; the label sits inside the field as a prefix.', render: () => wrap(ms({ size: 'xl', defaultValue: TWO })) },
      ],
      states: [
        { name: 'Rest', text: 'Nothing picked yet.', render: () => wrap(ms({})) },
        { name: 'Hover', code: 'state="hover"', text: 'The field darkens under the pointer.', render: () => wrap(ms({ state: 'hover' })) },
        { name: 'Focus', code: 'state="focus"', text: 'Keyboard focus shows the focus ring.', render: () => wrap(ms({ state: 'focus' })) },
        { name: 'Open', code: 'defaultOpen', text: 'Picks first under “Selected”, then the rest; it stays open while you pick.', render: () => room(ms({ defaultOpen: true, defaultValue: TWO })) },
        { name: 'Loading', code: 'loading', text: 'The loader shows while the options arrive.', render: () => wrap(ms({ loading: true, defaultValue: TWO })) },
        { name: 'Error', code: 'error="…"', text: 'The danger edge, icon and message together.', render: () => wrap(ms({ error: 'Choose at least one region.' })) },
        { name: 'Read-only', code: 'readOnly', text: 'Can be read, not changed.', render: () => wrap(ms({ readOnly: true, defaultValue: TWO })) },
        { name: 'Disabled', code: 'disabled', text: 'Does not apply right now.', render: () => wrap(ms({ disabled: true })) },
        { name: 'Required', code: 'required', text: 'The asterisk after the label; at least one must be picked.', render: () => wrap(ms({ required: true })) },
      ],
    },
  };
})();
