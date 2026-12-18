/* Breadcrumb page spec (Dec 11; checklist pass Dec 17 night: pinned anatomy, do and don't). The trail from a library down to the current page. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%' } }, node);
  const crumb = p => h(I.Crumb, Object.assign({ type: 'previous', icon: true, href: '#page-1' }, p), 'Page 1');
  return {
    name: 'Breadcrumb',
    try: {
      render: () => h(I.Breadcrumb, { items: [{ label: 'Page 1', href: '#page-1' }, { label: 'Page 2', href: '#page-2' }, { label: 'Page 3' }] }),
      code: '<IFS.Breadcrumb items={[{ label: "Page 1", href: "…" }, { label: "Page 2", href: "…" }, { label: "Page 3" }]} />',
    },
    rows: {
      variants: [
        { name: 'One level up', code: 'items', text: 'The parent, then the current page.', render: () => h(I.Breadcrumb, { items: [{ label: 'Page 1', href: '#page-1' }, { label: 'Page 2' }] }) },
        { name: 'No back arrow', code: 'back={false}', text: 'The first crumb without the ‹ arrow.', render: () => h(I.Breadcrumb, { back: false, items: [{ label: 'Page 1', href: '#page-1' }, { label: 'Page 2' }] }) },
        { name: 'Folded', code: '5+ items', text: 'From five levels the middle folds into “…”, which opens a menu.', render: () => wrap(h(I.Breadcrumb, { items: [{ label: 'Page 1', href: '#p1' }, { label: 'Page 2', href: '#p2' }, { label: 'Page 3', href: '#p3' }, { label: 'Page 4', href: '#p4' }, { label: 'Page 5' }] })) },
      ],
      states: [
        { name: 'Rest', code: '', text: 'A link to the level above.', render: () => crumb({}) },
        { name: 'Hover', code: 'state="hover"', text: 'Under the pointer.', render: () => crumb({ state: 'hover' }) },
        { name: 'Focus', code: 'state="focus"', text: 'Keyboard focus shows the focus ring.', render: () => crumb({ state: 'focus' }) },
        { name: 'Disabled', code: 'disabled', text: 'A level you cannot open.', render: () => crumb({ disabled: true }) },
        { name: 'Current', code: 'type="current"', text: 'The page you are on: plain text, not a link.', render: () => h(I.Crumb, { type: 'current' }, 'Page 3') },
      ],
    },
    anatomy: {
      render: () => h(I.Breadcrumb, { items: [{ label: 'Page 1', href: '#p1' }, { label: 'Page 2', href: '#p2' }, { label: 'Page 3', href: '#p3' }, { label: 'Page 4', href: '#p4' }, { label: 'Page 5' }] }),
      parts: [
        { selector: '.ifs-crumb .ifs-icon', at: 'start' },
        { selector: '.ifs-breadcrumb__list > li:first-child .ifs-crumb' },
        { selector: '.ifs-breadcrumb__list > li:nth-child(3) .ifs-breadcrumb__sep', below: true },
        { selector: '.ifs-breadcrumb .ifs-icon-button' },
        { selector: '.ifs-crumb[aria-current]' },
      ],
    },
    dd: [
      { kind: 'do', cap: 'Back to go up one level', why: 'One level up is the header’s back button, named for where it goes (rule 14.1).', render: () => h('div', { style: { inlineSize: '100%' } }, h(I.EntityHeader, { title: 'Page 2', onBack: () => {}, backLabel: 'Back to Page 1', titleMenu: [{ label: 'Activity' }] })) },
      { kind: 'dont', cap: 'A trail of one level', why: 'A breadcrumb is for a whole trail, only where a screen truly needs it.', render: () => h(I.Breadcrumb, { items: [{ label: 'Page 1', href: '#p1' }, { label: 'Page 2' }] }) },
      { kind: 'do', cap: 'Short page names', why: 'A crumb names a page in a few words.', render: () => h(I.Breadcrumb, { items: [{ label: 'Projects', href: '#a' }, { label: 'Project 1', href: '#b' }, { label: 'Budget' }] }) },
      { kind: 'dont', cap: 'Long descriptions as crumbs', why: 'The trail gets long and hard to scan.', render: () => h(I.Breadcrumb, { items: [{ label: 'All projects in the portfolio', href: '#a' }, { label: 'Budget for next year' }] }) },
    ],
  };
})();
