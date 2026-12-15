/* Documents context page spec (Dec 11). Try it = the left side of the context bar with the record's documents; rows = editable, read-only
   and context required. Real kit (IFS.*): IFS.useDocuments drives it, IFS.ContextBar is its parent. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const DOCS = [{ id: 'd1', name: 'Substation upgrade business case.pdf', date: 'Jan 15, 2026' }, { id: 'd2', name: 'Q3 forecast.xlsx', date: 'Jan 12, 2026' }];
  function Bar({ editable = true, required = false, docs = DOCS }) {
    const c = I.useDocuments({ defaultDocuments: docs, editable, required });
    return h(I.ContextBar, { style: { position: 'relative' }, left: h(I.DocumentsContext, { controller: c }) });
  }
  // Rows are full width (rowsWide): each panel is drawn at its real size.
  const Fit = ({ w, hgt, children }) => h('div', { style: { inlineSize: w + 'px', maxInlineSize: '100%', blockSize: hgt ? hgt + 'px' : undefined, flex: 'none', display: 'flex' } }, children);
  const fit = (p, w = 460) => h(Fit, { w }, h(Bar, p));
  return {
    name: 'Documents context',
    rowsWide: true,
    try: {
      render: () => h('div', { style: { inlineSize: '100%' } }, h(Bar, {})),
      code: 'const docs = IFS.useDocuments({ defaultDocuments });\n<IFS.ContextBar left={<IFS.DocumentsContext controller={docs} />} />',
      wide: true,
    },
    rows: {
      variants: [
        { name: 'Editable', code: 'useDocuments({ editable: true })', text: 'The documents button and an Upload button. The default.', render: () => fit({}) },
        { name: 'Read-only', code: 'useDocuments({ editable: false })', text: 'Only the documents button: people can open and download, not add.', render: () => fit({ editable: false }) },
        { name: 'Context required', code: 'useDocuments({ required: true })', text: 'A progress bar shows how much context Cooper still needs.', render: () => fit({ required: true, docs: DOCS.slice(0, 1) }, 620) },
        { name: 'No documents', code: 'defaultDocuments={[]}', text: 'Only the Upload button until the first file is added.', render: () => fit({ docs: [] }) },
      ],
    },
  };
})();
