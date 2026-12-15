/* Chip page spec (Dec 11): one real example in Try it; variants and states as named rows, as on Button. Chip has no size prop. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const chip = (p, label) => h(I.Chip, p, label);
  const FILTERS = ['North region', 'FY27', 'Over $1M', 'Under review', 'Grid reliability', 'Has risk'];
  return {
    name: 'Chip',
    try: {
      render: () => chip({ defaultSelected: true }, 'Under review'),
      code: '<IFS.Chip defaultSelected>Under review</IFS.Chip>',
    },
    rows: {
      variants: [
        { name: 'Selection', code: 'kind="selection"', text: 'A quick filter that toggles on and off. The default.', render: () => chip({}, 'Under review') },
        { name: 'Input', code: 'kind="input" onRemove={…}', text: 'A value someone chose; its only action is remove.', render: () => chip({ kind: 'input', onRemove: () => {} }, 'Assets') },
        { name: 'Suggestion', code: 'kind="suggestion"', text: 'Runs once, such as a query to try; it has no on state.', render: () => chip({ kind: 'suggestion' }, 'Replacement') },
        { name: 'With icon', code: 'iconLeft="map-risk-wildfire"', text: 'An icon before the label.', render: () => chip({ iconLeft: 'map-risk-wildfire' }, 'Wildfire risk') },
        { name: 'With counter', code: 'counter={3}', text: 'How many items the filter matches.', render: () => chip({ counter: 3 }, 'Over budget') },
        { name: 'With indicator', code: 'indicator="warning"', text: 'A dot for something that needs a look.', render: () => chip({ indicator: 'warning' }, 'Needs review') },
      ],
      states: [
        { name: 'Unselected', text: 'Off.', render: () => chip({}, 'Under review') },
        { name: 'Selected', code: 'selected', text: 'On; the filter applies.', render: () => chip({ defaultSelected: true }, 'Under review') },
        { name: 'Hover', code: 'state="hover"', text: 'The fill darkens under the pointer.', render: () => chip({ state: 'hover' }, 'Under review') },
        { name: 'Pressed', code: 'state="pressed"', text: 'While held.', render: () => chip({ state: 'pressed' }, 'Under review') },
        { name: 'Focus', code: 'state="focus"', text: 'Keyboard focus shows the focus ring.', render: () => chip({ state: 'focus' }, 'Under review') },
        { name: 'Disabled', code: 'disabled', text: 'Shown but not changeable.', render: () => chip({ disabled: true }, 'Under review') },
      ],
    },
    parts: {
      ChipRow: { code: '<IFS.ChipRow label="Map filters">…</IFS.ChipRow>', text: 'Quick filters on one line; the row scrolls sideways with a fade.', render: () => h('div', { style: { inlineSize: '100%', maxInlineSize: '22rem' } }, h(I.ChipRow, { label: 'Map filters' }, FILTERS.map((n, i) => h(I.Chip, { key: n, defaultSelected: i === 1 }, n)))) },
    },
  };
})();
