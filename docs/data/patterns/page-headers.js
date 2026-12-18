/* Page headers showcase (Dec 17, owner): each header kind alone, without the page under it. Generic content. Real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  const full = node => h('div', { style: { inlineSize: '100%' } }, node);
  const create = () => h(I.Button, { type: 'secondary', size: 'm', iconLeft: 'system-pencil-plus' }, 'Create');
  const tabs = { 'aria-label': 'Show', defaultValue: 't1', items: [{ value: 't1', label: 'Tab 1', count: 12 }, { value: 't2', label: 'Tab 2', count: 4 }, { value: 't3', label: 'Tab 3', count: 2 }] };
  const views = () => h(I.SegmentedControl, { size: 's', defaultValue: 'v1', options: [{ value: 'v1', iconLeft: 'overview', ariaLabel: 'View 1' }, { value: 'v2', iconLeft: 'node-map', ariaLabel: 'View 2' }] });
  return {
    name: 'Page headers',
    rowsWide: true,
    rows: {
      types: [
        { name: 'Page header', code: '<IFS.PageHeader title="Projects" actions={…} tabs={…} search={…} />', text: 'On a broad page (a list, a library, a landing page): the title, one Create action, tabs with counts and the search.', render: () => full(h(I.PageHeader, { title: 'Projects', actions: create(), tabs, search: { placeholder: 'Search projects' } })) },
        { name: 'Page header, title only', code: '<IFS.PageHeader title="Reports" actions={…} />', text: 'A short page with nothing to filter: the title row alone, centred.', render: () => full(h(I.PageHeader, { title: 'Reports', actions: create() })) },
        { name: 'Page header with description', code: 'description="…"', text: 'Only when the page needs the context: one line under the title.', render: () => full(h(I.PageHeader, { title: 'Templates', description: 'Starting points for new projects.' })) },
        { name: 'Page header with Cooper greeting', code: 'eyebrow', text: 'The Cooper mark above the title, for a home page that greets the person.', render: () => full(h(I.PageHeader, { eyebrow: true, title: 'Good morning, Alex.', description: 'Three approvals need your input today.' })) },
        { name: 'Entity header', code: '<IFS.EntityHeader title="Fleet renewal" id="PRJ-1024" onBack={…} status={…} views={…} actions={…} primaryAction={…} />', text: 'Inside one record: back, the record’s name and ID, its menu, status, views and actions, in one thin row.', render: () => full(h(I.EntityHeader, { title: 'Fleet renewal', id: 'PRJ-1024', onBack: noop, backLabel: 'Back to projects', onTitleMenu: noop, status: h(I.Indicator, { type: 'warning', size: 'xs' }, 'In review'), views: views(), actions: h(I.Button, { type: 'secondary', size: 's' }, 'Secondary button'), primaryAction: h(I.Button, { type: 'primary', size: 's' }, 'Primary button') })) },
        { name: 'Entity header, title only', code: '<IFS.EntityHeader title="Data platform" onTitleMenu={…} />', text: 'The least a record page needs: its name and the title menu.', render: () => full(h(I.EntityHeader, { title: 'Data platform', onTitleMenu: noop })) },
        { name: 'Entity header, map', code: '<IFS.EntityHeader variant="map" search={{ placeholder: "Search" }} onFilter={…} />', text: 'On a full-screen map: a small search and filter at the start, collaborators and comments at the end.', render: () => full(h(I.EntityHeader, { variant: 'map', search: { placeholder: 'Search' }, onFilter: noop, onCollaborators: noop, onComments: noop })) },
      ],
    },
  };
})();
