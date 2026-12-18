/* Search page spec (Dec 11): one real example in Try it; variants and states as named rows, as on Button.
   Search has no size prop (its width follows where it sits). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '22.5rem' } }, node);
  const s = p => wrap(h(I.Search, Object.assign({ placeholder: 'Search projects', style: { inlineSize: '100%' } }, p)));
  return {
    name: 'Search',
    try: {
      render: () => s({ filter: true }),
      code: '<IFS.Search placeholder="Search projects" filter onFilter={…} />',
    },
    rows: {
      variants: [
        { name: 'Plain', code: 'placeholder="Search projects"', text: 'A keyword search; the placeholder names what it searches.', render: () => s({}) },
        { name: 'With filter', code: 'filter', text: 'The filter button at the end opens the filters.', render: () => s({ filter: true }) },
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
  };
})();
