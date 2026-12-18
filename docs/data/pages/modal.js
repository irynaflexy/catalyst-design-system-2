/* Modal page spec (Dec 11; page checklist Dec 17 night). A dialog over the page. Shown open and in place (inline), without the overlay.
   Two-column rows: modals are drawn at a smaller scale so the wide sizes fit the picture column (layout geometry, not a token). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const body = t => h('p', { className: 't-body-m-regular' }, t);
  const scale = (z, node) => h('div', { style: { zoom: z } }, node);
  const BTNS = { secondaryAction: { label: 'Secondary button' }, primaryAction: { label: 'Primary button' } };
  const M = (p, kids) => h(I.Modal, Object.assign({ inline: true, title: 'Modal title' }, BTNS, p), kids === undefined ? body('Content') : kids);
  return {
    name: 'Modal',
    try: {
      render: () => M({}, body('A short task or a decision about Project 1.')),
      code: '<IFS.Modal title="Modal title" secondaryAction={{ label: "Secondary button" }} primaryAction={{ label: "Primary button" }}>…</IFS.Modal>',
    },
    rows: {
      variants: [
        { name: 'Two buttons', code: 'secondaryAction primaryAction', text: 'The default footer: Secondary and Primary, size L, at the end.', render: () => scale(0.8, M({})) },
        { name: 'Own footer', code: 'footer={…}', text: 'The screen’s own footer replaces the two buttons.', render: () => scale(0.8, M({ secondaryAction: undefined, primaryAction: undefined, footer: h(I.Button, { type: 'primary', size: 'l' }, 'Primary button') })) },
        { name: 'Blocking', code: 'dismissible={false}', text: 'No ✕; Esc and the overlay do nothing until the task is done.', render: () => scale(0.8, M({ dismissible: false, secondaryAction: undefined })) },
      ],
      sizes: [
        { name: 'S', code: 'size="s"', text: 'The default, 400 px: a confirmation or one decision, one or two fields at most. Drawn smaller here.', render: () => scale(0.4, M({ size: 's' })) },
        { name: 'M', code: 'size="m"', text: '600 px: a form with several fields. Drawn smaller here.', render: () => scale(0.4, M({ size: 'm' })) },
        { name: 'L', code: 'size="l"', text: '880 px: wide content, such as a table or a compare view. Drawn smaller here.', render: () => scale(0.4, M({ size: 'l' })) },
      ],
      states: [
        { name: 'Open', text: 'Over the page, with the overlay behind it.', render: () => scale(0.8, M({})) },
        { name: 'Saving', code: 'primaryAction.loading', text: 'The Primary shows its loader; the Secondary and ✕ are disabled, and Esc and a click outside don’t close it.', render: () => scale(0.8, M({ primaryAction: { label: 'Primary button', loading: true } })) },
      ],
    },
    anatomy: {
      render: () => M({}),
      parts: [
        { selector: '.ifs-modal', below: true, at: 'start' },
        { selector: '.ifs-modal .ifs-surface__title', at: 'start' },
        { selector: '.ifs-modal__header .ifs-icon-button' },
        { selector: '.ifs-modal__body' },
        { selector: '.ifs-modal__footer .ifs-button--secondary', below: true },
        { selector: '.ifs-modal__footer .ifs-button--primary', below: true },
      ],
    },
    dd: [
      { kind: 'do', cap: 'The title asks; the button names the action', why: '“Delete this comment?” and “Delete” (rule 8.24).',
        render: () => scale(0.8, M({ title: 'Delete this comment?', secondaryAction: { label: 'Cancel' }, primaryAction: { label: 'Delete' } }, body('It can’t be restored.'))) },
      { kind: 'dont', cap: 'Yes, No or OK', why: 'People have to read the content again to know what happens.',
        render: () => scale(0.8, M({ title: 'Are you sure?', secondaryAction: { label: 'No' }, primaryAction: { label: 'Yes' } }, body('It can’t be restored.'))) },
      { kind: 'do', cap: 'Two footer actions at most', why: 'Secondary and Primary; more means the flow should be split (rule 14.13).',
        render: () => scale(0.8, M({ title: 'Modal title' })) },
      { kind: 'dont', cap: 'Three or more footer buttons', why: 'People can’t tell which one finishes the task.',
        render: () => scale(0.8, M({ secondaryAction: undefined, primaryAction: undefined, footer: h('div', { style: { display: 'flex', gap: 'var(--space-200)', justifyContent: 'flex-end' } }, h(I.Button, { type: 'tertiary', size: 'l' }, 'Button'), h(I.Button, { type: 'secondary', size: 'l' }, 'Button'), h(I.Button, { type: 'primary', size: 'l' }, 'Button')) })) },
    ],
  };
})();
