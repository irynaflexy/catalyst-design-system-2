/* Approval chain table page spec (Dec 11). Try it = the compact view with a note; rows = compact, full and staged.
   Real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const CHAIN = [
    { id: 'rp', name: 'R. Patel', role: 'Investment owner', avatar: { type: 'black' }, status: 'success', comment: 'Ready from my side.', lastNotified: 'Mar 2, 2026' },
    { id: 'lm', name: 'L. Moreno', role: 'Asset manager', avatar: { type: 'purple' }, status: 'awaiting', note: { text: 'Please confirm the cost range before you sign off.', authorId: 'rp' },
      comment: 'The cost range needs a clearer benchmark.', lastNotified: 'Mar 4, 2026' },
    { id: 'kd', name: 'K. Duval', role: 'Finance lead', avatar: { type: 'orange' }, status: 'revisions', comment: 'Update the FY28 split.', lastNotified: 'Mar 4, 2026' },
    { id: 'ts', name: 'T. Soren', role: 'Portfolio owner', avatar: { type: 'blue' }, status: 'empty' },
  ];
  const STAGES = [
    { id: 's1', label: 'Technical review', approvers: CHAIN.slice(0, 2) },
    { id: 's2', label: 'Finance review', approvers: CHAIN.slice(2), locked: true, note: 'Opens when technical review is done' },
  ];
  // Rows are full width (rowsWide): each panel is drawn at its real size.
  const Fit = ({ w, hgt, children }) => h('div', { style: { inlineSize: w + 'px', maxInlineSize: '100%', blockSize: hgt ? hgt + 'px' : undefined, flex: 'none', display: 'flex' } }, children);
  return {
    name: 'Approval chain table',
    rowsWide: true,
    try: {
      render: () => h('div', { style: { inlineSize: '100%', maxInlineSize: '34rem' } }, h(I.ApprovalChainTable, { defaultApprovers: CHAIN, currentUserId: 'rp', ownerId: 'rp' })),
      code: '<IFS.ApprovalChainTable defaultApprovers={approvers} currentUserId="rp" ownerId="rp" />',
      wide: true,
    },
    rows: {
      variants: [
        { name: 'Compact', code: 'view="compact"', text: 'Status, person and note, for the sidebar. The default.', render: () => h(Fit, { w: 440 }, h(I.ApprovalChainTable, { defaultApprovers: CHAIN, currentUserId: 'rp', ownerId: 'rp' })) },
        { name: 'Full', code: 'view="full"', text: 'Adds the comment, last notified and action columns when the panel fills the page.', render: () => h('div', { style: { inlineSize: '100%' } }, h(I.ApprovalChainTable, { defaultApprovers: CHAIN, currentUserId: 'rp', ownerId: 'rp', view: 'full' })) },
        { name: 'Stages', code: 'stages={stages}', text: 'Several approval stages on one page; a locked stage says when it opens.', render: () => h(Fit, { w: 440 }, h(I.ApprovalChainTable, { stages: STAGES, currentUserId: 'rp', ownerId: 'rp' })) },
      ],
    },
  };
})();
