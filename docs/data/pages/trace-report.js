/* Trace report page spec (Dec 11). Try it = the docked panel after a change the system considers wrong (DRAWER-STD, owner Dec 17: was the floating
   drawer, which works until 3.0 and warns); rows = collapsed.
   Real kit (IFS.*): IFS.useIssueReport drives it. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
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
  function Report(p) {
    const c = I.useIssueReport({ issues: TRACE, kinds: I.TRACE_KINDS });
    return h(I.TraceReport, { controller: c, onUndo: noop, ...p });
  }
  return {
    name: 'Trace report',
    rowsWide: true,
    try: {
      render: () => h(Fit, { w: 380, hgt: 640 }, h(Report, { type: 'sidebar' })),
      code: 'const report = IFS.useIssueReport({ issues, kinds: IFS.TRACE_KINDS });\n<IFS.TraceReport controller={report} onUndo={…} />',
    },
    rows: {
      variants: [
        { name: 'Docked panel', code: 'panel={…}', text: 'The AppShell push panel, on pages and on a canvas: the content narrows beside it. It collapses to its rail but never closes while questions are open.', render: () => h(Fit, { w: 380, hgt: 640 }, h(Report, { type: 'sidebar' })) },
      ],
      states: [
        { name: 'Collapsed', code: 'defaultExpanded={false}', text: 'Only the rail, until it is opened again.', render: () => h(Fit, { w: 380, hgt: 640 }, h(Report, { type: 'sidebar', defaultExpanded: false })) },
      ],
    },
  };
})();
