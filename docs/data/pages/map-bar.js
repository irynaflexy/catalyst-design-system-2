/* MapBar page spec (Dec 11). The bar at the bottom of the Explore and Study map: map fields, zoom, last sync, map tools, the orb. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%' } }, node);
  const one = [{ key: 'domain', label: 'Region', options: ['Option 1', 'Option 2', 'Option 3'], value: 'Option 2' }];
  return {
    rowsWide: true,
    name: 'MapBar',
    try: {
      wide: true,
      render: () => wrap(h(I.MapBar, { lastSync: 'Today 08:40', prompts: ['Which projects are behind schedule?'] })),
      code: '<IFS.MapBar lastSync="Today 08:40" prompts={["Which projects are behind schedule?"]} />',
    },
    rows: {
      variants: [
        { name: 'Own fields', code: 'fields={[…]}', text: 'The map fields the screen needs, each a quiet select.', render: () => wrap(h(I.MapBar, { fields: one })) },
        { name: 'No map tools', code: 'tools={[]}', text: 'Only the fields, for a map that needs no tools.', render: () => wrap(h(I.MapBar, { tools: [] })) },
        { name: 'No Cooper', code: 'showCooper={false}', text: 'Without the orb, for example while the Cooper chat is open.', render: () => wrap(h(I.MapBar, { showCooper: false })) },
      ],
    },
  };
})();
