/* RecordPreview page spec (Dec 11): the preview panel drawn open. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const body = () => [
    h('h3', { key: 't', className: 't-heading-h2-medium', style: { margin: 0, marginBlockEnd: 'var(--space-150)', color: 'var(--color-text)' } }, 'Feeder replacement, circuit 17C'),
    h(I.Indicator, { key: 'i', type: 'accent' }, 'Shaping'),
    h('p', { key: 'p', className: 't-body-l-regular', style: { color: 'var(--color-text-soft)' } }, 'Seven ageing feeders serve about 9,400 customers. Reliability risk is rising.')];
  const pv = extra => h('div', { style: { display: 'flex', blockSize: '16rem' } }, h(I.RecordPreview, Object.assign({ id: 'INV-2026-0912', onClose: () => {} }, extra), body()));
  return {
    name: 'RecordPreview',
    rowsWide: true,
    try: {
      render: () => h('div', { style: { display: 'flex', blockSize: '20rem' } },
        h(I.RecordPreview, { id: 'INV-2026-0912', onDetails: () => {}, onClose: () => {} },
          h('h3', { className: 't-heading-h2-medium', style: { margin: 0, marginBlockEnd: 'var(--space-150)', color: 'var(--color-text)' } }, 'Feeder replacement, circuit 17C'),
          h(I.Indicator, { type: 'accent' }, 'Shaping'),
          h('p', { className: 't-body-l-regular', style: { color: 'var(--color-text-soft)' } }, 'Seven ageing feeders serve about 9,400 customers. Reliability risk is rising.'))),
      code: '<IFS.RecordPreview id="INV-2026-0912" onDetails={…} onClose={…}>…</IFS.RecordPreview>',
    },
    rows: {
      variants: [
        { name: 'With details', code: 'onDetails={…}', text: 'Details opens the full record; the table stays usable beside it.', render: () => pv({ onDetails: () => {} }) },
        { name: 'Preview only', code: 'no onDetails', text: 'Only the close button, for a record with no page of its own.', render: () => pv({}) },
      ],
    },
  };
})();
