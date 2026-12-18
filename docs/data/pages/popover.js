/* Popover page spec (Dec 11; page checklist Dec 17 night). A small card anchored to a trigger. Shown open and in place (inline).
   Neutral content: Document 1, Category, Option 1. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  const fit = { inlineSize: '100%' };
  const list = rows => h('div', { style: { display: 'flex', flexDirection: 'column', gap: 'var(--space-200)' } }, rows.map(r => h('span', { key: r, className: 't-body-m-regular' }, r)));
  const chips = () => h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 'var(--space-150)' } }, h(I.Chip, null, 'Option 1'), h(I.Chip, null, 'Option 2'));
  const DOCS = ['Document 1.pdf', 'Document 2.docx', 'Document 3.xlsx'];
  const P = (p, kids) => h(I.Popover, Object.assign({ inline: true, style: fit, title: 'Popover title' }, p), kids);
  const trigger = open => h(I.Button, { type: 'secondary', iconRight: 'arrow-caret-down-filled', 'aria-haspopup': 'dialog', 'aria-expanded': open, state: open ? 'pressed' : undefined }, '3 documents');
  const col = (...k) => h('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 'var(--space-100)', inlineSize: '100%', maxInlineSize: 'var(--layout-popover-width)' } }, ...k);
  return {
    name: 'Popover',
    try: {
      render: () => h(I.Popover, { inline: true, title: 'Popover title', count: 3, search: 'Search' }, list(DOCS)),
      code: '<IFS.Popover title="Popover title" count={3} search="Search" trigger={…}>…</IFS.Popover>',
    },
    rows: {
      variants: [
        { name: 'Title and count', code: 'title count', text: 'A title with how many items it holds.', render: () => P({ count: 2 }, list(DOCS.slice(0, 2))) },
        { name: 'With search', code: 'search', text: 'A search field above the content; it stays while the content scrolls.', render: () => P({ search: 'Search' }, list(DOCS.slice(0, 1))) },
        { name: 'With filter', code: 'onFilter', text: 'A filter button inside the search field.', render: () => P({ search: 'Search', onFilter: noop }, list(DOCS.slice(0, 1))) },
        { name: 'No title', code: 'aria-label', text: 'Content only; it is named by its trigger.', render: () => P({ title: undefined, showClose: false, 'aria-label': 'Options' }, chips()) },
      ],
      sizes: [
        { name: 'M', code: 'size="m"', text: 'The default, 320 wide (--layout-popover-width).', render: () => P({ count: 2 }, chips()) },
        { name: 'S', code: 'size="s"', text: 'The compact popover for small pick lists, 280 wide (--layout-popover-width-s), with a smaller header.', render: () => P({ size: 's', count: 2 }, chips()) },
      ],
      states: [
        { name: 'Closed', text: 'Only the trigger shows.', render: () => col(trigger(false)) },
        { name: 'Open', code: 'open', text: 'The popover shows under its trigger, and the trigger takes the open look.', render: () => col(trigger(true), P({ count: 3 }, list(DOCS))) },
      ],
    },
    anatomy: {
      render: () => h('div', { style: { inlineSize: '20rem' } }, h(I.Popover, { inline: true, title: 'Popover title', count: 3, search: 'Search' }, list(DOCS.slice(0, 2)))),
      parts: [
        { selector: '.ifs-popover', below: true, at: 'start' },
        { selector: '.ifs-popover .ifs-surface__title', at: 'start' },
        { selector: '.ifs-popover__counter' },
        { selector: '.ifs-popover__header .ifs-icon-button' },
        { selector: '.ifs-popover__tools .ifs-search' },
        { selector: '.ifs-popover__content', below: true },
      ],
    },
    dd: [
      { kind: 'do', cap: 'A popover for content people use', why: 'Lists, pickers and small forms stay open until people close them (rule 14.14).', render: () => P({ count: 2 }, chips()) },
      { kind: 'dont', cap: 'A tooltip for content people use', why: 'A tooltip is a short hint; it closes as the pointer leaves (rule 14.11).', render: () => h(I.Tooltip, { inline: true, content: 'Option 1, Option 2' }) },
    ],
  };
})();
