/* Status page spec (Dec 11): one real example in Try it, named rows below. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '14rem' } }, node);
  const risk = extra => h(I.Status, Object.assign({ kind: 'risk', type: 'warning', onClick: () => {} }, extra));
  return {
    name: 'Status',
    try: {
      render: () => risk({}),
      code: '<IFS.Status kind="risk" type="warning" onClick={…} />',
    },
    rows: {
      variants: [
        { name: 'Risk, resolved', code: 'kind="risk" type="success"', text: 'A risk that no longer needs action. Click the chip to see it.', render: () => risk({ type: 'success' }) },
        { name: 'Risk, moderate', code: 'kind="risk" type="warning"', text: 'Moderate risk on an investment or asset.', render: () => risk({ type: 'warning' }) },
        { name: 'Risk, critical', code: 'kind="risk" type="danger"', text: 'Critical risk that needs action.', render: () => risk({ type: 'danger' }) },
        { name: 'Readiness', code: 'kind="readiness"', text: 'A row: what is checked and how it stands.', render: () => wrap(h(I.Status, { kind: 'readiness', type: 'in-progress', end: '3 of 5' }, 'Business case')) },
        { name: 'Readiness, with issues', code: 'indicators={[…]}', text: 'The row counts open issues by type: blockers, then warnings.', render: () => wrap(h(I.Status, { kind: 'readiness', type: 'warning', indicators: [{ type: 'danger', label: '1' }, { type: 'warning', label: '2' }] }, 'Costs')) },
        { name: 'Approval mark', code: 'kind="approval"', text: 'The mark in an approval chain, with no text.', render: () => h(I.Status, { kind: 'approval', type: 'success' }) },
        { name: 'Approval row', code: 'kind="approval" layout="row"', text: 'The approval with the approver at the end.', render: () => wrap(h(I.Status, { kind: 'approval', type: 'awaiting', layout: 'row', end: 'M. Chen' })) },
      ],
      states: [
        { name: 'Rest', text: 'The risk chip ready to click.', render: () => risk({}) },
        { name: 'Hover', code: 'state="hover"', text: 'Under the pointer.', render: () => risk({ state: 'hover' }) },
        { name: 'Focus', code: 'state="focus"', text: 'Keyboard focus shows the focus ring.', render: () => risk({ state: 'focus' }) },
        { name: 'Disabled', code: 'disabled', text: 'Shown but not clickable.', render: () => risk({ disabled: true }) },
        { name: 'Loading', code: 'loading', text: 'The risk is still being worked out.', render: () => h(I.Status, { kind: 'risk', loading: true }) },
      ],
    },
  };
})();
