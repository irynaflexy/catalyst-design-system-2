/* DetailList page spec (Dec 17 checklist pass): read-only label / value rows. Every visual is the real kit (IFS.DetailList).
   The two-column layout starts at 600 of the list's own width (a container query): the wide pictures draw the list at 600 and
   show it smaller (zoom), so it fits the picture column. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const ITEMS = [
    { label: 'Project', value: 'Fleet renewal' },
    { label: 'Owner', value: 'Alex Kim' },
    { label: 'Status', value: h(I.Indicator, { type: 'success' }, 'Approved') },
    { label: 'Budget', value: '$4.2M' },
  ];
  const narrow = (items, extra) => h('div', { style: { inlineSize: '100%', maxInlineSize: '20rem' } }, h(I.DetailList, Object.assign({ items: items || ITEMS }, extra)));
  // 37.5rem = the 600 where the kit's container query switches to two columns (picture geometry)
  const wide = (items, z) => h('div', { style: { inlineSize: '37.5rem', zoom: z || 0.7 } }, h(I.DetailList, { items: items || ITEMS }));
  return {
    name: 'DetailList',
    try: {
      render: () => narrow(),
      code: '<IFS.DetailList items={[{ label: "Project", value: "Fleet renewal" }, { label: "Owner", value: "Alex Kim" }, …]} />',
    },
    rows: {
      variants: [
        { name: 'Stacked', code: 'under 600 wide', text: 'In a narrow panel or card each label sits over its value.', render: () => narrow() },
        { name: 'Two columns', code: '600 wide and up', text: 'Labels in one column, as wide as the longest label, then the values.', render: () => wide() },
      ],
      states: [
        { name: 'Every value filled', text: 'Each label with its value.', render: () => narrow(ITEMS.slice(0, 3)) },
        { name: 'No value', code: 'value={null}', text: 'An empty value shows “—”, read as “No value”.', render: () => narrow([ITEMS[0], { label: 'Owner', value: null }, { label: 'Start date', value: '' }]) },
      ],
    },
    anatomy: {
      render: () => wide([ITEMS[0], { label: 'Start date', value: null }], 1),
      parts: [
        { selector: '.ifs-detail-list__label', at: 'start' },
        { selector: '.ifs-detail-list__value', at: 'start' },
        { selector: '.ifs-detail-list__value:last-child', below: true, at: 'start' },
      ],
    },
    dd: [
      { kind: 'do', cap: 'A dash for a missing value', why: 'Leave the value empty and the list shows “—”, read as “No value”.', render: () => narrow([{ label: 'Owner', value: 'Alex Kim' }, { label: 'Start date', value: null }]) },
      { kind: 'dont', cap: '“N/A”, “None” or a blank', why: 'The product has one way to say a value is missing.', render: () => narrow([{ label: 'Owner', value: 'Alex Kim' }, { label: 'Start date', value: 'N/A' }]) },
      { kind: 'do', cap: 'Short labels, no colon', why: 'The layout already pairs each label with its value.', render: () => narrow([{ label: 'Owner', value: 'Alex Kim' }, { label: 'Budget', value: '$4.2M' }]) },
      { kind: 'dont', cap: 'Labels ending in a colon', why: 'A colon never ends a label.', render: () => narrow([{ label: 'Owner:', value: 'Alex Kim' }, { label: 'Budget:', value: '$4.2M' }]) },
    ],
  };
})();
