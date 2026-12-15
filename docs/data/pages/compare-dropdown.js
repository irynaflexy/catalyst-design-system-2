/* Compare dropdown page spec (Dec 11). Try it = one dropdown with a baseline picked; rows = filled, empty, open, disabled. Real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const GROUPS = [
    { title: 'Top benchmarks', items: [{ value: 'best', label: 'Best in class' }, { value: 'peer', label: 'Peer average' }] },
    { title: 'Versions', items: [{ value: 'v3', label: 'Version 3', status: { type: 'archive', label: 'Archived' } }, { value: 'v2', label: 'Version 2', status: { type: 'archive', label: 'Archived' } }] },
  ];
  const box = (node, tall) => h('div', { style: { inlineSize: '100%', maxInlineSize: '15rem', minBlockSize: tall ? '22rem' : undefined, alignSelf: 'flex-start' } }, node);
  const dd = (p, tall) => box(h(I.CompareDropdown, { groups: GROUPS, width: 240, ...p }), tall);
  return {
    name: 'Compare dropdown',
    try: {
      render: () => h(I.CompareDropdown, { groups: GROUPS, defaultValue: 'peer' }),
      code: '<IFS.CompareDropdown groups={baselines} defaultValue="peer" onChange={…} />',
    },
    rows: {
      variants: [
        { name: 'Filled', code: 'defaultValue="v3"', text: 'A baseline is picked; ✕ clears it.', render: () => dd({ defaultValue: 'v3' }) },
        { name: 'Empty', text: 'Nothing picked yet: only the caret shows.', render: () => dd({}) },
      ],
      states: [
        { name: 'Open', code: 'defaultOpen', text: 'The list of baselines drops down under the field.', render: () => dd({ defaultValue: 'best', defaultOpen: true }, true) },
        { name: 'Disabled', code: 'disabled', text: 'Shown but not changeable, such as while the view loads.', render: () => dd({ defaultValue: 'v3', disabled: true }) },
      ],
    },
  };
})();
