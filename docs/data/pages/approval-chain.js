/* ApprovalChain page spec (Dec 11): one real example in Try it, each step state as a row. Display-only history (rule 14.9).
   Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '26rem' } }, node);
  const STEPS = [
    { key: 'a', state: 'success', name: 'Alex Kim', position: 'Project manager', avatar: { initials: 'AK', type: 'purple' }, date: 'May 9', comment: 'Business case is complete.' },
    { key: 'b', state: 'awaiting', name: 'Sam Lee', position: 'Finance lead', avatar: { initials: 'SL', type: 'light-purple' } },
    { key: 'c', state: 'empty', name: 'Jordan Patel', position: 'Sponsor', avatar: { initials: 'JP', type: 'blue' } },
  ];
  const one = step => wrap(h(I.ApprovalChain, { steps: [Object.assign({ key: 's', name: 'Sam Lee', position: 'Finance lead', avatar: { initials: 'SL', type: 'light-purple' } }, step)] }));
  return {
    name: 'ApprovalChain',
    try: {
      render: () => wrap(h(I.ApprovalChain, { steps: STEPS })),
      code: '<IFS.ApprovalChain steps={steps} />',
    },
    rows: {
      states: [
        { name: 'Approved', code: 'state="success"', text: 'Approved, with the date and the approver’s comment.', render: () => one({ state: 'success', date: 'May 9', comment: 'Costs check out.' }) },
        { name: 'Awaiting', code: 'state="awaiting"', text: 'Waiting on this person now.', render: () => one({ state: 'awaiting' }) },
        { name: 'Needs revision', code: 'state="rejected"', text: 'Sent back, with the reason.', render: () => one({ state: 'rejected', date: 'May 10', comment: 'Split the scope into two phases.' }) },
        { name: 'Not acted yet', code: 'state="empty"', text: 'A later approver whose turn hasn’t come.', render: () => one({ state: 'empty' }) },
        { name: 'Disabled', code: 'state="disabled"', text: 'A step that no longer applies.', render: () => one({ state: 'disabled', date: 'May 8' }) },
      ],
    },
  };
})();
