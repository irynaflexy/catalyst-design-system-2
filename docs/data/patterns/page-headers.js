/* Page headers pattern page (Dec 17 night, PATTERN-LAYOUT; model: cooper.js). Each header kind alone, without the page under it.
   Generic content (projects), part names for tabs and buttons. Real kit (IFS.*), drawn by assets/component-page.js; the words in
   page are read by tools/gen-pages.mjs. Real screens only in inContext (the app shell prototype). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  const full = node => h('div', { style: { inlineSize: '100%' } }, node);
  const stack = (...kids) => h('div', { style: { display: 'flex', flexDirection: 'column', gap: 'var(--space-600)', inlineSize: '100%' } }, ...kids);
  const create = () => h(I.Button, { type: 'secondary', size: 'm', iconLeft: 'system-pencil-plus' }, 'Create');
  const tabs = { 'aria-label': 'Show', defaultValue: 't1', items: [{ value: 't1', label: 'Tab 1', count: 12 }, { value: 't2', label: 'Tab 2', count: 4 }, { value: 't3', label: 'Tab 3', count: 2 }] };
  const views = () => h(I.SegmentedControl, { size: 's', defaultValue: 'v1', options: [{ value: 'v1', iconLeft: 'overview', ariaLabel: 'View 1' }, { value: 'v2', iconLeft: 'node-map', ariaLabel: 'View 2' }] });
  const pageHeader = () => h(I.PageHeader, { title: 'Projects', actions: create(), tabs, search: { placeholder: 'Search projects' } });
  const entityHeader = extra => h(I.EntityHeader, Object.assign({ title: 'Fleet renewal', id: 'PRJ-1024', onBack: noop, backLabel: 'Back to projects', onTitleMenu: noop, status: h(I.Indicator, { type: 'warning', size: 'xs' }, 'In review'), views: views(), actions: h(I.Button, { type: 'secondary', size: 's' }, 'Secondary button'), primaryAction: h(I.Button, { type: 'primary', size: 's' }, 'Primary button') }, extra));

  const PAGE = {
    overview: 'Every page has one header at the top of its content. Pick it by the page: a page header on a broad page, an entity header inside one record (rule 12.1).',
    when: [
      'A broad page (a list, a library, a landing page, Settings): the page header.',
      'Inside one record: the entity header.',
      'A full-screen map: the entity header’s map variant.',
    ],
    whenNot: [
      'A second header under the first: never stack an entity header above a page header (rule 12.2).',
      'A heading inside the page: use the section’s own title, not a header.',
      'The frame around the header: see [Nav bar and app shell](app-shell.html).',
    ],
    variantsIntro: 'Two headers and their options: the page header on broad pages, the entity header inside one record and on the map.',
    states: [
      '**Read-only record:** the entity header hides the primary action.',
      '**Long title:** the title gets the room first; actions stay on one line at the end.',
      'Every header shows in Dark and Light.',
    ],
    anatomy: {
      // One header per row, so each mark sits beside its own row: the page header (two rows), the entity header, the map variant.
      render: () => h('div', { style: { inlineSize: '48rem', maxInlineSize: '100%' } }, stack(full(pageHeader()), full(entityHeader()),
        full(h(I.EntityHeader, { variant: 'map', search: { placeholder: 'Search' }, onFilter: noop, onCollaborators: noop, onComments: noop })))),
      wide: true,
      edge: '.ifs-page-top, .ifs-page-header, .ifs-explore-header',
      marks: ['.ifs-page-top__title', '.ifs-page-top__tabs', '.ifs-page-header', '.ifs-explore-header'],
      parts: [
        { name: 'Title and Create', text: 'Page header: the page’s name, its one H1, and at the end one action that makes a new item.' },
        { name: 'Tabs and search', text: 'Page header: the views of one list, each with its count, and the search for that list.' },
        { name: 'Entity header', text: 'Inside one record, one thin row: Back, the record’s name and ID, the title menu (Activity first), its status and views, then actions with one primary last.' },
        { name: 'Map variant', text: 'On the full-screen map: a small search and filter at the start, collaborators and comments at the end.' },
      ],
    },
    dd: [
      { kind: 'do', cap: 'Use one header per page.', why: 'The title is the page’s one H1.',
        render: () => full(entityHeader()) },
      { kind: 'dont', cap: 'Stack an entity header above a page header.', why: 'Two titles: people can’t tell which one names the page.',
        render: () => stack(full(h(I.EntityHeader, { title: 'Fleet renewal', onTitleMenu: noop })), full(h(I.PageHeader, { title: 'Projects', actions: create() }))) },
      { kind: 'do', cap: 'Put one primary action last in the entity header.', why: 'The main next step is always in the same place.',
        render: () => full(h(I.EntityHeader, { title: 'Fleet renewal', onTitleMenu: noop, actions: h(I.Button, { type: 'secondary', size: 's' }, 'Secondary button'), primaryAction: h(I.Button, { type: 'primary', size: 's' }, 'Primary button') })) },
      { kind: 'dont', cap: 'Add a second primary action.', why: 'Two primary buttons compete; neither reads as the next step.',
        render: () => full(h(I.EntityHeader, { title: 'Fleet renewal', onTitleMenu: noop, actions: h(I.Button, { type: 'primary', size: 's' }, 'Primary button'), primaryAction: h(I.Button, { type: 'primary', size: 's' }, 'Primary button') })) },
    ],
    writing: [
      'Titles in sentence case; a record’s title is its own name.',
      'No description by default. Add one short line only when the page needs the context.',
      'Back says where it goes (“Back to projects”).',
    ],
    placement: [
      'The header is the first thing in the content area, under the nav bar, full content width.',
      'Page header: the title row, then tabs and search on one row under it. Entity header: one thin row.',
      'The entity header never scrolls away (rule 12.4).',
      '**Narrow screens:** below 720 the page header puts tabs and search on separate rows, the search full width (rule 12.5); the entity header goes on two rows (rule 12.3); the map variant puts search and filter on row 2 (rule 12.6).',
    ],
    inContext: [
      { id: 'list', view: 'list', title: 'Page header on a list', cap: 'The title, a description, Create, and tabs with counts beside the search.', alt: 'A list page in Catalyst with a page header: the title Strategy frameworks, a description line, a Create button, tabs with counts and a search field.',
        clip: '({ x: 0, y: 0, width: 1440, height: 540 })' },
      { id: 'record', view: 'record', title: 'Entity header inside a record', cap: 'Back, the record’s name and ID, its status and actions, in one thin row above the page.', alt: 'An investment record in Catalyst with an entity header: back, the name and ID, a Draft status, System confidence and Send for approval.',
        clip: '({ x: 0, y: 0, width: 1440, height: 540 })' },
      { id: 'plan', view: 'plan', title: 'Page header with tabs and search', cap: 'A folder page: the title, Create, then the tabs and search for the list under it.', alt: 'The Plan area in Catalyst: a page header with the folder name, Create, two tabs with counts and a search field above a table.',
        clip: '({ x: 0, y: 0, width: 1440, height: 540 })' },
      { id: 'map', view: 'map', title: 'The map variant', cap: 'On the full-screen map: a small search and filter at the start, collaborators and comments at the end.', alt: 'The Explore map in Catalyst with the map header: a search field and filter on the start side over the map.',
        clip: '({ x: 0, y: 0, width: 1440, height: 540 })' },
    ],
    related: {
      patterns: ['app-shell', 'tables'],
      components: ['PageHeader', 'EntityHeader', 'StageProgress', 'Breadcrumb', 'Tabs', 'Search'],
      later: [],
    },
    a11y: [
      'The title is the page’s one H1.',
      'Back has a name that says where it goes (“Back to projects”).',
      'The title menu button is named for the record: “{title} menu”.',
      'Tab counts are part of each tab’s name, so screen readers hear them.',
    ],
  };

  return {
    name: 'Page headers',
    rowsWide: true,
    rows: {
      variants: [
        { name: 'Page header', code: '<IFS.PageHeader title="Projects" actions={…} tabs={…} search={…} />', text: 'On a broad page (a list, a library, a landing page): the title, one Create action, tabs with counts and the search.', render: () => full(pageHeader()) },
        { name: 'Page header, title only', code: '<IFS.PageHeader title="Reports" actions={…} />', text: 'A short page with nothing to filter: the title row alone, centred.', render: () => full(h(I.PageHeader, { title: 'Reports', actions: create() })) },
        { name: 'Page header with description', code: 'description="…"', text: 'Only when the page needs the context: one line under the title.', render: () => full(h(I.PageHeader, { title: 'Templates', description: 'Starting points for new projects.' })) },
        { name: 'Page header with Cooper greeting', code: 'eyebrow', text: 'The Cooper mark above the title, for a home page that greets the person.', render: () => full(h(I.PageHeader, { eyebrow: true, title: 'Good morning, Alex.', description: 'Three approvals need your input today.' })) },
        { name: 'Entity header', code: '<IFS.EntityHeader title="Fleet renewal" id="PRJ-1024" onBack={…} status={…} views={…} actions={…} primaryAction={…} />', text: 'Inside one record: back, the record’s name and ID, its menu, status, views and actions, in one thin row.', render: () => full(entityHeader()) },
        { name: 'Entity header, title only', code: '<IFS.EntityHeader title="Data platform" onTitleMenu={…} />', text: 'The least a record page needs: its name and the title menu.', render: () => full(h(I.EntityHeader, { title: 'Data platform', onTitleMenu: noop })) },
        { name: 'Entity header, map', code: '<IFS.EntityHeader variant="map" search={{ placeholder: "Search" }} onFilter={…} />', text: 'On a full-screen map: a small search and filter at the start, collaborators and comments at the end.', render: () => full(h(I.EntityHeader, { variant: 'map', search: { placeholder: 'Search' }, onFilter: noop, onCollaborators: noop, onComments: noop })) },
      ],
    },
    page: PAGE,
  };
})();
