/* FileCard page spec (Dec 11; Dec 17 checklist pass): Card kind="file", the legacy document card. One real example in Try it,
   named rows, pinned anatomy, do and don't. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '18rem' } }, node);
  const file = extra => wrap(h(I.Card, Object.assign({ kind: 'file', name: 'Budget review.pdf', date: 'Jan 15, 2026', onDownload: () => {} }, extra)));
  const stack = (...k) => h('div', { style: { display: 'flex', flexDirection: 'column', gap: 'var(--space-200)', inlineSize: '100%', maxInlineSize: '18rem' } }, ...k);
  return {
    name: 'FileCard',
    try: {
      render: () => file({}),
      code: '<IFS.Card kind="file" name="Budget review.pdf" date="Jan 15, 2026" onDownload={…} />',
    },
    rows: {
      variants: [
        { name: 'File', code: 'name date', text: 'A document on an item; Download shows on hover and focus.', render: () => file({}) },
        { name: 'Long name', code: 'name', text: 'Cuts in the middle so the file type stays; the full name shows in a tooltip.', render: () => file({ name: 'Fleet renewal business case, board version, final.pdf' }) },
        { name: 'With menu', code: 'actions={<IFS.Menu … />}', text: 'More actions in a menu instead of the download button.', render: () => file({ onDownload: undefined, active: true, actions: h(I.Menu, { more: true, label: 'More actions', items: [{ label: 'Item 1', icon: 'system-download' }, { label: 'Item 2', icon: 'system-trash-delete', destructive: true }] }) }) },
      ],
      states: [
        { name: 'Rest', text: 'Ready to open.', render: () => file({}) },
        { name: 'Hover', code: 'state="hover"', text: 'Shows the download button.', render: () => file({ state: 'hover' }) },
        { name: 'Loading', code: 'loading', text: 'The file is still uploading.', render: () => wrap(h(I.Card, { kind: 'file', loading: true })) },
        { name: 'Error', code: 'error', text: 'The upload failed; retry or remove it.', render: () => file({ error: true, onDownload: undefined, onDelete: () => {}, onRetry: () => {} }) },
      ],
    },
    anatomy: {
      render: () => h('div', { style: { inlineSize: '100%', maxInlineSize: '20rem' } }, h(I.Card, { kind: 'file', name: 'Budget review.pdf', date: 'Jan 15, 2026', onDownload: () => {}, state: 'hover' })),
      parts: [
        { selector: '.ifs-file-card__tile', at: 'start' },
        { selector: '.ifs-file-card__name', at: 'text' },
        { selector: '.ifs-file-card__actions' },
        { selector: '.ifs-file-card__date', below: true },
      ],
    },
    dd: [
      { kind: 'do', cap: 'A few documents on one item', why: 'Stacked in a list, one under the other.', render: () => stack(file({ name: 'Budget review.pdf' }), file({ name: 'Cost estimate.xlsx', date: 'Jan 12, 2026' })) },
      { kind: 'dont', cap: 'A grid of file cards for a library', why: 'Collections are tables, not card grids.', render: () => h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 'var(--space-200)', inlineSize: '100%' } },
        ['Budget review.pdf', 'Cost estimate.xlsx', 'Schedule.pdf', 'Risks.docx'].map(n => h(I.Card, { key: n, kind: 'file', name: n, date: 'Jan 15, 2026' }))) },
    ],
  };
})();
