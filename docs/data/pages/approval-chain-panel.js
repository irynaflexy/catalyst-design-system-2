/* Approval chain panel page spec (Dec 11). Try it = the sidebar shell holding an approval chain table; rows = its modes.
   Real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  const CHAIN = [
    { id: 'rp', name: 'R. Patel', role: 'Investment owner', avatar: { type: 'black' }, status: 'success' },
    { id: 'lm', name: 'L. Moreno', role: 'Asset manager', avatar: { type: 'purple' }, status: 'awaiting' },
    { id: 'kd', name: 'K. Duval', role: 'Finance lead', avatar: { type: 'orange' }, status: 'empty' },
  ];
  const table = () => h(I.ApprovalChainTable, { defaultApprovers: CHAIN, currentUserId: 'rp', ownerId: 'rp' });
  // Rows are full width (rowsWide): each panel is drawn at its real size.
  const Fit = ({ w, hgt, children }) => h('div', { style: { inlineSize: w + 'px', maxInlineSize: '100%', blockSize: hgt ? hgt + 'px' : undefined, flex: 'none', display: 'flex' } }, children);
  return {
    name: 'Approval chain panel',
    rowsWide: true,
    try: {
      render: () => h('div', { style: { blockSize: '26rem', display: 'flex' } }, h(I.ApprovalChainPanel, { mode: 'sidebar', onExpandedChange: noop, onCollapsedChange: noop }, table())),
      code: '<IFS.ApprovalChainPanel mode="sidebar" onExpandedChange={…} onCollapsedChange={…}><IFS.ApprovalChainTable … /></IFS.ApprovalChainPanel>',
    },
    rows: {
      variants: [
        { name: 'Sidebar', code: 'mode="sidebar"', text: 'Beside the record; it can fold to a rail or go full screen. The default.', render: () => h(Fit, { w: 360, hgt: 400 }, h(I.ApprovalChainPanel, { mode: 'sidebar', onExpandedChange: noop, onCollapsedChange: noop }, table())) },
        { name: 'Popover', code: 'mode="popover"', text: 'A floating card under the header’s approval chain button, for reviewers.', render: () => h(Fit, { w: 440 }, h(I.ApprovalChainPanel, { mode: 'popover', onExpandedChange: noop, onClose: noop, style: { position: 'relative' } }, table())) },
        { name: 'Full', code: 'mode="full"', text: 'Fills the content area with every column; the diagonal button returns to the sidebar.', render: () => h('div', { style: { inlineSize: '100%', blockSize: '20rem', display: 'flex' } }, h(I.ApprovalChainPanel, { mode: 'full', onExpandedChange: noop }, h(I.ApprovalChainTable, { defaultApprovers: CHAIN, currentUserId: 'rp', ownerId: 'rp', view: 'full' }))) },
      ],
      states: [
        { name: 'Collapsed', code: 'collapsed', text: 'Folded to a rail; the arrow opens it again.', render: () => h('div', { style: { blockSize: '12rem', display: 'flex' } }, h(I.ApprovalChainPanel, { mode: 'sidebar', collapsed: true, onCollapsedChange: noop }, table())) },
      ],
    },
  };
})();
