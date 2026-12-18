/* System confidence page spec (Dec 11). Try it = the author's panel with readiness and the issues to walk through; rows = one kind and
   collapsed. Real kit (IFS.*): IFS.useIssueReport drives it. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
const GATES = [{ id: 'obj', label: 'Budget balance' }, { id: 'align', label: 'Schedule' }, { id: 'risk', label: 'Risk balance' }, { id: 'gov', label: 'Governance' }];
  const FIX = [
    { id: 's1', title: 'Rebalance the budget', description: 'Spread the cuts so the total fits the approved budget.', recommended: true },
    { id: 's2', title: 'Use Cooper’s suggestion', description: 'Apply the cut Cooper suggests.' },
  ];
  const CONF = [
    { id: 'q1', kind: 'question', gate: 'risk', title: 'High-risk projects over-weighted', description: 'Three high-risk projects take a third of the budget.', solutions: FIX, upload: true, answer: true },
    { id: 'q2', kind: 'question', gate: 'gov', title: 'Program spend above the cap', description: '41% of the budget sits in one program, 6 points over the cap.', solutions: FIX, answer: true },
    { id: 'w1', kind: 'warning', gate: 'gov', title: 'Projects will be re-scored', description: 'Projects using these criteria are re-scored when they are published.', okay: true },
  ];
  const TRACE = [
    { id: 'e1', kind: 'error', title: 'Budget no longer balanced', description: 'This change takes the total above the approved budget.', solutions: FIX },
    { id: 'e2', kind: 'error', title: 'No owner assigned', description: 'The project has no owner, so it can’t be submitted.', solutions: [{ id: 'a', title: 'Assign an owner now', description: 'Pick the person who answers for the project.', recommended: true }] },
    { id: 'w1', kind: 'warning', title: 'Reports may need updating', description: 'Dashboards don’t include this change yet.', okay: true },
    { id: 'n1', kind: 'note', title: 'Saved as a new draft version', description: 'Version history has the change.', okay: true },
  ];
  // Rows are full width (rowsWide): each panel is drawn at its real size.
  const Fit = ({ w, hgt, children }) => h('div', { style: { inlineSize: w + 'px', maxInlineSize: '100%', blockSize: hgt ? hgt + 'px' : undefined, flex: 'none', display: 'flex' } }, children);
  function Panel({ one, collapsed }) {
    const c = I.useIssueReport({ issues: one ? CONF.filter(i => i.kind === 'question') : CONF, gates: GATES });
    return h(I.SystemConfidence, { controller: c, defaultExpanded: !collapsed });
  }
  return {
    name: 'System confidence',
    rowsWide: true,
    try: {
      render: () => h('div', { style: { blockSize: '46rem', display: 'flex' } }, h(Panel, {})),
      code: 'const report = IFS.useIssueReport({ issues, gates });\n<IFS.SystemConfidence controller={report} />',
    },
    rows: {
      variants: [
        { name: 'One kind', text: 'Only open questions: the kind switch hides itself.', render: () => h(Fit, { w: 380, hgt: 640 }, h(Panel, { one: true })) },
      ],
      states: [
        { name: 'Collapsed', code: 'defaultExpanded={false}', text: 'Folded to a rail; the dot keeps the worst open kind in view.', render: () => h('div', { style: { blockSize: '8rem', display: 'flex' } }, h(Panel, { collapsed: true })) },
      ],
    },
  };
})();
