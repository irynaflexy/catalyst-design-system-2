/* Status page spec (Dec 11; page checklist Dec 17 night): Try it with every kind and tone, named rows, pinned anatomy, pairs.
   One Status for risk, readiness and approval (kind). Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '14rem' } }, node);
  const risk = extra => h(I.Status, Object.assign({ kind: 'risk', type: 'warning', onClick: () => {} }, extra));
  // Try it: one tone control, mapped to each kind's own type words (api.md: Status)
  const TYPE = { risk: { success: 'success', warning: 'warning', danger: 'danger' }, readiness: { success: 'success', warning: 'warning', danger: 'danger' }, approval: { success: 'success', warning: 'awaiting', danger: 'rejected' } };
  return {
    name: 'Status',
    playground: {
      controls: [
        { prop: 'kind', label: 'Kind', kind: 'segmented', default: 'risk', options: [{ value: 'risk', label: 'Risk' }, { value: 'readiness', label: 'Readiness' }, { value: 'approval', label: 'Approval' }] },
        { prop: 'tone', label: 'Tone', kind: 'segmented', default: 'warning', options: [{ value: 'success', label: 'Success' }, { value: 'warning', label: 'Warning' }, { value: 'danger', label: 'Danger' }] },
      ],
      render: (p, act) => {
        const type = TYPE[p.kind][p.tone];
        if (p.kind === 'risk') return risk({ type, onClick: () => act('Pressed the risk chip') });
        if (p.kind === 'readiness') return wrap(h(I.Status, { kind: 'readiness', type, end: '3 of 5' }, 'Business case'));
        return h(I.Status, { kind: 'approval', type });
      },
      code: p => {
        const type = TYPE[p.kind][p.tone];
        if (p.kind === 'risk') return `<IFS.Status kind="risk" type="${type}" onClick={…} />`;
        if (p.kind === 'readiness') return `<IFS.Status kind="readiness" type="${type}" end="3 of 5">Business case</IFS.Status>`;
        return `<IFS.Status kind="approval" type="${type}" />`;
      },
    },
    rows: {
      variants: [
        { name: 'Risk, resolved', code: 'kind="risk" type="success"', text: 'A risk that no longer needs action. The chip opens the risk.', render: () => risk({ type: 'success' }) },
        { name: 'Risk, moderate', code: 'kind="risk" type="warning"', text: 'Moderate risk that needs watching.', render: () => risk({ type: 'warning' }) },
        { name: 'Risk, critical', code: 'kind="risk" type="danger"', text: 'Critical risk that needs action.', render: () => risk({ type: 'danger' }) },
        { name: 'Readiness', code: 'kind="readiness"', text: 'A row: what is checked and how it stands.', render: () => wrap(h(I.Status, { kind: 'readiness', type: 'in-progress', end: '3 of 5' }, 'Business case')) },
        { name: 'Readiness, with issues', code: 'indicators={[…]}', text: 'The row counts open issues by type at its end.', render: () => wrap(h(I.Status, { kind: 'readiness', type: 'warning', indicators: [{ type: 'danger', label: '1' }, { type: 'warning', label: '2' }] }, 'Budget')) },
        { name: 'Approval mark', code: 'kind="approval"', text: 'The mark in an approval chain, with no text.', render: () => h(I.Status, { kind: 'approval', type: 'success' }) },
        { name: 'Approval row', code: 'kind="approval" layout="row"', text: 'The approval with the approver at the end.', render: () => h('div', { style: { inlineSize: '100%', maxInlineSize: '18rem' } }, h(I.Status, { kind: 'approval', type: 'awaiting', layout: 'row', end: 'Alex Kim' })) },
      ],
      states: [
        { name: 'Rest', text: 'The risk chip ready to click.', render: () => risk({}) },
        { name: 'Hover', code: 'state="hover"', text: 'Under the pointer.', render: () => risk({ state: 'hover' }) },
        { name: 'Focus', code: 'state="focus"', text: 'Keyboard focus shows the focus ring.', render: () => risk({ state: 'focus' }) },
        { name: 'Disabled', code: 'disabled', text: 'Shown but not clickable.', render: () => risk({ disabled: true }) },
        { name: 'Loading', code: 'loading', text: 'The status is still being worked out.', render: () => h(I.Status, { kind: 'risk', loading: true }) },
      ],
    },
    anatomy: {
      render: () => h('div', { style: { inlineSize: '20rem' } }, h(I.Status, { kind: 'readiness', type: 'warning', end: '3 of 5' }, 'Business case')),
      parts: [
        { selector: '.ifs-readiness', at: 'start', below: true },
        { selector: '.ifs-readiness__icon' },
        { selector: '.ifs-readiness__label', at: 'start' },
        { selector: '.ifs-readiness__right' },
      ],
    },
    dd: [
      { kind: 'do', cap: 'An icon and words for a status that matters', why: 'Risk, health and process states show the icon too (rule 1.1).', render: () => risk({ type: 'warning' }) },
      { kind: 'dont', cap: 'Colour alone', why: 'A coloured dot can’t say what it means (rule 9.3).', render: () => h(I.Indicator, { type: 'warning', label: 'Moderate risk' }) },
      { kind: 'do', cap: 'Status for a state', why: 'A state that changes is a status, with its own mark.', render: () => risk({ type: 'danger' }) },
      { kind: 'dont', cap: 'A badge for a state', why: 'A badge is a category; never make it look like a status (rule 2.10).', render: () => h(I.Badge, { color: 'red', size: 'm' }, 'Critical risk') },
    ],
  };
})();
