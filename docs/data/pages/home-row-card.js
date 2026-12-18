/* Home row card page spec (Legacy, owner Dec 18: the Home item is now the default Card with rank / badge / metrics; row = thin). The Home priorities list = Card kind="home-row":
   the top item a large card, items 2 onward compact one-line rows in one list box. Neutral content: Project 1…, Stage, Budget. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  const wrap = node => h('div', { style: { inlineSize: '100%' } }, node);
  const ITEMS = [
    { id: 1, title: 'Project 1', badge: 'Stage', description: 'Why it comes first.', metrics: [{ value: '$4.2M', label: 'Budget' }, { value: '24%', label: 'Value' }], href: '#project-1' },
    { id: 2, title: 'Project 2', badge: 'Stage', metrics: [{ value: '$1.8M', label: 'Budget' }], href: '#project-2' },
    { id: 3, title: 'Project 3', badge: 'Stage', metrics: [{ value: '$0.9M', label: 'Budget' }], href: '#project-3' },
  ];
  const list = (items, p) => wrap(h(I.Card, Object.assign({ kind: 'home-row', items, onMove: noop }, p)));
  const one = extra => [Object.assign({}, ITEMS[0], extra)];
  const withRow = extra => [ITEMS[0], Object.assign({}, ITEMS[1], extra)];
  return {
    rowsWide: true,
    name: 'HomeRowCard',
    try: {
      wide: true,
      render: () => list(ITEMS),
      code: '<IFS.Card kind="home-row" items={[{ id: 1, title: "Project 1", badge: "Stage", description: "Why it comes first.", metrics: [{ value: "$4.2M", label: "Budget" }], href: "…" }, …]} onMove={…} />',
    },
    anatomy: {
      render: () => h('div', { style: { inlineSize: '36rem' } }, h(I.Card, { kind: 'home-row', items: ITEMS.slice(0, 2) })),
      parts: [
        { selector: '.ifs-home-row-card--lead', at: 'start' },
        { selector: '.ifs-home-row-card--lead .ifs-home-row-card__title', at: 'start' },
        { selector: '.ifs-home-row-card--lead .ifs-home-row-card__desc', below: true },
        { selector: '.ifs-home-row-card--lead .ifs-home-row-card__metrics', below: true },
        { selector: '.ifs-home-row-card--compact', below: true, at: 'start' },
      ],
    },
    rows: {
      variants: [
        { name: 'Top item', code: 'items={[item]}', text: 'The first item is a large card: its stage, the reason it comes first, all its numbers.', render: () => list(one({})) },
        { name: 'Rows', code: 'items={[…]}', text: 'Items 2 onward are one-line rows in one box, showing the first number (the cost).', render: () => list(ITEMS) },
        { name: 'Live alert', code: 'liveAlert={…}', text: 'A live event on the item, such as a storm warning.', render: () => list(withRow({ liveAlert: { type: 'storm', state: 'confirmed', label: 'Storm warning' } })) },
        { name: 'Collaboration', code: 'collaboration={…}', text: 'The avatar of someone working on the item now.', render: () => list(withRow({ collaboration: { initials: 'AB', type: 'blue', size: 's' } })) },
        { name: 'With menu', code: 'menu={[…]}', text: 'A ⋯ menu for the item’s own actions, such as Move up and Move down.', render: () => list(withRow({ menu: [{ label: 'Move up', icon: 'arrow-up' }, { label: 'Move down', icon: 'arrow-down' }] })) },
      ],
      states: [
        { name: 'Loading', code: 'loading', text: 'The top item and three rows as skeletons while the list loads.', render: () => list([], { loading: true }) },
      ],
    },
    dd: [
      { kind: 'do', cap: 'One ranked list: the top item large, the rest rows', why: 'The order says what comes first; the top item says why.', render: () => list(ITEMS) },
      { kind: 'dont', cap: 'Every item as its own large card', why: 'Nothing reads as first, and the list stops fitting on the page.', render: () => h('div', { style: { display: 'flex', flexDirection: 'column', gap: 'var(--space-200)', inlineSize: '100%' } }, list(one({})), list([Object.assign({}, ITEMS[1], { description: 'Why it comes second.' })])) },
    ],
  };
})();
