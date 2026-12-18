/* ContentCard page spec (Dec 11; page checklist Dec 17 night). Deprecated alias of Card (kind content); the page says so and points to Card.
   Every visual is the real kit. Neutral content: Project 1, Owner, Status, Budget. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '22rem' } }, node);
  const base = { title: 'Project 1', description: 'Owner · Status' };
  const card = p => wrap(h(I.Card, Object.assign({}, base, p)));
  return {
    name: 'ContentCard',
    try: {
      render: () => card({ meta: '$4.2M', onClick: noop }),
      code: '<IFS.Card title="Project 1" description="Owner · Status" meta="$4.2M" onClick={…} />',
    },
    anatomy: {
      render: () => h('div', { style: { inlineSize: '24rem' } }, h(I.Card, { title: 'Project 1', description: 'Owner · Status', meta: '$4.2M', avatar: { initials: 'AB' }, iconButton: { icon: 'system-settings', label: 'Settings' } })),
      parts: [
        { selector: '.ifs-content-card', below: true, at: 'start' },
        { selector: '.ifs-content-card .ifs-avatar' },
        { selector: '.ifs-content-card__title-text', at: 'start' },
        { selector: '.ifs-content-card__meta' },
        { selector: '.ifs-content-card__head .ifs-icon-button' },
        { selector: '.ifs-content-card__desc', at: 'start', below: true },
      ],
    },
    rows: {
      variants: [
        { name: 'Plain', code: 'title description', text: 'A title and one line of description.', render: () => card({}) },
        { name: 'With avatar', code: 'avatar={…}', text: 'A person or team, with their role.', render: () => wrap(h(I.Card, { avatar: { initials: 'AB', type: 'blue' }, title: 'Owner', description: 'Role' })) },
        { name: 'With control', code: 'control={<IFS.Checkbox />}', text: 'A checkbox, radio or switch to pick the card; the title names it.', render: () => card({ control: h(I.Checkbox, null) }) },
        { name: 'With buttons', code: 'tertiaryAction primaryAction', text: 'Up to two buttons at the bottom of the card.', render: () => card({ tertiaryAction: { children: 'Tertiary button' }, primaryAction: { children: 'Primary button' } }) },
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
