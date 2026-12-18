/* Attachment page spec (Dec 11): one example in Try it, named variants as rows. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  return {
    name: 'Attachment',
    try: { render: () => h(I.Attachment, { name: 'Q3 budget review.pdf', meta: 'PDF · 240 KB', onRemove: () => {} }), code: '<IFS.Attachment name="Q3 budget review.pdf" meta="PDF · 240 KB" onRemove={…} />' },
    rows: {
      variants: [
        { name: 'Removable', code: 'onRemove={…}', text: 'In the message input before sending: the ✕ takes the file off.', render: () => h(I.Attachment, { name: 'Cost estimate.xlsx', meta: 'XLSX · 1 MB', onRemove: () => {} }) },
        { name: 'Sent', code: 'no onRemove', text: 'Already sent with a message: no ✕.', render: () => h(I.Attachment, { name: 'Cost estimate.xlsx', meta: 'XLSX · 1 MB' }) },
        { name: 'Custom icon', code: 'icon="system-image"', text: 'An icon that matches the file type.', render: () => h(I.Attachment, { name: 'Site photo.png', meta: 'PNG · 3 MB', icon: 'system-image', onRemove: () => {} }) },
      ],
    },
  };
})();
