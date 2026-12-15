/* Breadcrumb page spec (Dec 11). The trail from a library down to the current page. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%' } }, node);
  const crumb = p => h(I.Crumb, Object.assign({ type: 'previous', icon: true, href: '#portfolios' }, p), 'Portfolios');
  return {
    name: 'Breadcrumb',
    try: {
      render: () => h(I.Breadcrumb, { items: [{ label: 'Portfolios', href: '#portfolios' }, { label: 'Capital plan 2027', href: '#capital-plan' }, { label: 'Substation upgrade' }] }),
      code: '<IFS.Breadcrumb items={[{ label: "Portfolios", href: "…" }, { label: "Capital plan 2027", href: "…" }, { label: "Substation upgrade" }]} />',
    },
    rows: {
      variants: [
        { name: 'One level up', code: 'items', text: 'The parent, then the current page.', render: () => h(I.Breadcrumb, { items: [{ label: 'Investments', href: '#investments' }, { label: 'Pole replacement' }] }) },
        { name: 'No back arrow', code: 'back={false}', text: 'The first crumb without the ‹ arrow.', render: () => h(I.Breadcrumb, { back: false, items: [{ label: 'Investments', href: '#investments' }, { label: 'Pole replacement' }] }) },
        { name: 'Folded', code: '5+ items', text: 'From five levels the middle folds into “…”, which opens a menu.', render: () => wrap(h(I.Breadcrumb, { items: [{ label: 'Plans', href: '#p' }, { label: '2027', href: '#c' }, { label: 'Grid', href: '#g' }, { label: 'Feeders', href: '#s' }, { label: 'F-12' }] })) },
      ],
      states: [
        { name: 'Rest', code: '', text: 'A link to the level above.', render: () => crumb({}) },
        { name: 'Hover', code: 'state="hover"', text: 'Under the pointer.', render: () => crumb({ state: 'hover' }) },
        { name: 'Focus', code: 'state="focus"', text: 'Keyboard focus shows the focus ring.', render: () => crumb({ state: 'focus' }) },
        { name: 'Disabled', code: 'disabled', text: 'A level you cannot open.', render: () => crumb({ disabled: true }) },
        { name: 'Current', code: 'type="current"', text: 'The page you are on: plain text, not a link.', render: () => h(I.Crumb, { type: 'current' }, 'Substation upgrade') },
      ],
    },
    parts: {
      Crumb: { code: '<IFS.Crumb type="previous" icon href="…">Portfolios</IFS.Crumb>', text: 'One level of the trail; Breadcrumb draws them from items.', render: () => crumb({}) },
    },
  };
})();
