/* Widget board page spec (Dec 11). Try it = one report section of widgets on the 3-column grid; rows (full width) = read-only.
   Real kit (IFS.*). Moving, resizing and undo work in Try it. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const text = t => h('p', { className: 't-body-l-regular', style: { margin: 0 } }, t);
  const DATA = [{ label: 'Reliability', value: 38 }, { label: 'Safety', value: 31 }, { label: 'Environment', value: 22 }];
  const WIDGETS = {
    reliability: { kind: 'text', title: 'Reliability', render: () => text('Reliability gained 5 points of value share this quarter.') },
    peer: { kind: 'text', title: 'Peer position', render: () => text('Top quartile on reliability value per dollar.') },
    risk: { kind: 'text', title: 'Risk note', render: () => text('Retained risk is down $0.4M.') },
    exec: { kind: 'chart', title: 'Execution by objective', bare: true, render: () => h(I.BarChart, { data: DATA, valueLabel: 'Executing %', format: v => v + '%', height: 160 }) },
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
