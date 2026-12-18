/* Widgets panel page spec (Dec 11; DRAWER-STD, owner Dec 17: WidgetsPanel, a docked push panel, was WidgetsDrawer). Try it = the open panel of widgets
   that can be added to a board. Real kit (IFS.*), drawn open in place. It has one look; its cards are on the Widget card page. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  const ITEMS = [
    // The panel draws each preview with its default heading, so the titles match those headings.
    { id: 'w1', title: 'Spend by quarter', description: 'Spend in each quarter of the year.', preview: 'strategic-objectives' },
    { id: 'w2', title: 'Budget by category', description: 'How the budget splits across categories.', preview: 'framework-coverage' },
    { id: 'w3', title: 'Investments by status', description: 'How many investments are at each status.', preview: 'portfolio' },
  ];
  const Panel = I.WidgetsPanel || I.WidgetsDrawer; // the site's kit copy may predate WidgetsPanel until the next sync
  return {
    name: 'Widgets panel',
    try: {
      render: () => h('div', { style: { blockSize: '44rem', display: 'flex' } }, h(Panel, { open: true, onOpenChange: noop, items: ITEMS, onAdd: noop })),
      code: '<IFS.AppShell panel={<IFS.WidgetsPanel open onOpenChange={…} items={widgets} onAdd={…} onGrab={…} />} …>',
    },
  };
})();
