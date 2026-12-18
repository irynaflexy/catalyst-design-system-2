/* Document row page spec (Dec 11). Try it = one document in the list; rows = editable or read-only, and its states. Real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '18rem' } }, node);
  const DOC = { id: 'd1', name: 'Q3 budget review.pdf', date: 'Jan 15, 2026' };
  const row = (p, doc = DOC) => wrap(h(I.DocumentRow, { doc, onOpen: noop, onDownload: noop, onRemove: noop, onRetry: noop, ...p }));
  return {
    name: 'Document row',
    try: {
      render: () => row({}),
      code: '<IFS.DocumentRow doc={{ name: \'Q3 budget review.pdf\', date: \'Jan 15, 2026\' }} onOpen={…} onDownload={…} onRemove={…} />',
    },
    rows: {
      variants: [
        { name: 'Editable', code: 'editable', text: 'The ⋮ menu offers Download and Remove. The default.', render: () => row({ state: 'hover' }, { id: 'd2', name: 'Cost estimate.xlsx', date: 'Dec 20, 2025' }) },
        { name: 'Read-only', code: 'editable={false}', text: 'Only a Download button, for records people can’t change.', render: () => row({ editable: false, state: 'hover' }, { id: 'd3', name: 'Cost estimate.xlsx', date: 'Dec 20, 2025' }) },
      ],
      states: [
        { name: 'Rest', text: 'Name, cut in the middle when long, and the upload date.', render: () => row({}, { id: 'd4', name: 'Fleet renewal cost benefit analysis 2026.xlsx', date: 'Oct 18, 2025' }) },
        { name: 'Menu open', code: 'state="menu"', text: 'The ⋮ button stays pressed while its menu is open.', render: () => row({ state: 'menu' }, { id: 'd5', name: 'Project list export.csv', date: 'Mar 3, 2025' }) },
        { name: 'Uploading', code: "status: 'uploading'", text: 'A loading row until the upload finishes.', render: () => row({}, { id: 'd6', name: 'Project charter.docx', status: 'uploading' }) },
        { name: 'Upload failed', code: "status: 'error'", text: 'Remove or try the upload again.', render: () => row({}, { id: 'd7', name: 'Project charter.docx', date: 'Sep 23, 2026', status: 'error' }) },
      ],
    },
  };
})();
