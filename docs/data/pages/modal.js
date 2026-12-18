/* Modal page spec (Dec 11). A dialog over the page. Shown open and in place (inline), without the overlay. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const body = t => h('p', { className: 't-body-m-regular' }, t);
  return {
    rowsWide: true,
    name: 'Modal',
    try: {
      render: () => h(I.Modal, { inline: true, title: 'Archive this project?', secondaryAction: { label: 'Secondary button' }, primaryAction: { label: 'Primary button' } }, body('It moves out of the active list. You can restore it later.')),
      code: '<IFS.Modal title="Archive this project?" secondaryAction={{ label: "Secondary button" }} primaryAction={{ label: "Primary button" }}>…</IFS.Modal>',
    },
    rows: {
      variants: [
        { name: 'Two buttons', code: 'secondaryAction primaryAction', text: 'Cancel and the main action at the bottom.', render: () => h(I.Modal, { inline: true, title: 'Send for approval?', secondaryAction: { label: 'Secondary button' }, primaryAction: { label: 'Primary button' } }, body('Two approvers review it next.')) },
        { name: 'Own footer', code: 'footer={…}', text: 'The screen’s own footer replaces the two buttons.', render: () => h(I.Modal, { inline: true, title: 'Upload finished', footer: h(I.Button, { type: 'primary', size: 'l' }, 'Button') }, body('12 documents added.')) },
        { name: 'Blocking', code: 'dismissible={false}', text: 'No ✕; Esc and the overlay do nothing until the task is done.', render: () => h(I.Modal, { inline: true, dismissible: false, title: 'Saving the project', primaryAction: { label: 'Primary button', disabled: true, disabledReason: 'Wait until saving ends' } }, body('This takes a few seconds.')) },
      ],
      sizes: [
        { name: 'S', code: 'size="s"', text: 'The default, 400 px: a confirmation or one decision.', render: () => h(I.Modal, { inline: true, size: 's', title: 'Archive this project?', secondaryAction: { label: 'Secondary button' }, primaryAction: { label: 'Primary button' } }, body('You can restore it later.')) },
        { name: 'M', code: 'size="m"', text: '600 px: a form with several fields.', render: () => h(I.Modal, { inline: true, size: 'm', title: 'Invite collaborator', secondaryAction: { label: 'Secondary button' }, primaryAction: { label: 'Primary button' } }, h(I.TextField, { label: 'Name or role', defaultValue: 'Finance lead' }), h(I.Select, { label: 'Access', defaultValue: 'edit', options: [{ value: 'edit', label: 'Option 1' }, { value: 'view', label: 'Option 2' }] })) },
        { name: 'L', code: 'size="l"', text: '880 px: wide content, such as a table or a compare view.', render: () => h(I.Modal, { inline: true, size: 'l', title: 'Compare projects', secondaryAction: { label: 'Secondary button' }, primaryAction: { label: 'Primary button' } }, body('Project A costs $4.2M with high risk. Project B costs $5.1M with low risk.')) },
      ],
    },
    parts: {
      Overlay: {
        code: '<IFS.Modal overlay="strong" … />',
        text: 'The dim layer behind an open modal, shown here over the end half; overlay="none" leaves it out.',
        render: () => h('div', { style: { position: 'relative', inlineSize: '100%', padding: 'var(--space-300)' } },
          h(I.Card, { kind: 'stat', size: 's', title: 'Total budget', value: '$48.2M' }), h(I.Overlay, { inline: true, style: { insetInlineStart: '50%' } })),
      },
    },
  };
})();
