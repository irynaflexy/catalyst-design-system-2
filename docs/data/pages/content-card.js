/* ContentCard page spec (Dec 11). The general card: a title and description, with optional avatar, control, icons, slots and buttons. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '22rem' } }, node);
  const base = { title: 'Substation upgrade', description: 'Replaces two transformers at the north yard.' };
  const card = p => wrap(h(I.Card, Object.assign({}, base, p)));
  return {
    name: 'ContentCard',
    try: {
      render: () => card({ meta: '$4.2M', iconRight: 'arrow-right', onClick: noop }),
      code: '<IFS.Card title="Substation upgrade" description="Replaces two transformers at the north yard." meta="$4.2M" iconRight="arrow-right" onClick={…} />',
    },
    rows: {
      variants: [
        { name: 'Plain', code: 'title description', text: 'A title and one line of description.', render: () => card({}) },
        { name: 'With avatar', code: 'avatar={…}', text: 'A person or team, with their role.', render: () => wrap(h(I.Card, { avatar: { name: 'Alex Lee', type: 'blue' }, title: 'Alex Lee', description: 'Asset manager' })) },
        { name: 'With control', code: 'control={<IFS.Checkbox />}', text: 'A checkbox, radio or switch to pick the card; the title names it.', render: () => card({ control: h(I.Checkbox, null) }) },
        { name: 'With buttons', code: 'tertiaryAction primaryAction', text: 'Up to two buttons at the bottom of the card.', render: () => card({ tertiaryAction: { children: 'Details' }, primaryAction: { children: 'Select' } }) },
        { name: 'With icon', code: 'iconLeft', text: 'An icon before the title.', render: () => card({ iconLeft: 'system-briefcase' }) },
      ],
      sizes: [
        { name: 'M', code: 'size="m"', text: 'The default.', render: () => card({ size: 'm' }) },
        { name: 'S', code: 'size="s"', text: 'Tighter, for dense lists and side panels.', render: () => card({ size: 's' }) },
      ],
      states: [
        { name: 'Rest', code: '', text: 'Ready to open.', render: () => card({}) },
        { name: 'Hover', code: 'state="hover"', text: 'Under the pointer.', render: () => card({ state: 'hover' }) },
        { name: 'Pressed', code: 'state="pressed"', text: 'While held.', render: () => card({ state: 'pressed' }) },
        { name: 'Focus', code: 'state="focus"', text: 'Keyboard focus shows the focus ring.', render: () => card({ state: 'focus' }) },
        { name: 'Selected', code: 'selected', text: 'The picked card.', render: () => card({ selected: true }) },
        { name: 'Cooper', code: 'cooper', text: 'Cooper suggests this card.', render: () => card({ cooper: true }) },
        { name: 'Dragging', code: 'state="drag"', text: 'While it is moved.', render: () => card({ state: 'drag' }) },
        { name: 'Loading', code: 'loading', text: 'A skeleton while the content loads.', render: () => card({ loading: true }) },
      ],
    },
  };
})();
