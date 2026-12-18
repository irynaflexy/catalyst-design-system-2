/* Search page spec (Dec 11): one real example in Try it; variants and states as named rows, as on Button.
   Search has no size prop (its width follows where it sits). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '22.5rem' } }, node);
  const panel = () => h(I.FilterPanel, { kind: 'categories', groups: [
    { id: 'g1', label: 'Group 1', options: [{ value: 'a', label: 'Option 1' }, { value: 'b', label: 'Option 2' }, { value: 'c', label: 'Option 3' }] },
    { id: 'g2', label: 'Group 2', options: [{ value: 'd', label: 'Option 4' }, { value: 'e', label: 'Option 5' }] }] });
  const s = p => wrap(h(I.Search, Object.assign({ placeholder: 'Search projects', style: { inlineSize: '100%' } }, p)));
  return {
    name: 'Search',
    try: {
      render: () => s({ filter: true, filterPanel: panel() }),
      code: '<IFS.Search placeholder="Search projects" filter filterPanel={<IFS.FilterPanel kind="categories" groups={…} />} />',
    },
    rows: {
      variants: [
        { name: 'Plain', code: 'placeholder="Search projects"', text: 'A keyword search; the placeholder names what it searches.', render: () => s({}) },
        { name: 'With filter', code: 'filter filterPanel={<IFS.FilterPanel … />}', text: 'The filter button at the end opens the filter panel, lined up with the button’s end.', render: () => s({ filter: true, filterPanel: panel() }) },
        { name: 'Filters open', code: 'filterOpen', text: 'The filter panel open under the button, aligned to the end of the field.', render: () => h('div', { style: { minBlockSize: '17rem', inlineSize: '100%' } }, s({ filter: true, filtersApplied: true, filterPanel: panel(), filterOpen: true, onFilterOpenChange: () => {} })) },
        { name: 'Filters applied', code: 'filtersApplied', text: 'A dot on the filter button while any filter is on.', render: () => s({ filter: true, filtersApplied: true }) },
        { name: 'With scope', code: 'scope="Documents"', text: 'Global Search only: the type pill at the start, removable.', render: () => s({ scope: 'Documents', placeholder: 'Search documents', onScopeRemove: () => {} }) },
      ],
      states: [
        { name: 'Rest', text: 'Empty, with its placeholder.', render: () => s({}) },
        { name: 'Hover', code: 'state="hover"', text: 'The field darkens under the pointer.', render: () => s({ state: 'hover' }) },
        { name: 'Focus', code: 'state="focus"', text: 'Focus shows the focus ring.', render: () => s({ state: 'focus' }) },
        { name: 'Filled', code: 'value', text: 'With text; the clear button shows, and Escape also clears.', render: () => s({ defaultValue: 'Fleet renewal' }) },
        { name: 'Disabled', code: 'disabled', text: 'Not available right now.', render: () => s({ disabled: true }) },
      ],
    },
    dd: [
      { kind: 'do', cap: 'A placeholder that names what it searches', why: 'People know what they will find (rule 8.46).', render: () => s({}) },
      { kind: 'dont', cap: 'A bare “Search”', why: 'It does not say what is searched.', render: () => s({ placeholder: 'Search' }) },
      { kind: 'do', cap: 'Applied filters behind the filter button', why: 'The dot says filters are on.', render: () => s({ filter: true, filtersApplied: true }) },
      { kind: 'dont', cap: 'Applied filters as chips', why: 'Applied filters never show as chips.', render: () => h('div', { style: { display: 'flex', flexDirection: 'column', gap: 'var(--space-200)', inlineSize: '100%', maxInlineSize: '22.5rem' } }, h(I.Search, { placeholder: 'Search projects', filter: true, style: { inlineSize: '100%' } }), h('div', { style: { display: 'flex', gap: 'var(--space-200)' } }, h(I.Chip, { kind: 'input', onRemove: () => {} }, 'Option 1'), h(I.Chip, { kind: 'input', onRemove: () => {} }, 'Option 2'))) },
    ],
    anatomy: {
    // Owner Dec 17 ("Yes, all inputs"): anatomy names the parts; error and warning looks stay in States
      render: () => s({ filter: true, tabIndex: -1 }),
      parts: [
        { selector: '.ifs-search', below: true },
        { selector: '.ifs-search > .ifs-icon' },
        { selector: '.ifs-search__input' },
        { selector: '.ifs-search .ifs-icon-button' },
      ],
    },
  };
})();
