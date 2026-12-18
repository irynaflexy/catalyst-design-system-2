/* Documents pattern page (Dec 17 night, the component page layout; model: cooper.js). Two halves:
   - rows (variants / states): the documents of one record, every part on its own, drawn live with the real kit by assets/component-page.js.
     Generic content (a project's files), part names for controls.
   - page: the words of the page (read by tools/gen-pages.mjs in Node, plain data) plus the anatomy and do / don't pictures
     (assets/pattern-page.js). Catalyst-specific content only in inContext (real screens from the prototype). */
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

  // The anatomy picture: the popover above the record's bottom bar, with the coverage bar (context required).
  const anatomyPic = () => h('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 'var(--space-100)', inlineSize: '100%' } },
    pop({ documents: DOCS.slice(0, 3) }), fit({ required: true }, 520));

  // In context: the prototype's "Prototype controls" card is not part of the screen, so the shots hide it.
  const HIDE = "const ctl = [...document.querySelectorAll('#root *')].find(e => /^Prototype controls/.test(e.textContent.trim()) && !/Investment overview/.test(e.textContent)); if (ctl) ctl.style.display = 'none';";
  const PAGE = {
    overview: 'The files attached to one record. They give Cooper its context, so they live in the record’s bottom bar as “Cooper’s context”, on every page inside the record (rule 14.18).',
    when: [
      'Files that belong to one record: a project, a budget, a plan.',
      'Files Cooper should read before it answers questions about the record.',
      'Every page inside a record: the documents stay in the same place.',
    ],
    whenNot: [
      'A file manager: there are no folders and no file versions. Changed documents get a new record version (see [Activity](activity.html)).',
      'Pages with no record: they have no context bar and no documents.',
      'A file in a conversation: attach it in [Cooper](cooper.html) or [Comments](comments.html).',
    ],
    variantsIntro: 'The way in, the popover with and without search, one row, and dropping files on the page.',
    statesIntro: 'Empty records, uploads, refused files, search with no results and read-only records.',
    states: [
      '**Removed:** the row goes and a snackbar says “Document removed” with Undo.',
      '**Uploading:** the documents button shows a spinner until every file is in.',
    ],
    anatomy: {
      render: anatomyPic,
      wide: true,
      edge: '.ifs-docs-popover',
      marks: ['.ifs-context-bar__buttons .ifs-button', '.ifs-context-bar__buttons .ifs-icon-button', '.ifs-docs-popover', '.ifs-doc-row', '.ifs-coverage'],
      parts: [
        { name: 'Documents button', text: 'Counts the files (“3 documents”) and opens the popover.' },
        { name: 'Upload', text: 'Opens the file picker. Editors can also drop files anywhere on the page.' },
        { name: 'Documents popover', text: 'The title with a counter, ✕, a search from 10 documents, and the list, newest first.' },
        { name: 'Document row', text: 'Icon, name, date and ⋮: open in a new window, Download, Remove.' },
        { name: 'Coverage bar', text: 'How much context Cooper has, only while a record needs it.' },
      ],
    },
    steps: [
      '**Upload.** Pick files or drop them on the page. Each file is checked before it uploads.',
      '**A file is refused.** A message names the file and says why. Several files with some refused get one message with See details.',
      '**An upload fails.** The row stays with the error and Try again.',
      '**Find.** From 10 documents the popover has a search. No match says “No results for “query””.',
      '**Remove.** From ⋮. No confirmation: the snackbar offers Undo.',
    ],
    dd: [
      { kind: 'do', cap: 'Keep documents in the bottom bar of a record page.', why: 'People find them in the same place on every page of the record.',
        render: () => fit({}, 320) },
      { kind: 'dont', cap: 'Add a documents page or a file manager.', why: 'Folders and file versions don’t belong here: a record version keeps the history.' },
      { kind: 'do', cap: 'Cut long names in the middle.', why: 'The start and the file type stay visible; the full name is in a tooltip.',
        render: () => col(288, [docRow({ id: 'l1', name: 'Fleet renewal cost benefit analysis 2026.xlsx', date: 'Oct 18, 2025' }, {})]) },
      { kind: 'dont', cap: 'Cut off the file type.', why: 'People can’t tell a spreadsheet from a PDF.' },
      { kind: 'do', cap: 'Offer Undo after Remove.', why: 'Removing is easy to take back, so it needs no question first.',
        render: () => h(I.Snackbar, { message: 'Document removed', action: { label: 'Undo', iconLeft: 'arrow-back-up', onClick: noop } }) },
      { kind: 'dont', cap: 'Ask for confirmation before Remove.', why: 'Confirm only what can’t be undone (rule 8.24).' },
    ],
    writing: [
      'The button counts documents (“12 documents”); the popover title is “Documents” with a counter.',
      'A refused file is named with the reason and the limit, with no blame: “The file is 61 MB, the limit is 25 MB.”',
      'Several files at once: one message with the count (“4 of 7 files added”) and See details.',
    ],
    placement: [
      'In the context bar at the bottom of every page inside a record, at its start, before Cooper.',
      'The popover opens `--space-100` above the bar, lined up with the documents button.',
      'The drop area is the whole content region of the page.',
      '**Narrow screens:** the popover keeps its width and is never narrower than 160 (rule 3.17).',
    ],
    inContext: [
      { id: 'popover', view: 'editable', title: 'The documents popover', cap: 'The documents button and Upload sit at the start of the bottom bar; the button opens the record’s documents above it.', alt: 'A Catalyst record page with the documents popover open above the context bar, listing the record’s files.',
        run: HIDE + " const b = [...document.querySelectorAll('.ifs-context-bar button')].find(x => /document/i.test(x.textContent)); b && b.click(); await new Promise(r => setTimeout(r, 800));" },
      { id: 'refused', view: 'editable', title: 'Some files refused', cap: 'Seven files dropped at once: one message counts what was added and offers See details.', alt: 'The same record page with an error message at the top end: 4 of 7 files added, with See details.',
        run: "const b = [...document.querySelectorAll('button')].find(x => /7 files/.test(x.textContent)); b && b.click(); " + HIDE + " await new Promise(r => setTimeout(r, 3500));" },
      { id: 'required', view: 'required', title: 'A new record that needs context', cap: 'The coverage bar starts at 0% beside Upload.', alt: 'A new Catalyst record with no documents: the context bar shows the coverage bar at 0% and the Upload button.', run: HIDE },
      { id: 'viewer', view: 'viewer', title: 'A read-only record', cap: 'The info message at the top says the record is read-only; documents open and download only.', alt: 'A Catalyst record opened with viewer access: an info message at the top says the record is read-only.', run: HIDE },
    ],
    related: {
      patterns: ['cooper', 'app-shell', 'activity', 'collaboration'],
      components: ['ContextBar', 'DocumentsContext', 'DocumentsPopover', 'DocumentRow', 'DocumentsDropArea', 'DocumentsFeedback', 'Popover', 'Snackbar'],
      later: ['Upload progress and Cancel for each file', 'A preview inside the app', 'Two files with the same name'],
    },
    a11y: [
      'Upload is the keyboard way in; dropping files needs a pointer, so editors always have Upload.',
      'Focus moves into the popover when it opens; Esc closes it and focus goes back to the documents button.',
      'Refused files are announced: the message is an alert.',
      'Long names are cut in the middle; the full name is in a tooltip.',
    ],
  };

  return {
    name: 'Documents',
    rowsWide: true,
    rows: {
      variants: [
        { name: 'Entry point', code: '<IFS.ContextBar left={<IFS.DocumentsContext controller={IFS.useDocuments({ defaultDocuments })} />} />', text: 'The documents button with the count, and Upload, on the record’s bottom bar; the button opens the documents popover.',
          render: () => fit({}) },
        { name: 'Documents popover', code: '<IFS.DocumentsPopover documents={documents} onOpen={…} onDownload={…} onRemove={…} onClose={…} />', text: 'The record’s documents, newest first. Under 10 documents it is just the rows; ⋮ on each row offers Download and Remove.',
          render: () => pop({}) },
        { name: 'With search', code: 'documents.length >= searchThreshold (10)', text: 'From 10 documents a search sits above the list, and the list scrolls after 360 px.',
          render: () => pop({ documents: DOCS }) },
        { name: 'Document row', code: '<IFS.DocumentRow doc={doc} state="hover" />', text: 'One file: name cut in the middle so the type stays, the date, and ⋮ (editable) or Download only (read-only).',
          render: () => col(288, [
            docRow(DOCS[0], {}),
            docRow({ id: 'r2', name: 'Fleet renewal cost benefit analysis 2026.xlsx', date: 'Oct 18, 2025' }, { state: 'hover' }),
            docRow(DOCS[2], { state: 'menu' }),
            docRow(DOCS[3], { editable: false, state: 'hover' })]) },
        { name: 'Drop area', code: '<IFS.DocumentsDropArea controller={docs}>{content}</IFS.DocumentsDropArea>', text: 'Files dropped anywhere on the record upload; while they are dragged over, the dashed overlay says what will happen.',
          render: () => h(Dropping) },
      ],
      states: [
        { name: 'Empty, context required', code: 'useDocuments({ required: true, defaultDocuments: [] })', text: 'A new record that needs documents before Cooper can help: the coverage bar starts at 0% beside Upload.',
          render: () => fit({ required: true, docs: [] }, 620) },
        { name: 'Empty, context optional', code: 'useDocuments({ defaultDocuments: [] })', text: 'A record with no documents yet, where they are optional: only Upload until the first file is added.',
          render: () => fit({ docs: [] }) },
        { name: 'Uploading and failed', code: "doc.status: 'uploading' · 'error'", text: 'Each file is checked, then uploads; a failed upload stays in the list with Try again.',
          render: () => col(288, [
            docRow({ id: 'u1', name: 'Project charter.docx', status: 'uploading' }, {}),
            docRow({ id: 'u2', name: 'Resourcing plan.docx', date: 'Sep 23, 2026', status: 'error' }, {})]) },
        { name: 'No search results', code: 'defaultQuery="Pricing"', text: 'The search found nothing: it says so, with the query.',
          render: () => pop({ documents: DOCS, defaultQuery: 'Pricing' }) },
        { name: 'Files refused', code: '<IFS.DocumentsFeedback controller={docs} />', text: 'A file that can’t be added is named with the reason; several files at once get one message with See details.',
          render: () => col(384, [h(InPlace, { key: 'a', feedback: ONE }), h(InPlace, { key: 'b', feedback: MANY })]) },
        { name: 'Read-only', code: 'editable={false} entity="project"  ·  readOnlyNote={false} (viewer access)', text: 'Open and download only. An active record says why in one line; with viewer access there is no line, the page’s info message says it.',
          render: () => h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 'var(--space-600)', alignItems: 'flex-start' } },
            pop({ editable: false }), pop({ editable: false, readOnlyNote: false }), fit({ editable: false }, 360)) },
      ],
    },
    page: PAGE,
  };
})();
