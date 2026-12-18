/* Widget board page spec (Dec 11). Try it = one report section of widgets on the 3-column grid; rows (full width) = read-only.
   Real kit (IFS.*). Moving, resizing and undo work in Try it. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const text = t => h('p', { className: 't-body-l-regular', style: { margin: 0 } }, t);
  const DATA = [{ label: 'Operations', value: 38 }, { label: 'Technology', value: 31 }, { label: 'Facilities', value: 22 }];
  const WIDGETS = {
    reliability: { kind: 'text', title: 'Budget', render: () => text('Spend is on track with the Q3 budget.') },
    peer: { kind: 'text', title: 'Schedule', render: () => text('Two projects moved to Q4.') },
    risk: { kind: 'text', title: 'Risk note', render: () => text('Projects at risk are down from 5 to 3.') },
    exec: { kind: 'chart', title: 'Delivery by category', bare: true, render: () => h(I.BarChart, { data: DATA, valueLabel: 'Delivered %', format: v => v + '%', height: 160 }) },
  };
  const LAYOUT = { sections: [{ id: 'perf', title: 'Performance', rows: [{ id: 'r1', items: ['reliability', 'peer'], widths: null }, { id: 'r2', items: ['risk', 'exec'], widths: null }] }] };
  return {
    name: 'Widget board',
    rowsWide: true,
    try: {
      render: () => h('div', { style: { inlineSize: '100%' } }, h(I.WidgetBoard, { defaultValue: LAYOUT, widgets: WIDGETS })),
      code: '<IFS.WidgetBoard defaultValue={layout} widgets={widgets} onChange={…} />',
      wide: true,
    },
    rows: {
      variants: [
        { name: 'Read-only', code: 'editable={false}', text: 'A published board: no handles, drag marks or widget menus.', render: () => h('div', { style: { inlineSize: '100%' } }, h(I.WidgetBoard, { defaultValue: LAYOUT, widgets: WIDGETS, editable: false })) },
      ],
    },
  };
})();
