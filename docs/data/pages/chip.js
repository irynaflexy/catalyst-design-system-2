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
    dd: [
      { kind: 'do', cap: 'A badge for a read-only category', why: 'A badge only shows; it does nothing on click.', render: () => h(I.Badge, null, 'Category') },
      { kind: 'dont', cap: 'A chip for a read-only category', why: 'A chip looks clickable, so people click and nothing happens.', render: () => chip({}, 'Category') },
      { kind: 'do', cap: 'Applied filters behind the filter button', why: 'The dot says filters are on; the panel lists them.', render: () => h('div', { style: { inlineSize: '100%', maxInlineSize: '18rem' } }, h(I.Search, { placeholder: 'Search projects', filter: true, filtersApplied: true, style: { inlineSize: '100%' } })) },
      { kind: 'dont', cap: 'Applied filters as chips', why: 'Applied filters never show as chips.', render: () => h('div', { style: { display: 'flex', gap: 'var(--space-200)', flexWrap: 'wrap', justifyContent: 'center' } }, chip({ kind: 'input', onRemove: () => {} }, 'Option 1'), chip({ kind: 'input', onRemove: () => {} }, 'Option 2')) },
    ],
    live: {
      'chip-row': () => h('div', { style: { inlineSize: '100%', maxInlineSize: '22rem' } }, h(I.ChipRow, { label: 'Filters' }, ['Option 1', 'Option 2', 'Option 3', 'Option 4', 'Option 5', 'Option 6'].map((n, i) => h(I.Chip, { key: n, defaultSelected: i === 0 }, n)))),
    },
    anatomy: {
    // Owner Dec 17 ("Yes, all inputs"): anatomy names the parts; error and warning looks stay in States
      render: () => h('div', { style: { display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: 'var(--space-200)', rowGap: 'var(--space-800)' } }, chip({ indicator: 'warning', iconLeft: 'system-table', counter: 3, tabIndex: -1 }, 'Label'), chip({ kind: 'input', onRemove: () => {}, tabIndex: -1 }, 'Label')),
      parts: [
        { selector: '.ifs-chip', below: true },
        { selector: '.ifs-chip__indicator' },
        { selector: '.ifs-chip .ifs-icon', below: true },
        { selector: '.ifs-chip__label' },
        { selector: '.ifs-chip__count' },
        { selector: '.ifs-chip__remove', below: true },
      ],
    },
  };
})();
