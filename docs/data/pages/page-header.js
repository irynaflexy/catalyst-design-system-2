/* PageHeader page spec (Dec 11; checklist pass Dec 17 night). The intro of a broad page. Try it = the full header (wide);
   the rows are two-column (the header narrows as it does below 720: tabs and search on their own rows). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%' } }, node);
  const create = (label) => h(I.Button, { type: 'secondary', size: 'm', iconLeft: 'system-pencil-plus' }, label || 'Button');
  const TABS = { 'aria-label': 'Status', defaultValue: 't1', items: [{ value: 't1', label: 'Tab 1', count: 42 }, { value: 't2', label: 'Tab 2', count: 12 }, { value: 't3', label: 'Tab 3', count: 8 }] };
  return {
    name: 'PageHeader',
    try: {
      wide: true,
      render: () => wrap(h(I.PageHeader, { title: 'Projects', actions: create(), tabs: Object.assign({}, TABS, { items: [...TABS.items, { value: 't4', label: 'Tab 4', count: 22 }] }), search: { placeholder: 'Search projects' } })),
      code: '<IFS.PageHeader title="Projects" actions={<IFS.Button type="secondary" size="m" iconLeft="system-pencil-plus">Button</IFS.Button>} tabs={{ items: […] }} search={{ placeholder: "Search projects" }} />',
    },
    rows: {
      variants: [
        { name: 'Title only', code: 'title', text: 'The default: the title and the page’s one action, on one centred row.', render: () => wrap(h(I.PageHeader, { title: 'Projects', actions: create() })) },
        { name: 'With description', code: 'description', text: 'One line under the title, only when the page needs the context.', render: () => wrap(h(I.PageHeader, { title: 'Projects', description: 'Every project in the portfolio.' })) },
        { name: 'Cooper greeting', code: 'eyebrow', text: 'The Cooper mark above the title, for the Home page.', render: () => wrap(h(I.PageHeader, { eyebrow: true, title: 'Good morning, Alex.', description: 'Three approvals need your input.' })) },
        { name: 'With tabs and search', code: 'tabs={…} search={…}', text: 'Tabs with counts filter the list; search finds in it.', render: () => wrap(h(I.PageHeader, { title: 'Projects', tabs: TABS, search: { placeholder: 'Search projects' } })) },
      ],
    },
    // The old-name part comes before the anatomy: gen-components looks for it in the first part list
    parts: {
      PageTop: { code: '<IFS.PageHeader … />', text: 'The old name of PageHeader, kept until 3.0. Write PageHeader.', render: () => wrap(h(I.PageHeader, { title: 'Projects' })) },
    },
    anatomy: {
      render: () => h('div', { style: { inlineSize: '100%' } }, h(I.PageHeader, { title: 'Projects', description: h('span', null, 'Every project in the portfolio, by status.'), actions: create(), tabs: TABS, search: { placeholder: 'Search projects' } })),
      parts: [
        { selector: '.ifs-page-top__heading', at: 'start' },
        { selector: '.ifs-page-top__description > span' },
        { selector: '.ifs-page-top__actions' },
        { selector: '.ifs-page-top__tabs .ifs-tabs', below: true, at: 'start' },
        { selector: '.ifs-smart-search', below: true },
      ],
    },
    dd: [
      { kind: 'do', cap: 'One Secondary action', why: 'The page’s one action is a Secondary M “Create” at the end (rule 12.1).', render: () => wrap(h(I.PageHeader, { title: 'Projects', actions: create('Create') })) },
      { kind: 'dont', cap: 'A row of buttons, or a Primary', why: 'More than one thing to create is one “Create” with a menu.', render: () => wrap(h(I.PageHeader, { title: 'Projects', actions: h('div', { style: { display: 'flex', gap: 'var(--space-200)' } }, h(I.Button, { type: 'secondary', size: 'm' }, 'Create project'), h(I.Button, { type: 'primary', size: 'm' }, 'Create program')) })) },
      { kind: 'do', cap: 'No description unless it helps', why: 'The title and the list already say what the page holds.', render: () => wrap(h(I.PageHeader, { title: 'Projects', actions: create('Create') })) },
      { kind: 'dont', cap: 'A description that repeats the title', why: 'It pushes the list down and says nothing new.', render: () => wrap(h(I.PageHeader, { title: 'Projects', description: 'A list of projects.', actions: create('Create') })) },
    ],
  };
})();
