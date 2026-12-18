/* Widget builder pattern page (Dec 17 night: the component page layout, cooper.js is the model).
   - rows (variants / states): every part on its own, drawn live with the real kit by assets/component-page.js. Generic content
     (an investment-planning app: projects, budgets, spend), part names for controls.
   - page: the words of the page (read by tools/gen-pages.mjs) plus the anatomy and do / don't pictures (pattern-page.js).
     Catalyst content only in inContext (real screens from the prototype). */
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

  // The Widgets panel is a docked panel (the board reflows beside it). WidgetsPanel passes no preview title, so its previews show the kit's
  // default (product-specific) headings; the row draws what it is made of instead (Panel, search, one WidgetCard per widget) with generic titles.
  function WidgetsPanelParts() {
    const [q, setQ] = React.useState('');
    const list = ITEMS.filter(i => (i.title + ' ' + i.description).toLowerCase().includes(q.trim().toLowerCase()));
    return h(I.Panel, { title: 'Widgets', showEvidence: false, onClose: noop, className: 'wb-drawer' },
      h('p', { className: 'wb-drawer__desc' }, 'Add or drag widgets to the board.'),
      h(I.Search, { placeholder: 'Search widgets', value: q, onChange: setQ, className: 'wb-drawer__search' }),
      h('div', { className: 'wb-drawer__list' }, list.map(i => h(I.WidgetCard, { key: i.id, title: i.title, previewTitle: i.title, description: i.description, preview: i.preview, onAdd: noop }))));
  }

  // Anatomy: the Widgets button over a small board (stat cards, a text widget and a chart widget).
  const ANAT = { sections: [{ id: 'd', rows: [{ id: 'r0', items: ['metrics'], widths: null }, { id: 'r1', items: ['budget', 'schedule'], widths: null }, { id: 'r2', items: ['spend'], widths: null }] }] };
  const anatomy = () => h('div', { 'data-anat': '', style: { display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 'var(--space-300)', marginInlineStart: 'var(--space-700)', inlineSize: 'calc(100% - var(--space-700))', minInlineSize: '44rem' } },
    h(I.Button, { key: 'b', type: 'secondary', size: 'm', onClick: noop }, 'Widgets'),
    h('div', { key: 'w', style: { inlineSize: '100%' } }, h(I.WidgetBoard, { defaultValue: ANAT, widgets: WIDGETS })));

  const PAGE = {
    overview: 'Dashboards and reports that people build from widgets: add, move, resize, remove and change widgets while the page is in Draft. Everyone sees the same layout.',
    when: [
      'People put together their own view of a record or a period: an overview, a report.',
      'The layout is shared: everyone sees the same widgets in the same places.',
      'People want Cooper to change a widget for them: a chart type, the data, the period.',
    ],
    whenNot: [
      'A fixed page nobody arranges: use a page with cards.',
      'A single chart: use the chart card.',
      'A free board where items go anywhere: use [Canvas](canvas.html).',
    ],
    variantsIntro: 'The widget, the two kinds of board, and the Widgets panel people add from.',
    statesIntro: 'What a widget shows while Cooper changes it or people move it, and a published board.',
    states: [
      '**Empty board:** a first-run message with Add widgets.',
      '**Widget loading:** a skeleton the height of the widget; the row keeps its height.',
      '**Widget error:** “This chart didn’t load” with Try again, inside the widget only; the rest of the board works.',
      '**Blocked drop:** a tooltip says why (“Row is full: 3 widgets at most”).',
    ],
    anatomy: {
      render: anatomy,
      wide: true,
      edge: '[data-anat]',
      marks: ['[data-anat] > .ifs-button', '.wb-row', '.wb-frame__header', '.wb-frame__body', '.wb-frame--bare'],
      parts: [
        { name: 'Widgets button', text: 'Only in Draft: opens the Widgets panel.' },
        { name: 'Stat cards', text: 'One to three, always the full width; no frame, no drag or resize.' },
        { name: 'Widget header', text: 'The title, in sentence case. On hover or focus in Draft: the drag handle, Edit with Cooper and ⋯.' },
        { name: 'Body', text: 'A kit chart, table, text or key–value list.' },
        { name: 'Chart widget', text: 'A kit chart straight in the frame. Alone in a row it takes the full width.' },
      ],
    },
    steps: [
      '**Add.** Widgets › Add puts the widget in a new row at the end; or drag its card onto the board, where a line shows the place.',
      '**Move.** Drag a widget by its header, or ⋯ › Move from the keyboard. A line between rows makes a new row; a line beside a widget joins that row. Esc cancels.',
      '**Resize.** Drag the edge, or ⋯ › Resize S / M / L. Widths are 1/3, 1/2, 2/3 and 3/3; the last widget fills the row.',
      '**Remove.** ⋯ › Remove. No confirmation: a snackbar offers Undo and the widget goes back to the panel.',
      '**Change with Cooper.** Edit with Cooper opens the chat on that widget. Cooper applies the change asked for, says so in one line, and a snackbar offers Undo; the widget shows the Cooper ring for 5 seconds.',
      '**Publish.** Publish makes the board read-only for everyone; Create draft makes it editable again.',
    ],
    dd: [
      { kind: 'do', cap: 'Remove and move widgets straight away, with Undo.', why: 'It is quick, and a mistake is one click to fix.' },
      { kind: 'dont', cap: 'Ask “Remove this widget?”.', why: 'A question on every change slows people down.' },
      { kind: 'do', cap: 'Apply the change people asked Cooper for, and mark the widget it changed.', why: 'People see what changed and can undo it.',
        render: () => max(frame({ title: 'Spend outlook', cooper: 1 }, text('Cooper split spend into capital and operating cost.')), '20rem') },
      { kind: 'dont', cap: 'Let Cooper change other widgets than the one it was opened on.', why: 'People lose track of what changed.' },
      { kind: 'do', cap: 'Put a chart straight in the widget.', why: 'The widget is already the card.',
        render: () => max(frame({ title: 'Spend by quarter', bare: true }, h(I.ColumnChart, { data: SPEND, valueLabel: 'Spend', format: money, height: 140 })), '20rem') },
      { kind: 'dont', cap: 'Put a chart card inside a widget.', why: 'A card in a card doubles the frame (rule 10.14).' },
      { kind: 'do', cap: 'Keep widths to 1/3, 1/2, 2/3 and 3/3.', why: 'Rows line up across the board.' },
      { kind: 'dont', cap: 'Add free widths or hand-set heights.', why: 'The board stops lining up.' },
    ],
    writing: [
      'Widget titles name what they show: “Spend by quarter”. Sentence case.',
      'Snackbars after your own action: one line, past tense, object first: “Spend by quarter” widget removed.',
      'Blocked drops say why: “Row is full: 3 widgets at most”, “Metrics take the whole row”.',
      'Cooper’s line after a change says what changed and that Undo is in the snackbar.',
    ],
    placement: [
      'The page title and the Widgets button sit above the board; the button only shows in Draft.',
      'The board is a 3-column grid with rows of 1 to 3 widgets; widgets in a row are as tall as the tallest.',
      'The Widgets panel is a docked panel at the end, 380 wide: the board reflows beside it. One end panel at a time.',
      'A report adds titled sections, with a side nav that jumps to each.',
      '**Narrow screens:** below about 900 the widgets squeeze; below 1024 the panel opens over the content.',
    ],
    inContext: [
      { id: 'dashboard', view: 'dashboard', title: 'A dashboard in Draft', cap: 'Stat cards on top, then rows of widgets on the 3-column grid.', alt: 'A dashboard in Catalyst in Draft: stat cards across the top and rows of text and chart widgets below.' },
      { id: 'panel', view: 'dashboard', title: 'Adding a widget', cap: 'The Widgets panel docks at the end and the board reflows beside it.', alt: 'The same dashboard with the Widgets panel open on the end side, listing widgets to add.',
        run: "const b = [...document.querySelectorAll('button')].find(x => x.textContent.trim() === 'Widgets'); b && b.click(); await new Promise(r => setTimeout(r, 1500));" },
      { id: 'report', view: 'report', title: 'A report', cap: 'Titled sections, with a side nav that jumps to each.', alt: 'A report in Catalyst with titled sections of widgets and a side nav.' },
      { id: 'empty', view: 'empty', title: 'A new board', cap: 'The first-run message with Add widgets.', alt: 'An empty board in Catalyst with a first-run message and an Add widgets button.' },
    ],
    related: {
      patterns: ['activity', 'cooper', 'documents', 'canvas'],
      components: ['WidgetBoard', 'WidgetFrame', 'WidgetsPanel', 'WidgetCard', 'PreviewWidgetCard', 'WidgetViewChangePosition', 'ResizeHandle', 'DropIndicator', 'DropZone', 'Card', 'EntityHeader'],
      later: ['Manual widget settings', 'Dashboard filters and time range', 'Full-screen widget', 'Drill-down', 'Personal and shared dashboards', 'Export as PDF or PNG'],
    },
    a11y: [
      'Every drag has a keyboard route: ⋯ › Move and ⋯ › Resize S / M / L. The result is announced.',
      'Add in the Widgets panel is the keyboard way to add a widget.',
      '✕ closes the panel; Esc cancels a drag or a resize.',
      'Charts carry value labels, so colour is never the only signal.',
      'Known gaps: ⋯ shows only on hover, and focus doesn’t move into the panel when it opens.',
    ],
  };

  return {
    name: 'Widget builder',
    rowsWide: true,
    rows: {
      variants: [
        { name: 'Widget', code: '<IFS.WidgetFrame title="Budget" menu={[…]}>…</IFS.WidgetFrame>  ·  state="hover"',
          text: 'The frame every widget sits in: title and body; on hover or focus the drag handle, Edit with Cooper and the menu show.',
          render: () => line(col('22rem', frame({})), col('22rem', frame({ state: 'hover' }))) },
        { name: 'Chart widget', code: '<IFS.WidgetFrame title="Spend by quarter" bare><IFS.ColumnChart … /></IFS.WidgetFrame>',
          text: 'A kit chart in the frame; it brings its own padding. Alone in a row, a chart is always the full width.',
          render: () => max(frame({ title: 'Spend by quarter', bare: true }, h(I.ColumnChart, { data: SPEND, valueLabel: 'Spend', format: money, height: 180 })), '36rem') },
        { name: 'Dashboard', code: '<IFS.WidgetBoard defaultValue={layout} widgets={widgets} onChange={…} />',
          text: 'One untitled section on a 3-column grid, in rows of 1 to 3, under a full-width row of stat cards. Drag, resize and the menu work here.',
          render: () => full(h(I.WidgetBoard, { defaultValue: DASH, widgets: WIDGETS })) },
        { name: 'Report', code: 'layout = { sections: [{ title: "Group 1", rows }, { title: "Group 2", rows }] }',
          text: 'Titled sections of widgets; widgets can move between sections.',
          render: () => full(h(I.WidgetBoard, { defaultValue: REPORT, widgets: WIDGETS })) },
        { name: 'Widget cards', code: '<IFS.WidgetCard title="…" description="…" preview="…" onAdd={…} />  ·  <IFS.PreviewWidgetCard type="…" />',
          text: 'One entry per widget people can add, with a preview of its chart; Add puts it on the board, or drag it there.',
          render: () => line(col('20rem', h(I.WidgetCard, CARD)), col('20rem', h(I.WidgetCard, Object.assign({}, CARD, { title: 'Budget by category', previewTitle: 'Budget by category', description: 'How the budget splits across categories.', preview: 'framework-coverage', badge: { children: 'New' } }))),
            col('16rem', h(I.PreviewWidgetCard, { type: 'investment-value', title: 'Budget by project' }))) },
        { name: 'Widgets panel', code: '<IFS.WidgetsPanel open onOpenChange={…} items={widgets} onAdd={…} onGrab={…} />  // in AppShell panel\n// drawn here as its parts: <IFS.Panel title="Widgets"><IFS.Search /><IFS.WidgetCard previewTitle="…" />…</IFS.Panel>',
          text: 'The Widgets button opens a docked panel at the end: search and the widgets that can be added. The board reflows beside it.',
          render: () => h('div', { style: { blockSize: '36rem', display: 'flex' } }, h(WidgetsPanelParts)) },
      ],
      states: [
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
        { name: 'Read-only board', code: 'editable={false}',
          text: 'A published board: no handles, drag marks or widget menus.',
          render: () => full(h(I.WidgetBoard, { defaultValue: DASH, widgets: WIDGETS, editable: false })) },
      ],
    },
    page: PAGE,
  };
})();
