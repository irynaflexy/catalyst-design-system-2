/* Chip page spec (Dec 11): one real example in Try it; variants and states as named rows, as on Button. Chip has no size prop. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const chip = (p, label) => h(I.Chip, p, label);
  const FILTERS = ['Operations', 'FY27', 'Over $1M', 'In review', 'Technology', 'At risk'];
  return {
    name: 'Chip',
    try: {
      render: () => chip({ defaultSelected: true }, 'In review'),
      code: '<IFS.Chip defaultSelected>In review</IFS.Chip>',
    },
    rows: {
      variants: [
        { name: 'Selection', code: 'kind="selection"', text: 'A quick filter that toggles on and off. The default.', render: () => chip({}, 'In review') },
        { name: 'Input', code: 'kind="input" onRemove={…}', text: 'A value someone chose; its only action is remove.', render: () => chip({ kind: 'input', onRemove: () => {} }, 'Technology') },
        { name: 'Suggestion', code: 'kind="suggestion"', text: 'Runs once, such as a query to try; it has no on state.', render: () => chip({ kind: 'suggestion' }, 'Over budget') },
        { name: 'With icon', code: 'iconLeft="map-risk-wildfire"', text: 'An icon before the label.', render: () => chip({ iconLeft: 'map-risk-wildfire' }, 'Wildfire risk') },
        { name: 'With counter', code: 'counter={3}', text: 'How many items the filter matches.', render: () => chip({ counter: 3 }, 'Over budget') },
        { name: 'With indicator', code: 'indicator="warning"', text: 'A dot for something that needs a look.', render: () => chip({ indicator: 'warning' }, 'At risk') },
      ],
      states: [
        { name: 'Unselected', text: 'Off.', render: () => chip({}, 'In review') },
        { name: 'Selected', code: 'selected', text: 'On; the filter applies.', render: () => chip({ defaultSelected: true }, 'In review') },
        { name: 'Hover', code: 'state="hover"', text: 'The fill darkens under the pointer.', render: () => chip({ state: 'hover' }, 'In review') },
        { name: 'Pressed', code: 'state="pressed"', text: 'While held.', render: () => chip({ state: 'pressed' }, 'In review') },
        { name: 'Focus', code: 'state="focus"', text: 'Keyboard focus shows the focus ring.', render: () => chip({ state: 'focus' }, 'In review') },
        { name: 'Disabled', code: 'disabled', text: 'Shown but not changeable.', render: () => chip({ disabled: true }, 'In review') },
      ],
    },
    parts: {
      ChipRow: { code: '<IFS.ChipRow label="Project filters">…</IFS.ChipRow>', text: 'Quick filters on one line; the row scrolls sideways with a fade.', render: () => h('div', { style: { inlineSize: '100%', maxInlineSize: '22rem' } }, h(I.ChipRow, { label: 'Project filters' }, FILTERS.map((n, i) => h(I.Chip, { key: n, defaultSelected: i === 1 }, n)))) },
    },
  };
})();
