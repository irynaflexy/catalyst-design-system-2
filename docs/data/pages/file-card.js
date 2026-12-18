/* FileCard page spec (Dec 11): one real example in Try it, named rows below. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '18rem' } }, node);
  const file = extra => wrap(h(I.Card, Object.assign({ kind: 'file', name: 'Q3 budget review.pdf', date: 'Jan 15, 2026', onDownload: () => {} }, extra)));
  return {
    name: 'FileCard',
    try: {
      render: () => file({}),
      code: '<IFS.Card kind="file" name="Q3 budget review.pdf" date="Jan 15, 2026" onDownload={…} />',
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
  };
})();
