/* PageHeader page spec (Dec 11). The intro of a library or list page. Try it = the full header (wide). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%' } }, node);
  const create = () => h(I.Button, { type: 'secondary', size: 'm', iconLeft: 'system-pencil-plus' }, 'Button');
  return {
    rowsWide: true,
    name: 'PageHeader',
    try: {
      wide: true,
      render: () => wrap(h(I.PageHeader, {
        title: 'Projects', description: 'Every project in the portfolio, by status.', actions: create(),
        tabs: { 'aria-label': 'Status', defaultValue: 'all', items: [{ value: 'all', label: 'Tab 1', count: 42 }, { value: 'draft', label: 'Tab 2', count: 12 }, { value: 'review', label: 'Tab 3', count: 8 }, { value: 'approved', label: 'Tab 4', count: 22 }] },
        search: { placeholder: 'Search projects' },
      })),
      code: '<IFS.PageHeader title="Projects" description="Every project in the portfolio, by status." actions={<IFS.Button type="secondary" size="m" iconLeft="system-pencil-plus">Button</IFS.Button>} tabs={{ items: […] }} search={{ placeholder: "Search projects" }} />',
    },
    rows: {
      variants: [
        { name: 'Title only', code: 'title', text: 'A short page with no description: the title row is centred.', render: () => wrap(h(I.PageHeader, { title: 'Reports', actions: create() })) },
        { name: 'With description', code: 'description', text: 'One line under the title says what the page holds.', render: () => wrap(h(I.PageHeader, { title: 'Templates', description: 'Starting points for new projects.' })) },
        { name: 'Cooper greeting', code: 'eyebrow', text: 'The Cooper mark above the title, for the Home page.', render: () => wrap(h(I.PageHeader, { eyebrow: true, title: 'Good morning, Alex.', description: 'Three approvals need your input today.' })) },
        { name: 'With tabs', code: 'tabs={…}', text: 'Tabs with counts under the title filter the list.', render: () => wrap(h(I.PageHeader, { title: 'Portfolios', tabs: { 'aria-label': 'Status', defaultValue: 'active', items: [{ value: 'active', label: 'Tab 1', count: 4 }, { value: 'draft', label: 'Tab 2', count: 2 }] } })) },
      ],
    },
    parts: {
      PageTop: { code: '<IFS.PageHeader … />', text: 'The old name of PageHeader, kept until 3.0. Write PageHeader.', render: () => wrap(h(I.PageHeader, { title: 'Templates', description: 'Starting points for new projects.' })) },
    },
  };
})();
