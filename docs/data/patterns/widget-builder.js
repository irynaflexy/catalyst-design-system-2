/* Widget builder pattern showcase (Dec 17, owner): every part of the widget builder on its own, with no app around it. Generic
   content (an investment-planning app: projects, budgets, spend), part names for controls. Every visual is the real kit (IFS.*);
   drawn by assets/component-page.js. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  const full = node => h('div', { style: { inlineSize: '100%' } }, node);
  const max = (node, w) => h('div', { style: { inlineSize: '100%', maxInlineSize: w } }, node);
  const line = (...kids) => h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: 'var(--space-400)', inlineSize: '100%' } }, ...kids);
  const col = (w, node) => h('div', { style: { inlineSize: w, maxInlineSize: '100%' } }, node);
  const text = t => h('p', { className: 't-body-l-regular', style: { margin: 0 } }, t);
  const MENU = [{ label: 'Remove', icon: 'system-trash-delete', onClick: noop }];
  const money = v => I.format.money(v, { unit: 'M' });
  const SPEND = [{ label: 'Q1', value: 1.6e6 }, { label: 'Q2', value: 1.4e6 }, { label: 'Q3', value: 2.2e6 }, { label: 'Q4', value: 1.5e6 }];
  const CAT = [{ label: 'Operations', value: 38 }, { label: 'Technology', value: 31 }, { label: 'Facilities', value: 22 }];
  const frame = (p, body) => h(I.WidgetFrame, Object.assign({ title: 'Budget', menu: MENU }, p), body || text('Spend is on track with the Q3 budget.'));

  const WIDGETS = {
    metrics: { kind: 'metrics', title: 'Metrics', render: () => h(I.Card, { kind: 'stat', cards: [
      { title: 'Total budget', value: '$28.4M', description: 'FY27', descriptionPosition: 'inline' },
      { title: 'Spent to date', value: '$12.1M', description: '43%', descriptionPosition: 'inline' },
      { title: 'Projects', value: '21', description: '3 at risk', descriptionPosition: 'inline' }] }) },
    budget: { kind: 'text', title: 'Budget', render: () => text('Spend is on track with the Q3 budget.') },
    schedule: { kind: 'text', title: 'Schedule', render: () => text('Two projects moved to Q4.') },
    risk: { kind: 'text', title: 'Risk note', render: () => text('Projects at risk are down from 5 to 3.') },
    delivery: { kind: 'chart', title: 'Delivery by category', bare: true, render: () => h(I.BarChart, { data: CAT, valueLabel: 'Delivered %', format: v => v + '%', height: 160 }) },
    spend: { kind: 'chart', title: 'Spend by quarter', bare: true, render: () => h(I.ColumnChart, { data: SPEND, valueLabel: 'Spend', format: money, height: 160 }) },
    outlook: { kind: 'text', title: 'Spend outlook', render: () => text('Spend is on the $28M budget; two projects moved to next year.') },
  };
  const DASH = { sections: [{ id: 'd', rows: [{ id: 'r0', items: ['metrics'], widths: null }, { id: 'r1', items: ['budget', 'schedule', 'risk'], widths: null }, { id: 'r2', items: ['spend'], widths: null }] }] };
  const REPORT = { sections: [
    { id: 's1', title: 'Group 1', rows: [{ id: 'a1', items: ['budget', 'schedule'], widths: null }, { id: 'a2', items: ['risk', 'delivery'], widths: null }] },
    { id: 's2', title: 'Group 2', rows: [{ id: 'b1', items: ['outlook'], widths: null }, { id: 'b2', items: ['spend'], widths: null }] },
  ] };
  const ITEMS = [
    { id: 'w1', title: 'Spend by quarter', description: 'Spend in each quarter of the year.', preview: 'strategic-objectives' },
    { id: 'w2', title: 'Budget by category', description: 'How the budget splits across categories.', preview: 'framework-coverage' },
    { id: 'w3', title: 'Projects by status', description: 'How many projects are at each status.', preview: 'portfolio' },
  ];
  const CARD = { title: 'Spend by quarter', previewTitle: 'Spend by quarter', description: 'Actual spend against budget for each quarter.', preview: 'strategic-objectives', onAdd: noop };

  // WidgetsDrawer passes no preview title, so its previews show the kit's default (product-specific) headings. The row draws what
  // WidgetsDrawer is made of instead (inline Drawer, search, one WidgetCard per widget) with generic preview titles.
  function Drawer() {
    const [q, setQ] = React.useState('');
    const list = ITEMS.filter(i => (i.title + ' ' + i.description).toLowerCase().includes(q.trim().toLowerCase()));
    return h(I.Drawer, { inline: true, open: true, title: 'Widgets', onOpenChange: noop, collapsible: false, className: 'wb-drawer' },
      h('p', { className: 'wb-drawer__desc' }, 'Add or drag widgets to the board.'),
      h(I.Search, { placeholder: 'Search widgets', value: q, onChange: setQ, className: 'wb-drawer__search' }),
      h('div', { className: 'wb-drawer__list' }, list.map(i => h(I.WidgetCard, { key: i.id, title: i.title, previewTitle: i.title, description: i.description, preview: i.preview, onAdd: noop }))));
  }

  return {
    name: 'Widget builder',
    rowsWide: true,
    rows: {
      types: [
        { name: 'Widget', code: '<IFS.WidgetFrame title="Budget" menu={[…]}>…</IFS.WidgetFrame>  ·  state="hover"',
          text: 'The frame every widget sits in: title and body; on hover or focus the drag handle, Edit with Cooper and the menu show.',
          render: () => line(col('22rem', frame({})), col('22rem', frame({ state: 'hover' }))) },
        { name: 'Chart widget', code: '<IFS.WidgetFrame title="Spend by quarter" bare><IFS.ColumnChart … /></IFS.WidgetFrame>',
          text: 'A kit chart in the frame; it brings its own padding. Alone in a row, a chart is always the full width.',
          render: () => max(frame({ title: 'Spend by quarter', bare: true }, h(I.ColumnChart, { data: SPEND, valueLabel: 'Spend', format: money, height: 180 })), '36rem') },
        { name: 'Changed by Cooper', code: 'cooper={changeCount}',
          text: 'After Cooper changes a widget, the Cooper ring shows for 5 seconds, then fades.',
          render: () => max(frame({ title: 'Spend outlook', cooper: 1 }, text('Cooper split spend into capital and operating cost.')), '22rem') },
        { name: 'Moving a widget', code: 'state="drag"  ·  state="ghost"  ·  <IFS.WidgetViewChangePosition title="…" />',
          text: 'While a widget moves: the lifted card under the pointer, its faded place, and the chip it folds into.',
          render: () => line(col('18rem', frame({ state: 'drag' })), col('18rem', frame({ state: 'ghost' })), h(I.WidgetViewChangePosition, { title: 'Budget' })) },
        { name: 'Resize and drop marks', code: '<IFS.ResizeHandle arrows="both" />  ·  <IFS.DropIndicator orientation="vertical" />  ·  <IFS.DropZone text />',
          text: 'The edge handle that resizes a widget, the line where a dragged widget will land, and the drop zone that opens after a moment.',
          render: () => h('div', { style: { display: 'flex', flexDirection: 'column', gap: 'var(--space-400)', inlineSize: '100%' } },
            line(h(I.ResizeHandle, { arrows: 'both' }), h(I.ResizeHandle, { arrows: 'right' }), h(I.ResizeHandle, { arrows: 'left' }), h(I.DropIndicator, { orientation: 'vertical', style: { blockSize: '4rem' } })),
            h(I.DropIndicator, { style: { inlineSize: '100%' } }),
            h('div', { style: { blockSize: '6rem', display: 'flex' } }, h(I.DropZone, { text: true, style: { flex: 1 } }))) },
        { name: 'Dashboard', code: '<IFS.WidgetBoard defaultValue={layout} widgets={widgets} onChange={…} />',
          text: 'One untitled section on a 3-column grid, in rows of 1 to 3, under a full-width row of stat cards. Drag, resize and the menu work here.',
          render: () => full(h(I.WidgetBoard, { defaultValue: DASH, widgets: WIDGETS })) },
        { name: 'Report', code: 'layout = { sections: [{ title: "Group 1", rows }, { title: "Group 2", rows }] }',
          text: 'Titled sections of widgets; widgets can move between sections.',
          render: () => full(h(I.WidgetBoard, { defaultValue: REPORT, widgets: WIDGETS })) },
        { name: 'Read-only board', code: 'editable={false}',
          text: 'A published board: no handles, drag marks or widget menus.',
          render: () => full(h(I.WidgetBoard, { defaultValue: DASH, widgets: WIDGETS, editable: false })) },
        { name: 'Widget cards', code: '<IFS.WidgetCard title="…" description="…" preview="…" onAdd={…} />  ·  <IFS.PreviewWidgetCard type="…" />',
          text: 'One entry per widget people can add, with a preview of its chart; Add puts it on the board, or drag it there.',
          render: () => line(col('20rem', h(I.WidgetCard, CARD)), col('20rem', h(I.WidgetCard, Object.assign({}, CARD, { title: 'Budget by category', previewTitle: 'Budget by category', description: 'How the budget splits across categories.', preview: 'framework-coverage', badge: { children: 'New' } }))),
            col('16rem', h(I.PreviewWidgetCard, { type: 'investment-value', title: 'Budget by project' }))) },
        { name: 'Widgets drawer', code: '<IFS.WidgetsDrawer open onOpenChange={…} items={widgets} onAdd={…} onGrab={…} />\n// drawn here as its parts: <IFS.Drawer inline title="Widgets"><IFS.Search /><IFS.WidgetCard previewTitle="…" />…</IFS.Drawer>',
          text: 'The Widgets button opens the drawer: search and the widgets that can be added. It steps aside while a card is dragged.',
          render: () => h('div', { style: { blockSize: '36rem', display: 'flex' } }, h(Drawer)) },
      ],
    },
  };
})();
