/* Popover page spec (Dec 11). A small card anchored to a trigger. Shown open and in place (inline). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  const fit = { inlineSize: '100%' };
  const list = rows => h('div', { style: { display: 'flex', flexDirection: 'column', gap: 'var(--space-200)' } }, rows.map(r => h('span', { key: r, className: 't-body-m-regular' }, r)));
  const DOCS = ['Q3 budget review.pdf', 'Project charter.docx', 'Cost estimate.xlsx'];
  return {
    name: 'Popover',
    try: {
      render: () => h(I.Popover, { inline: true, title: 'Documents', count: 3, search: 'Search documents' }, list(DOCS)),
      code: '<IFS.Popover title="Documents" count={3} search="Search documents" trigger={…}>…</IFS.Popover>',
    },
    rows: {
      variants: [
        { name: 'Title and count', code: 'title count', text: 'A title with how many items it holds.', render: () => h(I.Popover, { inline: true, style: fit, title: 'Documents', count: 2 }, list(DOCS.slice(0, 2))) },
        { name: 'With search', code: 'search', text: 'A search field above the content.', render: () => h(I.Popover, { inline: true, style: fit, title: 'Documents', search: 'Search' }, list(DOCS.slice(0, 1))) },
        { name: 'With filter', code: 'onFilter', text: 'A filter button inside the search field.', render: () => h(I.Popover, { inline: true, style: fit, title: 'Documents', search: 'Search', onFilter: noop }, list(DOCS.slice(0, 1))) },
        { name: 'No title', code: 'aria-label', text: 'Content only; it is named by its trigger.', render: () => h(I.Popover, { inline: true, style: fit, showClose: false, 'aria-label': 'Applied filters' }, h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 'var(--space-150)' } }, h(I.Chip, null, 'In review'), h(I.Chip, null, 'At risk'))) },
      ],
      sizes: [
        { name: 'M', code: 'size="m"', text: 'The default.', render: () => h(I.Popover, { inline: true, style: fit, title: 'More filters', count: 2 }, h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 'var(--space-150)' } }, h(I.Chip, null, 'In review'), h(I.Chip, null, 'At risk'))) },
        { name: 'S', code: 'size="s"', text: 'Compact, for small pick lists.', render: () => h(I.Popover, { inline: true, style: fit, size: 's', title: 'More filters', count: 2 }, h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 'var(--space-150)' } }, h(I.Chip, null, 'In review'), h(I.Chip, null, 'At risk'))) },
      ],
    },
  };
})();
