/* RecordPreview page spec (Dec 11): the preview panel drawn open. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const body = () => [
    h('h3', { key: 't', className: 't-heading-h2-medium', style: { margin: 0, marginBlockEnd: 'var(--space-150)', color: 'var(--color-text)' } }, 'Fleet renewal'),
    h(I.Indicator, { key: 'i', type: 'accent' }, 'In review'),
    h('p', { key: 'p', className: 't-body-l-regular', style: { color: 'var(--color-text-soft)' } }, 'Replaces 40 delivery vans over two years. Fuel and repair costs are rising.')];
  const pv = extra => h('div', { style: { display: 'flex', blockSize: '16rem' } }, h(I.RecordPreview, Object.assign({ id: 'PRJ-1024', onClose: () => {} }, extra), body()));
  return {
    name: 'RecordPreview',
    rowsWide: true,
    try: {
      render: () => h('div', { style: { display: 'flex', blockSize: '20rem' } },
        h(I.RecordPreview, { id: 'PRJ-1024', onDetails: () => {}, onClose: () => {} },
          h('h3', { className: 't-heading-h2-medium', style: { margin: 0, marginBlockEnd: 'var(--space-150)', color: 'var(--color-text)' } }, 'Fleet renewal'),
          h(I.Indicator, { type: 'accent' }, 'In review'),
          h('p', { className: 't-body-l-regular', style: { color: 'var(--color-text-soft)' } }, 'Replaces 40 delivery vans over two years. Fuel and repair costs are rising.'))),
      code: '<IFS.RecordPreview id="PRJ-1024" onDetails={…} onClose={…}>…</IFS.RecordPreview>',
    },
    rows: {
      variants: [
        { name: 'With details', code: 'onDetails={…}', text: 'Details opens the full record; the table stays usable beside it.', render: () => pv({ onDetails: () => {} }) },
        { name: 'Preview only', code: 'no onDetails', text: 'Only the close button, for a record with no page of its own.', render: () => pv({}) },
      ],
    },
  };
})();
