/* Workflow (approval) pattern showcase (Dec 17, owner): the pieces of the approval flow on their own, with no app around it. The
   Readiness panel and the Evidence chain have their own pages; here they only appear as brief pointers. Generic content (one project
   going through approval in a planning app), part names for controls. Every visual is the real kit (IFS.*); drawn by
   assets/component-page.js. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  const full = node => h('div', { style: { inlineSize: '100%' } }, node);
  const Narrow = ({ children, w }) => h('div', { style: { inlineSize: '100%', maxInlineSize: w || '24rem' } }, children);
  const Fit = ({ w, hgt, children }) => h('div', { style: { inlineSize: w + 'px', maxInlineSize: '100%', blockSize: hgt ? hgt + 'px' : undefined, flex: 'none', display: 'flex' } }, children);
  const row = (...kids) => h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'var(--space-300)' } }, ...kids);
  const labelled = (node, text) => h('span', { style: { display: 'inline-flex', alignItems: 'center', gap: 'var(--space-150)' } }, node, h('span', { className: 't-body-m-regular' }, text));
  const snack = message => () => I.snackbar({ message });

  const STEPS = ['Draft', 'Check', 'Review', 'Approve'].map(label => ({ label }));
  const STATUS = [['gray', 'Draft'], ['orange', 'Pending approval'], ['red', 'Needs revision'], ['blue', 'Ready to publish'], ['green', 'Active']];
  const REVISE = [{ label: 'Request revisions', description: 'Send it back to the author to revise.', onClick: snack('Revisions requested. Sent back to Alex Kim.') }];

  // Approval chain: who approves, in order
  const LONG_NOTE = 'Needs the third vendor quote.';
  const CHAIN = [
    { id: 'u1', name: 'Alex Kim', role: 'Project owner', avatar: { initials: 'AK', type: 'blue' }, status: 'success' },
    { id: 'u2', name: 'Sam Lee', role: 'Finance lead', avatar: { initials: 'SL', type: 'green' }, status: 'awaiting', note: { text: LONG_NOTE, authorId: 'u2' }, comment: 'Waiting for the third vendor quote.', lastNotified: 'Mar 2, 2027' },
    { id: 'u3', name: 'Jordan Patel', role: 'Portfolio manager', avatar: { initials: 'JP', type: 'purple' }, status: 'empty', replaced: { name: 'Morgan Diaz', avatar: { initials: 'MD', type: 'light-purple' } } },
    { id: 'u4', name: 'Riley Chen', role: 'Executive sponsor', avatar: { initials: 'RC', type: 'orange' }, status: 'empty' },
  ];
  const REVIEWER_CHAIN = CHAIN.map(a => ({ ...a, note: null, comment: undefined, lastNotified: undefined, replaced: undefined, status: a.id === 'u1' ? 'success' : 'empty' })).map(a => (a.id === 'u3' ? { ...a, note: { text: 'Dates look fine.', authorId: 'u3' } } : a));
  function Chain({ view = 'compact', mode = 'sidebar', collapsed }) {
    const [chain, setChain] = React.useState(CHAIN);
    const table = h(I.ApprovalChainTable, { approvers: chain, onChange: setChain, currentUserId: 'u1', ownerId: 'u1', view, onPush: noop });
    return h(I.ApprovalChainPanel, { mode, collapsed, onExpandedChange: noop, onCollapsedChange: noop }, table);
  }
  const STAGES = [
    { id: 'st1', label: 'Stage 1', approvers: [
      { id: 'a1', name: 'Alex Kim', role: 'Project owner', avatar: { initials: 'AK', type: 'blue' }, status: 'success' },
      { id: 'a2', name: 'Sam Lee', role: 'Finance lead', avatar: { initials: 'SL', type: 'green' }, status: 'success' }] },
    { id: 'st2', label: 'Stage 2', approvers: [
      { id: 'a3', name: 'Jordan Patel', role: 'Portfolio manager', avatar: { initials: 'JP', type: 'purple' }, status: 'awaiting' },
      { id: 'a4', name: 'Taylor Brooks', role: 'Operations lead', avatar: { initials: 'TB', type: 'light-purple' }, status: 'success' }] },
    { id: 'st3', label: 'Stage 3', locked: true, note: 'Opens when Stage 2 is approved', approvers: [
      { id: 'a5', name: 'Riley Chen', role: 'Executive sponsor', avatar: { initials: 'RC', type: 'orange' }, status: 'empty' }] },
  ];
  function Stages() {
    const [stages, setStages] = React.useState(STAGES);
    return full(h(I.ApprovalChainTable, { stages, onStagesChange: setStages, currentUserId: 'a1', ownerId: 'a1' }));
  }

  // Approval history: display only (rule 14.9)
  const HISTORY = [
    { key: 'h1', state: 'success', name: 'Alex Kim', position: 'Project owner', avatar: { initials: 'AK', type: 'blue' }, date: 'Mar 1', comment: 'Sent for approval.' },
    { key: 'h2', state: 'rejected', name: 'Sam Lee', position: 'Finance lead', avatar: { initials: 'SL', type: 'green' }, date: 'Mar 2', comment: 'Add the third vendor quote.' },
    { key: 'h3', state: 'awaiting', name: 'Jordan Patel', position: 'Portfolio manager', avatar: { initials: 'JP', type: 'purple' } },
    { key: 'h4', state: 'empty', name: 'Riley Chen', position: 'Executive sponsor', avatar: { initials: 'RC', type: 'orange' } },
  ];

  // Review content: before → after, and the spread of the change
  const REVIEW = [
    { id: 1, group: 'Biggest gainers', name: 'Fleet renewal', type: 'Category 1', total: { from: '$3.1M', to: '$4.4M' }, change: { value: '+$1.3M', direction: 'up' }, ratio: { from: '2.6', to: '3.7' } },
    { id: 2, group: 'Biggest gainers', name: 'Data platform', type: 'Category 2', total: { from: '$2.8M', to: '$3.4M' }, change: { value: '+$0.6M', direction: 'up' }, ratio: { from: '1.9', to: '2.3' } },
    { id: 3, group: 'Lost the most value', name: 'Office upgrade', type: 'Category 1', total: { from: '$1.6M', to: '$1.1M' }, change: { value: '−$0.5M', direction: 'down' }, ratio: { from: '1.6', to: '1.1' } },
    { id: 4, group: 'Unchanged', name: 'Warehouse expansion', type: 'Category 3', total: { from: '$0.8M', to: '$0.8M' }, ratio: { from: '1.4', to: '1.4' } },
  ];
  const IMPACT = {
    title: 'Project value impact',
    metrics: [{ title: 'Projects re-scored', value: '42' }, { title: 'Net value change', value: '+4.8%', direction: 'up', tone: 'success' }, { title: 'Materially changed', value: '9' }, { title: 'Category changes', value: '3' }],
    description: 'Value change measured as % of each project’s total value under the proposed budget, compared with the current one.',
    bins: [
      { label: 'Major loss', value: 2, tone: 'loss', step: 5 }, { label: 'Moderate loss', value: 3, tone: 'loss', step: 4 }, { label: 'Minor loss', value: 4, tone: 'loss', step: 3 },
      { label: 'No material change', value: 21, tone: 'unchanged' },
      { label: 'Minor gain', value: 6, tone: 'gain', step: 3 }, { label: 'Moderate gain', value: 4, tone: 'gain', step: 4 }, { label: 'Major gain', value: 2, tone: 'gain', step: 5 }],
    max: 25, ticks: 6,
  };

  // Pointers to the panels' own pages
  function ReadinessPointer() {
    const c = I.useIssueReport({ issues: [
      { id: 'b1', kind: 'blocking', title: 'Spend above the approved budget', description: '$1.3M is planned against a $1.2M budget.', solutions: [{ id: 's1', title: 'Reduce the budget to the limit', description: 'Lowers the plan to the approved $1.2M.', recommended: true }] },
      { id: 'w1', kind: 'warning', title: 'Reports may need updating', description: 'Spend by quarter doesn’t include this change yet.', okay: true }], kinds: I.READINESS_KINDS });
    return h(I.ReadinessPanel, { variant: 'change', title: 'Project readiness', controller: c, defaultExpanded: false, onUndo: noop });
  }

  return {
    name: 'Workflow',
    rowsWide: true,
    rows: {
      types: [
        { name: 'Stages of the flow', code: '<IFS.StageProgress current={2} steps={[{ label: "Draft" }, { label: "Check" }, { label: "Review" }, { label: "Approve" }]} />', text: 'Where the record is in its approval flow, in the page header. Not clickable: an action moves it on.', render: () => h(Narrow, { w: '32rem' }, h(I.StageProgress, { current: 2, steps: STEPS })) },
        { name: 'Record status', code: '<IFS.Indicator type="orange" size="xs">Pending approval</IFS.Indicator>', text: 'The record’s status next to its title, one word set for the whole flow.', render: () => row(...STATUS.map(([t, l]) => h(I.Indicator, { key: l, type: t, size: 'xs' }, l))) },
        { name: 'Decision button', code: '<IFS.SplitButton onClick={…} items={[{ label: "Request revisions", … }]}>Approve</IFS.SplitButton>', text: 'The reviewer’s two outcomes: Approve, or Request revisions in the menu. After deciding it turns into the outcome.', render: () => row(
          h(I.SplitButton, { onClick: snack('Approved'), items: REVISE }, 'Approve'),
          h(I.SplitButton, { disabled: true, disabledReason: false, iconLeft: 'system-check', items: [{ label: 'Request revisions' }] }, 'Approved'),
          h(I.SplitButton, { disabled: true, disabledReason: false, iconLeft: 'system-check' }, 'Revisions requested')) },
        { name: 'Publish gate', code: '<IFS.SplitButton disabled={!allApproved} disabledReason="Publishes when every reviewer approves (1 of 3 so far)">Publish</IFS.SplitButton>', text: 'The owner’s Publish waits for every approval, with the reason while it waits.', render: () => row(
          h(I.SplitButton, { disabled: true, disabledReason: 'Publishes when every reviewer approves (1 of 3 so far)' }, 'Publish'),
          h(I.SplitButton, { onClick: snack('Published') }, 'Publish'),
          h(I.SplitButton, { disabled: true, disabledReason: false, iconLeft: 'system-check' }, 'Published')) },
        { name: 'Approver status', code: '<IFS.Status kind="approval" type="awaiting" />', text: 'Each approver’s state in the chain: approved, needs revision, awaiting, not acted yet.', render: () => row(
          ...[['success', 'Approved'], ['rejected', 'Needs revision'], ['awaiting', 'Awaiting'], ['empty', 'Not acted yet']].map(([t, l]) => h('span', { key: t }, labelled(h(I.Status, { kind: 'approval', type: t }), l)))) },
        { name: 'Approval chain, sidebar', code: '<IFS.ApprovalChainPanel mode="sidebar"><IFS.ApprovalChainTable approvers={…} currentUserId="u1" ownerId="u1" /></IFS.ApprovalChainPanel>', text: 'The owner follows the chain beside the record: notes, Remind on whoever is next, a replaced reviewer.', render: () => h(Fit, { w: 400, hgt: 460 }, h(Chain, {})) },
        { name: 'Approval chain, full', code: 'mode="full" view="full"', text: 'Every column: comment, last notified and actions, filling the content area.', render: () => h('div', { style: { inlineSize: '100%', blockSize: '440px', display: 'flex' } }, h(Chain, { mode: 'full', view: 'full' })) },
        { name: 'Approval chain, popover', code: 'mode="popover"', text: 'For a reviewer: a floating card under the header’s Approval chain button.', render: () => h('div', { style: { position: 'relative', inlineSize: '440px', maxInlineSize: '100%', blockSize: '380px' } },
          h(I.ApprovalChainPanel, { mode: 'popover', onExpandedChange: noop, onClose: noop }, h(I.ApprovalChainTable, { defaultApprovers: REVIEWER_CHAIN, currentUserId: 'u3', ownerId: 'u1' }))) },
        { name: 'Approval chain, collapsed', code: 'mode="sidebar" collapsed', text: 'The sidebar folded to its rail; the arrow opens it again.', render: () => h('div', { style: { blockSize: '14rem', display: 'flex' } }, h(Chain, { collapsed: true })) },
        { name: 'Approval stages', code: '<IFS.ApprovalChainTable stages={[{ id, label, approvers, locked, note }]} />', text: 'Several stages in order; people in one stage approve in parallel. A done stage folds, a later one can be locked.', render: () => h(Stages) },
        { name: 'Approval history', code: '<IFS.ApprovalChain steps={steps} />', text: 'Display-only history of who did what and when. The chain people act on is the table above.', render: () => h(Narrow, { w: '28rem' }, h(I.ApprovalChain, { steps: HISTORY })) },
        { name: 'Review table', code: '<IFS.TableReview rows={rows} defaultCollapsed={["Unchanged"]} labels={{ name: "Project", type: "Category" }} />', text: 'Review content: before and after for each record, grouped by how much it changed.', render: () => full(h(I.TableReview, { rows: REVIEW, defaultCollapsed: ['Unchanged'], labels: { name: 'Project', type: 'Category' } })) },
        { name: 'Value impact', code: '<IFS.InvestmentValueImpact title="Project value impact" metrics={…} bins={…} />', text: 'Review content: the headline numbers and how the change spreads from loss to gain.', render: () => full(h(I.InvestmentValueImpact, IMPACT)) },
        { name: 'Readiness panel', code: '<IFS.ReadinessPanel variant="change" title="Project readiness" … />', text: 'Checks before sending and the reviewer’s verdict. Every variant is on the Readiness panel page.', render: () => h(Fit, { w: 380 }, h(ReadinessPointer)) },
        { name: 'Evidence button', code: '<IFS.EvidenceButton onClick={…} />', text: 'On every value Cooper wrote, opening its sources. The drawer is on the Evidence chain page.', render: () => row(h(I.EvidenceButton, { label: 'Evidence chain: Budget estimate', onClick: noop })) },
      ],
    },
  };
})();
