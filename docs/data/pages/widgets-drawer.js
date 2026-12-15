/* Widgets drawer page spec (Dec 11). Try it = the open drawer of widgets that can be added to a board. Real kit (IFS.*), drawn open in place.
   It has one look; its cards are on the Widget card page. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  const ITEMS = [
    // The drawer draws each preview with its default heading, so the titles match those headings.
    { id: 'w1', title: 'Strategic objectives breakdown', description: 'Spend split across the strategic objectives.', preview: 'strategic-objectives' },
    { id: 'w2', title: 'Framework coverage by measure type', description: 'How much of the framework each measure type covers.', preview: 'framework-coverage' },
    { id: 'w3', title: 'Portfolio under this framework', description: 'Portfolio value against peers and best in class.', preview: 'portfolio' },
  ];
  return {
    name: 'Widgets drawer',
    try: {
      render: () => h('div', { style: { blockSize: '44rem', display: 'flex' } }, h(I.WidgetsDrawer, { open: true, onOpenChange: noop, items: ITEMS, onAdd: noop })),
      code: '<IFS.WidgetsDrawer open onOpenChange={…} items={widgets} onAdd={…} onGrab={…} />',
    },
  };
})();
