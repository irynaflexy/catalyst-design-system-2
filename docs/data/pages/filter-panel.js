/* FilterPanel page spec (Dec 11): the panel drawn open and inline. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const chips = l => l.map(v => ({ value: v, label: v }));
  function Fields() {
    const [val, setVal] = React.useState({});
    return h(I.FilterPanel, { kind: 'fields', width: 240, value: val, onChange: setVal }, (d, set) => h(React.Fragment, null,
      h(I.Select, { label: 'Owner', options: ['A. Singh', 'P. Nair', 'M. Rivera'], value: d.owner || null, onChange: x => set('owner', x) }),
      h(I.DatePicker, { label: 'Due date', value: d.due || null, onChange: x => set('due', x) })));
  }
  return {
    name: 'FilterPanel',
    try: {
      render: () => h(I.FilterPanel, { options: chips(['Open', 'In review', 'Approved']), defaultValue: ['Open'] }),
      code: '<IFS.FilterPanel options={[{ value: "Open", label: "Open" }, …]} defaultValue={["Open"]} />',
    },
    rows: {
      variants: [
        { name: 'Simple', code: 'kind="simple"', text: 'One list of chips; a pick applies at once. The default.', render: () => h(I.FilterPanel, { width: 240, options: chips(['Open', 'In review', 'Approved']), defaultValue: ['Open'] }) },
        { name: 'Categories', code: 'kind="categories"', text: 'Groups of chips that combine; Sort by orders and never counts.', render: () => h(I.FilterPanel, { kind: 'categories', width: 240, defaultValue: { status: ['Open'] }, groups: [
          { id: 'status', label: 'Status', options: chips(['Open', 'Approved']) },
          { id: 'sort', label: 'Sort by', kind: 'sort', multiple: false, defaultValue: 'Newest', options: chips(['Newest', 'Highest risk']) }] }) },
        { name: 'Fields', code: 'kind="fields"', text: 'Selects and dates; a pick applies, typing applies on Enter.', render: () => h(Fields) },
        { name: 'Column', code: 'kind="column"', text: 'The filter of one table column.', render: () => h(I.FilterPanel, { kind: 'column', title: 'Horizon', width: 240, options: chips(['Long', 'Mid', 'Short']), defaultValue: ['Long'] }) },
      ],
    },
  };
})();
