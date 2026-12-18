/* EntityHeader page spec (Dec 11). The thin header on the page of one record (one entity). Try it = the full header (wide). */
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
        title: 'Fleet renewal', id: 'PRJ-1024', onBack: noop, backLabel: 'Back to projects', onTitleMenu: noop,
        status: h(I.Indicator, { type: 'warning', size: 'xs' }, 'In review'),
        views: h(I.SegmentedControl, { size: 's', defaultValue: 'overview', options: [{ value: 'overview', iconLeft: 'overview', ariaLabel: 'View 1' }, { value: 'map', iconLeft: 'node-map', ariaLabel: 'View 2' }] }),
        actions: h(I.Button, { type: 'secondary', size: 's' }, 'Secondary button'),
        primaryAction: h(I.Button, { type: 'primary', size: 's' }, 'Primary button'),
      })),
      code: '<IFS.EntityHeader title="Fleet renewal" id="PRJ-1024" onBack={…} backLabel="Back to projects" onTitleMenu={…} status={…} views={…} actions={…} primaryAction={<IFS.Button type="primary" size="s">Primary button</IFS.Button>} />',
    },
    rows: {
      variants: [
        { name: 'Title only', code: 'title onTitleMenu', text: 'The entity’s name; its title menu opens the activity panel.', render: () => wrap(h(I.EntityHeader, { title: 'Data platform', onTitleMenu: noop })) },
        { name: 'With back', code: 'onBack backLabel="…"', text: 'A back button that names where it goes.', render: () => wrap(h(I.EntityHeader, { title: 'Office upgrade', onBack: noop, backLabel: 'Back to projects', onTitleMenu: noop })) },
        { name: 'With status', code: 'status={…}', text: 'An indicator after the title says where the entity stands.', render: () => wrap(h(I.EntityHeader, { title: 'Customer portal', onTitleMenu: noop, status: h(I.Indicator, { type: 'gray', size: 'xs' }, 'Draft') })) },
        { name: 'With main action', code: 'primaryAction={…}', text: 'The one main button, always shown and always last.', render: () => wrap(h(I.EntityHeader, { title: 'Customer portal', onTitleMenu: noop, primaryAction: h(I.Button, { type: 'primary', size: 's' }, 'Primary button') })) },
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
