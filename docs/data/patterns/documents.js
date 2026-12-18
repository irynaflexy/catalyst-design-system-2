/* Documents pattern showcase (Dec 17, owner): the documents of one record, in every kind and state, with no app around it.
   Generic content (a project's files), part names for controls. Every visual is the real kit (IFS.*); drawn by assets/component-page.js. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  const NAMES = [['Q3 budget review.pdf', 'Jan 15, 2026'], ['Cost estimate.xlsx', 'Jan 12, 2026'], ['Project charter.docx', 'Dec 20, 2025'], ['Project list export.csv', 'Oct 18, 2025'],
    ['Vendor proposal.pdf', 'Sep 2, 2025'], ['Spend by quarter.xlsx', 'Aug 14, 2025'], ['Meeting notes.txt', 'Jul 1, 2025'], ['Resourcing plan.docx', 'Jun 5, 2025'],
    ['Steering committee memo.pdf', 'May 2, 2025'], ['Benefits tracker.xlsx', 'Apr 11, 2025'], ['Contract renewal.pdf', 'Mar 3, 2025'], ['Fleet renewal business case.pptx', 'Feb 2, 2025']];
  const DOCS = NAMES.map(([name, date], i) => ({ id: 'd' + i, name, date }));
  const ops = { onOpen: noop, onClose: noop, onDownload: noop, onRemove: noop, onRetry: noop };
  const pop = p => h(I.DocumentsPopover, Object.assign({ documents: DOCS.slice(0, 4), entity: 'project' }, ops, p));
  // The documents button and Upload on the record's context bar, on one useDocuments controller.
  function Bar({ editable = true, required = false, docs = DOCS.slice(0, 3) }) {
    const c = I.useDocuments({ defaultDocuments: docs, editable, required, entity: 'project' });
    return h(I.ContextBar, { style: { position: 'relative' }, left: h(I.DocumentsContext, { controller: c }) });
  }
  const fit = (p, w = 520) => h('div', { style: { inlineSize: w + 'px', maxInlineSize: '100%', flex: 'none', display: 'flex' } }, h(Bar, p));
  const col = (w, kids) => h('div', { style: { inlineSize: w + 'px', maxInlineSize: '100%', display: 'flex', flexDirection: 'column', gap: 'var(--space-200)' } }, kids);
  const docRow = (doc, p) => h(I.DocumentRow, Object.assign({ key: doc.id, doc }, ops, p));

  // The drop area with one file dragged over it (a real dragenter + dragover, as a file from the desktop arrives).
  function Dropping() {
    const ref = React.useRef(null);
    const c = I.useDocuments({ defaultDocuments: [], entity: 'project' });
    React.useEffect(() => {
      const el = ref.current && ref.current.querySelector('.ifs-docs-drop'); if (!el) return;
      const dt = new DataTransfer(); dt.items.add(new File(['x'], 'Cost estimate.xlsx'));
      const r = el.getBoundingClientRect(); const at = { bubbles: true, cancelable: true, dataTransfer: dt, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2 };
      el.dispatchEvent(new DragEvent('dragenter', at)); el.dispatchEvent(new DragEvent('dragover', at));
    }, []);
    return h('div', { ref, style: { inlineSize: '26rem', maxInlineSize: '100%' } }, h(I.DocumentsDropArea, { controller: c },
      h(I.Card, { title: 'Fleet renewal', description: 'Replace 40 delivery vans with electric models by Q4.', style: { minBlockSize: '14rem' } })));
  }

  // Feedback drawn in place instead of in the page's toast stack.
  const ONE = [{ id: 'f1', kind: 'alert', title: 'Can’t add “Site photos.zip”', body: 'Supported formats are PDF, DOCX, XLSX, PPTX, TXT and CSV.' }];
  const MANY = [{ id: 'f2', kind: 'alert', title: '4 of 6 files added', body: '2 files were skipped: unsupported format or too large.',
    details: [{ name: 'Site photos.zip', why: 'Unsupported format.' }, { name: 'Vendor proposal.pdf', why: 'The file is 40 MB, the limit is 25 MB.' }] }];
  const InPlace = ({ feedback }) => {
    const host = I.snackbarHost; I.snackbarHost = null;
    try { return I.DocumentsFeedback({ controller: { feedback, dismiss: noop } }); } finally { I.snackbarHost = host; }
  };

  return {
    name: 'Documents',
    rowsWide: true,
    rows: {
      types: [
        { name: 'Entry point', code: '<IFS.ContextBar left={<IFS.DocumentsContext controller={IFS.useDocuments({ defaultDocuments })} />} />', text: 'The documents button with the count, and Upload, on the record’s bottom bar; the button opens the documents popover.',
          render: () => fit({}) },
        { name: 'Documents popover', code: '<IFS.DocumentsPopover documents={documents} onOpen={…} onDownload={…} onRemove={…} onClose={…} />', text: 'The record’s documents, newest first. Under 10 documents it is just the rows; ⋮ on each row offers Download and Remove.',
          render: () => pop({}) },
        { name: 'With search', code: 'documents.length >= searchThreshold (10)', text: 'From 10 documents a search sits above the list, and the list scrolls after 360 px.',
          render: () => pop({ documents: DOCS }) },
        { name: 'No search results', code: 'defaultQuery="Pricing"', text: 'The search found nothing: it says so, with the query.',
          render: () => pop({ documents: DOCS, defaultQuery: 'Pricing' }) },
        { name: 'Document row', code: '<IFS.DocumentRow doc={doc} state="hover" />', text: 'One file: name cut in the middle so the type stays, the date, and ⋮ (editable) or Download only (read-only).',
          render: () => col(288, [
            docRow(DOCS[0], {}),
            docRow({ id: 'r2', name: 'Fleet renewal cost benefit analysis 2026.xlsx', date: 'Oct 18, 2025' }, { state: 'hover' }),
            docRow(DOCS[2], { state: 'menu' }),
            docRow(DOCS[3], { editable: false, state: 'hover' })]) },
        { name: 'Uploading and failed', code: "doc.status: 'uploading' · 'error'", text: 'Each file is checked, then uploads; a failed upload stays in the list with Try again.',
          render: () => col(288, [
            docRow({ id: 'u1', name: 'Project charter.docx', status: 'uploading' }, {}),
            docRow({ id: 'u2', name: 'Resourcing plan.docx', date: 'Sep 23, 2026', status: 'error' }, {})]) },
        { name: 'Read-only', code: 'editable={false} entity="project"', text: 'An active record or viewer access: open and download only, with one line that says why.',
          render: () => h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 'var(--space-600)', alignItems: 'flex-start' } },
            pop({ editable: false }), fit({ editable: false }, 360)) },
        { name: 'Drop area', code: '<IFS.DocumentsDropArea controller={docs}>{content}</IFS.DocumentsDropArea>', text: 'Files dropped anywhere on the record upload; while they are dragged over, the dashed overlay says what will happen.',
          render: () => h(Dropping) },
        { name: 'Empty, context required', code: 'useDocuments({ required: true, defaultDocuments: [] })', text: 'A new record that needs documents before Cooper can help: the coverage bar starts at 0% beside Upload.',
          render: () => fit({ required: true, docs: [] }, 620) },
        { name: 'Empty, context optional', code: 'useDocuments({ defaultDocuments: [] })', text: 'A record with no documents yet, where they are optional: only Upload until the first file is added.',
          render: () => fit({ docs: [] }) },
        { name: 'Files refused', code: '<IFS.DocumentsFeedback controller={docs} />', text: 'A file that can’t be added is named with the reason; several files at once get one message with See details.',
          render: () => col(384, [h(InPlace, { key: 'a', feedback: ONE }), h(InPlace, { key: 'b', feedback: MANY })]) },
      ],
    },
  };
})();
