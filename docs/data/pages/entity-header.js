/* EntityHeader page spec (Dec 11). The thin header on the page of one investment, framework or plan. Try it = the full header (wide). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%' } }, node);
  const noop = () => {};
  return {
    rowsWide: true,
    name: 'EntityHeader',
    try: {
      wide: true,
      render: () => wrap(h(I.EntityHeader, {
        title: 'Substation upgrade program', id: 'INV-1042', onBack: noop, backLabel: 'Back to investments', onTitleMenu: noop,
        status: h(I.Indicator, { type: 'warning', size: 'xs' }, 'In review'),
        views: h(I.SegmentedControl, { size: 's', defaultValue: 'overview', options: [{ value: 'overview', iconLeft: 'overview', ariaLabel: 'Overview' }, { value: 'map', iconLeft: 'node-map', ariaLabel: 'Node map' }] }),
        actions: h(I.Button, { type: 'secondary', size: 's' }, 'Approval chain'),
        primaryAction: h(I.Button, { type: 'primary', size: 's' }, 'Approve'),
      })),
      code: '<IFS.EntityHeader title="Substation upgrade program" id="INV-1042" onBack={…} backLabel="Back to investments" onTitleMenu={…} status={…} views={…} actions={…} primaryAction={<IFS.Button type="primary" size="s">Approve</IFS.Button>} />',
    },
    rows: {
      variants: [
        { name: 'Title only', code: 'title onTitleMenu', text: 'The entity’s name; its title menu opens the activity panel.', render: () => wrap(h(I.EntityHeader, { title: 'Grid reliability framework', onTitleMenu: noop })) },
        { name: 'With back', code: 'onBack backLabel="…"', text: 'A back button that names where it goes.', render: () => wrap(h(I.EntityHeader, { title: 'Pole replacement', onBack: noop, backLabel: 'Back to investments', onTitleMenu: noop })) },
        { name: 'With status', code: 'status={…}', text: 'An indicator after the title says where the entity stands.', render: () => wrap(h(I.EntityHeader, { title: 'Q3 forecast', onTitleMenu: noop, status: h(I.Indicator, { type: 'gray', size: 'xs' }, 'Draft') })) },
        { name: 'With main action', code: 'primaryAction={…}', text: 'The one main button, always shown and always last.', render: () => wrap(h(I.EntityHeader, { title: 'Q3 forecast', onTitleMenu: noop, primaryAction: h(I.Button, { type: 'primary', size: 's' }, 'Submit') })) },
      ],
    },
    parts: {
      ExploreHeader: {
        code: '<IFS.EntityHeader variant="map" search={{ placeholder: "Search" }} />',
        text: 'The map bar on Explore: search and filter at the start, collaborators and comments at the end.',
        render: () => wrap(h(I.EntityHeader, { variant: 'map', collaborators: null, search: { placeholder: 'Search' } })),
      },
    },
  };
})();
