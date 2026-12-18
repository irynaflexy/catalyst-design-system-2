/* Documents feedback page spec (Dec 11). Try it = the error message for a file that can't be added; rows = one file or several.
   Real kit (IFS.*). On a screen it joins the one toast stack at the top end; here it is drawn in place. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  // The controller's feedback list, as IFS.useDocuments fills it after a rejected upload.
  const ONE = [{ id: 'f1', kind: 'alert', title: 'Can’t add “Site photos.zip”', body: 'Supported formats are PDF, DOCX, XLSX, PPTX, TXT and CSV.' }];
  const MANY = [{ id: 'f2', kind: 'alert', title: '4 of 6 files added', body: '2 files were skipped: unsupported format or too large.',
    details: [{ name: 'Site photos.zip', why: 'Unsupported format.' }, { name: 'Vendor proposal.pdf', why: 'The file is 40 MB, the limit is 25 MB.' }] }];
  // In place: the feedback is drawn where it stands instead of in the page's toast stack.
  const InPlace = ({ feedback }) => {
    const host = I.snackbarHost; I.snackbarHost = null;
    try { return I.DocumentsFeedback({ controller: { feedback, dismiss: () => {} } }); } finally { I.snackbarHost = host; }
  };
  const wrap = node => h('div', { style: { display: 'flex', flexDirection: 'column', gap: 'var(--space-200)', inlineSize: '100%', maxInlineSize: '24rem' } }, node);
  return {
    name: 'Documents feedback',
    try: {
      render: () => wrap(h(InPlace, { feedback: ONE })),
      code: '<IFS.DocumentsFeedback controller={docs} />',
    },
    rows: {
      variants: [
        { name: 'One file rejected', text: 'Names the file and says which formats work.', render: () => wrap(h(InPlace, { feedback: ONE })) },
        { name: 'Some files rejected', text: 'Counts what was added; See details lists each skipped file and why.', render: () => wrap(h(InPlace, { feedback: MANY })) },
      ],
    },
  };
})();
