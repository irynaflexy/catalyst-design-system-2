/* Breadcrumb page spec (Dec 11). The trail from a library down to the current page. */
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
    parts: {
      Crumb: { code: '<IFS.Crumb type="previous" icon href="…">Page 1</IFS.Crumb>', text: 'One level of the trail; Breadcrumb draws them from items.', render: () => crumb({}) },
    },
  };
})();
