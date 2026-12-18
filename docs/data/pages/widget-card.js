/* Widget card page spec (Dec 11). Try it = one entry in the Widgets panel; rows = with a badge, and lifted while dragged. Real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '22rem' } }, node);
  const BASE = { title: 'Yearly budget forecast', previewTitle: 'Yearly budget forecast', description: 'Projected spend across fiscal years.', preview: 'strategic-objectives', onAdd: noop };
  return {
    name: 'Widget card',
    try: {
      render: () => wrap(h(I.WidgetCard, BASE)),
      code: '<IFS.WidgetCard title="Yearly budget forecast" previewTitle="Yearly budget forecast" description="Projected spend across fiscal years." preview="strategic-objectives" onAdd={…} />',
    },
    rows: {
      variants: [
        { name: 'With badge', code: "badge={{ children: 'New' }}", text: 'Marks a widget that is new or recommended.', render: () => wrap(h(I.WidgetCard, { ...BASE, title: 'Spend by quarter', previewTitle: 'Spend by quarter', description: 'Actual spend against budget for each quarter.', preview: 'investment-value', badge: { children: 'New' } })) },
      ],
      states: [
        { name: 'Rest', text: 'Add puts it on the board; the card can also be dragged there.', render: () => wrap(h(I.WidgetCard, { ...BASE, title: 'Cost by category', previewTitle: 'Cost by category', description: 'The project’s cost across its categories.', preview: 'portfolio' })) },
        { name: 'Dragging', code: 'state="drag"', text: 'Lifted under the pointer while it is dragged to the board.', render: () => wrap(h(I.WidgetCard, { ...BASE, title: 'Cost by category', previewTitle: 'Cost by category', description: 'The project’s cost across its categories.', preview: 'portfolio', state: 'drag' })) },
      ],
    },
  };
})();
