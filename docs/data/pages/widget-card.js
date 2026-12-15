/* Widget card page spec (Dec 11). Try it = one entry in the Widgets drawer; rows = with a badge, and lifted while dragged. Real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '22rem' } }, node);
  const BASE = { title: 'Yearly investment forecast', previewTitle: 'Yearly investment forecast', description: 'Projected investment spend across fiscal years.', preview: 'strategic-objectives', onAdd: noop };
  return {
    name: 'Widget card',
    try: {
      render: () => wrap(h(I.WidgetCard, BASE)),
      code: '<IFS.WidgetCard title="Yearly investment forecast" previewTitle="Yearly investment forecast" description="Projected investment spend across fiscal years." preview="strategic-objectives" onAdd={…} />',
    },
    rows: {
      variants: [
        { name: 'With badge', code: "badge={{ children: 'New' }}", text: 'Marks a widget that is new or recommended.', render: () => wrap(h(I.WidgetCard, { ...BASE, title: 'Capex by quarter', previewTitle: 'Capex by quarter', description: 'Capital spend against plan for each quarter.', preview: 'investment-value', badge: { children: 'New' } })) },
      ],
      states: [
        { name: 'Rest', text: 'Add puts it on the board; the card can also be dragged there.', render: () => wrap(h(I.WidgetCard, { ...BASE, title: 'Value by measure', previewTitle: 'Value by measure', description: 'The investment’s value across its measures.', preview: 'portfolio' })) },
        { name: 'Dragging', code: 'state="drag"', text: 'Lifted under the pointer while it is dragged to the board.', render: () => wrap(h(I.WidgetCard, { ...BASE, title: 'Value by measure', previewTitle: 'Value by measure', description: 'The investment’s value across its measures.', preview: 'portfolio', state: 'drag' })) },
      ],
    },
  };
})();
