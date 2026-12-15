/* Panel page spec (Dec 11). The side panel in the page layout (no scrim, no focus trap); folds to a rail. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  // A panel fills the height it is given: a fixed demo height (layout geometry, not a token)
  const box = (node, tall) => h('div', { style: { blockSize: tall ? '22rem' : '12rem', display: 'flex', justifyContent: 'center' } }, node);
  const body = t => h('p', { className: 't-body-m-regular' }, t);
  return {
    rowsWide: true,
    name: 'Panel',
    try: {
      render: () => box(h(I.Panel, { title: 'Readiness evaluation' }, body('3 of 5 checks passed. Add a cost estimate to finish.')), true),
      code: '<IFS.Panel title="Readiness evaluation">…</IFS.Panel>',
    },
    rows: {
      variants: [
        { name: 'Collapsed', code: 'expanded={false}', text: 'A 48 px rail with only the expand button.', render: () => box(h(I.Panel, { title: 'Readiness evaluation', defaultExpanded: false })) },
        { name: 'With close', code: 'onClose', text: 'A ✕ instead of the fold button; the panel then never folds.', render: () => box(h(I.Panel, { title: 'Details', showEvidence: false, onClose: noop }, body('Pole replacement'))) },
        { name: 'With actions', code: 'actions={…}', text: 'The panel’s own buttons in its header.', render: () => box(h(I.Panel, { title: 'Comments', showEvidence: false, actions: h(I.Button, { type: 'tertiary', size: 's', iconLeft: 'system-plus' }, 'Add') }, body('No comments yet.'))) },
      ],
      states: [
        { name: 'Errors', code: 'dot="error"', text: 'A red dot on the rail: errors or open questions inside.', render: () => box(h(I.Panel, { title: 'Readiness evaluation', defaultExpanded: false, dot: 'error' })) },
        { name: 'Warnings', code: 'dot="warning"', text: 'An orange dot on the rail: only warnings inside.', render: () => box(h(I.Panel, { title: 'Readiness evaluation', defaultExpanded: false, dot: 'warning' })) },
      ],
    },
  };
})();
