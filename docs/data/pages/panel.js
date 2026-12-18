/* Panel page spec (Dec 11; page checklist Dec 17 night). The side panel docked in the page layout (no scrim, no focus trap); folds to a rail.
   Two-column rows (owner Dec 17): a panel is 380 wide and fits the picture column. Neutral content: Panel title, Project, Owner. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  // A panel fills the height it is given: a fixed demo height (layout geometry, not a token)
  const box = (node, tall) => h('div', { style: { blockSize: tall ? '22rem' : '12rem', display: 'flex', justifyContent: 'center', inlineSize: '100%' } }, node);
  const body = t => h('p', { className: 't-body-m-regular' }, t);
  const P = (p, kids) => box(h(I.Panel, Object.assign({ title: 'Panel title' }, p), kids === undefined ? body('Content') : kids));
  return {
    name: 'Panel',
    try: {
      render: () => box(h(I.Panel, { title: 'Panel title' }, body('Content of the panel: details of Project 1, its owner and status.')), true),
      code: '<IFS.Panel title="Panel title">…</IFS.Panel>',
    },
    rows: {
      variants: [
        { name: 'Fold button', code: 'collapsible', text: 'The default: the button at the end folds it to its rail.', render: () => P({}) },
        { name: 'With close', code: 'onClose', text: 'A ✕ instead of the fold button; the panel then never folds.', render: () => P({ showEvidence: false, onClose: noop }) },
        { name: 'With actions', code: 'actions={…}', text: 'The panel’s own buttons in its header, before its own.', render: () => P({ showEvidence: false, actions: h(I.Button, { type: 'tertiary', size: 's', iconLeft: 'system-plus' }, 'Button') }) },
      ],
      states: [
        { name: 'Open', code: 'expanded', text: 'The panel at its width, beside the page.', render: () => P({}) },
        { name: 'Folded', code: 'expanded={false}', text: 'A 48 px rail with only the expand button.', render: () => P({ defaultExpanded: false }, null) },
        { name: 'Errors', code: 'dot="error"', text: 'A red dot on the rail: errors or open questions inside.', render: () => P({ defaultExpanded: false, dot: 'error' }, null) },
        { name: 'Warnings', code: 'dot="warning"', text: 'An orange dot on the rail: only warnings inside.', render: () => P({ defaultExpanded: false, dot: 'warning' }, null) },
      ],
    },
    anatomy: {
      render: () => h('div', { style: { blockSize: '14rem', display: 'flex' } }, h(I.Panel, { title: 'Panel title', actions: h(I.Button, { type: 'tertiary', size: 's' }, 'Button') }, body('Content'))),
      parts: [
        { selector: '.ifs-panel', below: true, at: 'start' },
        { selector: '.ifs-panel .ifs-surface__title', at: 'start' },
        { selector: '.ifs-panel__buttons .ifs-button' },
        { selector: '.ifs-panel__buttons .ifs-icon-button--circle' },
        { selector: '.ifs-panel__toggle' },
        { selector: '.ifs-panel__content', below: true },
      ],
    },
    dd: [
      { kind: 'do', cap: 'Every panel can fold', why: 'People make room for the page when they need it (rule 3.18).', render: () => P({ showEvidence: false }) },
      { kind: 'dont', cap: 'A panel that can’t fold', why: 'Only when a screen is asked to keep it open; none does today (rule 3.18).', render: () => P({ showEvidence: false, collapsible: false }) },
      { kind: 'do', cap: 'Extra information starts folded', why: 'A panel outside the workflow waits on its rail until people open it (rule 3.18).', render: () => P({ defaultExpanded: false }, null) },
      { kind: 'dont', cap: 'Extra information open at the start', why: 'It takes room from the page before anyone asked for it.', render: () => P({}) },
    ],
  };
})();
