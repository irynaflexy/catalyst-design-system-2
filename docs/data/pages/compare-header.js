/* Compare header page spec (Dec 11). Try it = the "Compare to" bar above a compare view; rows = filled and empty. Real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const GROUPS = [
    { title: 'Group 1', items: [{ value: 'best', label: 'Option 1' }, { value: 'peer', label: 'Option 2' }] },
    { title: 'Group 2', items: [{ value: 'v3', label: 'Option 3', status: { type: 'archive', label: 'Archived' } }, { value: 'v2', label: 'Option 4', status: { type: 'archive', label: 'Archived' } }] },
  ];
  // Rows are full width (rowsWide): each panel is drawn at its real size.
  const Fit = ({ w, hgt, children }) => h('div', { style: { inlineSize: w + 'px', maxInlineSize: '100%', blockSize: hgt ? hgt + 'px' : undefined, flex: 'none', display: 'flex' } }, children);
  const full = node => h('div', { style: { inlineSize: '100%' } }, node);
  return {
    name: 'Compare header',
    rowsWide: true,
    try: {
      render: () => full(h(I.CompareHeader, { groups: GROUPS, defaultValue: 'best' })),
      code: '<IFS.CompareHeader groups={baselines} defaultValue="best" onChange={…} />',
      wide: true,
    },
    rows: {
      variants: [
        { name: 'Filled', code: 'defaultValue="best"', text: 'The view compares with the picked baseline.', render: () => full(h(I.CompareHeader, { groups: GROUPS, defaultValue: 'best' })) },
        { name: 'Empty', text: 'No baseline picked yet: the view shows the record alone.', render: () => full(h(I.CompareHeader, { groups: GROUPS })) },
      ],
    },
  };
})();
