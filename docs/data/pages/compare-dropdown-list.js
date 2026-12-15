/* Compare dropdown list page spec (Dec 11). Try it = the open list of baselines; rows = its named states. Real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '20rem' } }, node);
  const GROUPS = [
    { title: 'Top benchmarks', items: [{ value: 'best', label: 'Best in class' }, { value: 'peer', label: 'Peer average' }] },
    { title: 'Versions', items: [{ value: 'v3', label: 'Version 3', status: { type: 'archive', label: 'Archived' } }, { value: 'v2', label: 'Version 2', status: { type: 'archive', label: 'Archived' } }] },
    { title: 'All frameworks', items: [{ value: 'fy27', label: 'FY27 Capital framework', status: { type: 'gray', label: 'Draft' }, badge: 'Shape' }] },
  ];
  const SHORT = GROUPS.slice(0, 2);
  const LOCKED = [GROUPS[0], { title: 'Versions', items: [GROUPS[1].items[0], { ...GROUPS[1].items[1], disabled: true }] }];
  const list = (p, groups = SHORT) => wrap(h(I.CompareDropdownList, { inline: true, groups, style: { inlineSize: '100%', minInlineSize: 0 }, ...p }));
  return {
    name: 'Compare dropdown list',
    try: {
      render: () => wrap(h(I.CompareDropdownList, { inline: true, groups: GROUPS, value: 'v3' })),
      code: '<IFS.CompareDropdownList inline groups={baselines} value="v3" />',
    },
    rows: {
      states: [
        { name: 'Rest', text: 'Grouped baselines, nothing picked yet.', render: () => list({}) },
        { name: 'Selected', code: 'value="best"', text: 'The baseline in use is marked.', render: () => list({ value: 'best' }) },
        { name: 'Highlighted', code: 'activeValue="peer"', text: 'The row under the pointer or the arrow keys.', render: () => list({ value: 'best', activeValue: 'peer' }) },
        { name: 'Disabled option', code: 'items: [{ disabled: true }]', text: 'A baseline that can’t be compared with right now.', render: () => list({}, LOCKED) },
      ],
    },
  };
})();
