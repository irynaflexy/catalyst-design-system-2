/* FilterPanel page spec (Dec 11): the panel drawn open and inline. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const chips = l => l.map(v => ({ value: v, label: v }));
  function Fields() {
    const [val, setVal] = React.useState({});
    return h(I.FilterPanel, { kind: 'fields', width: 240, value: val, onChange: setVal }, (d, set) => h(React.Fragment, null,
      h(I.Select, { label: 'Owner', options: ['Option 1', 'Option 2', 'Option 3'], value: d.owner || null, onChange: x => set('owner', x) }),
      h(I.DatePicker, { label: 'Due date', value: d.due || null, onChange: x => set('due', x) })));
  }
  return {
    name: 'FilterPanel',
    try: {
      render: () => h(I.FilterPanel, { options: chips(['Option 1', 'Option 2', 'Option 3']), defaultValue: ['Option 1'] }),
      code: '<IFS.FilterPanel options={[{ value: "Option 1", label: "Option 1" }, …]} defaultValue={["Option 1"]} />',
    },
    rows: {
      variants: [
        { name: 'Simple', code: 'kind="simple"', text: 'One list of chips; a pick applies at once. The default.', render: () => h(I.FilterPanel, { width: 240, options: chips(['Option 1', 'Option 2', 'Option 3']), defaultValue: ['Option 1'] }) },
        { name: 'Categories', code: 'kind="categories"', text: 'Groups of chips that combine; Sort by orders and never counts.', render: () => h(I.FilterPanel, { kind: 'categories', width: 240, defaultValue: { status: ['Option 1'] }, groups: [
          { id: 'status', label: 'Status', options: chips(['Option 1', 'Option 2']) },
          { id: 'sort', label: 'Sort by', kind: 'sort', multiple: false, defaultValue: 'Option 1', options: chips(['Option 1', 'Option 2']) }] }) },
        { name: 'Fields', code: 'kind="fields"', text: 'Selects and dates; a pick applies, typing applies on Enter.', render: () => h(Fields) },
        { name: 'Column', code: 'kind="column"', text: 'The filter of one table column.', render: () => h(I.FilterPanel, { kind: 'column', title: 'Priority', width: 240, options: chips(['Option 1', 'Option 2', 'Option 3']), defaultValue: ['Option 1'] }) },
      ],
    },
  };
})();
