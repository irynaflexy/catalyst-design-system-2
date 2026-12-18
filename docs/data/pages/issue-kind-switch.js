/* Issue kind switch page spec (Dec 11). Try it = the switch between open questions and warnings; rows = two or three kinds.
   Real kit (IFS.*): IFS.useIssueReport drives it. It hides itself when only one kind has issues. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
const GATES = [{ id: 'obj', label: 'Budget' }, { id: 'align', label: 'Schedule' }, { id: 'risk', label: 'Risk' }, { id: 'gov', label: 'Approvals' }];
  const FIX = [
    { id: 's1', title: 'Reduce the budget to the limit', description: 'Lower the budget so it matches the approved amount.', recommended: true },
    { id: 's2', title: 'Use Cooper’s suggested budget', description: 'Apply a budget based on similar projects.' },
  ];
  const CONF = [
    { id: 'q1', kind: 'question', gate: 'risk', title: 'Risk rating looks too low', description: 'Similar projects were rated high risk.', solutions: FIX, upload: true, answer: true },
    { id: 'q2', kind: 'question', gate: 'gov', title: 'Spend above the approved budget', description: '$1.3M is planned against a $1.2M budget.', solutions: FIX, answer: true },
    { id: 'w1', kind: 'warning', gate: 'gov', title: 'Forecast will be recalculated', description: 'Reports using this project refresh when it is saved.', okay: true },
  ];
  const TRACE = [
    { id: 'e1', kind: 'error', title: 'Budget is above the limit', description: 'This project takes the portfolio total above the annual limit.', solutions: FIX },
    { id: 'e2', kind: 'error', title: 'Cost estimate is missing', description: 'The project has no cost estimate, so its budget can’t be checked.', solutions: [{ id: 'a', title: 'Add a cost estimate', description: 'Upload or enter at least one estimate.', recommended: true }] },
    { id: 'w1', kind: 'warning', title: 'Reports may need updating', description: 'Dashboards don’t include this project yet.', okay: true },
    { id: 'n1', kind: 'note', title: 'Saved as a new draft', description: 'Version history has the change.', okay: true },
  ];
  function Switch({ trace }) {
    const c = I.useIssueReport(trace ? { issues: TRACE, kinds: I.TRACE_KINDS } : { issues: CONF, gates: GATES });
    return h(I.IssueKindSwitch, { controller: c });
  }
  // Rows are full width (rowsWide): each panel is drawn at its real size.
  const Fit = ({ w, hgt, children }) => h('div', { style: { inlineSize: w + 'px', maxInlineSize: '100%', blockSize: hgt ? hgt + 'px' : undefined, flex: 'none', display: 'flex' } }, children);
  return {
    name: 'Issue kind switch',
    rowsWide: true,
    try: {
      render: () => h('div', { style: { inlineSize: '100%', maxInlineSize: '22rem' } }, h(Switch, {})),
      code: 'const report = IFS.useIssueReport({ issues });\n<IFS.IssueKindSwitch controller={report} />',
    },
    rows: {
      variants: [
        { name: 'Two kinds', code: 'kinds={IFS.CONFIDENCE_KINDS}', text: 'Open questions and warnings, in System confidence. The default.', render: () => h(Fit, { w: 300 }, h(Switch, {})) },
        { name: 'Three kinds', code: 'kinds={IFS.TRACE_KINDS}', text: 'Errors, warnings and notes, in the Trace report.', render: () => h(Fit, { w: 300 }, h(Switch, { trace: true })) },
      ],
    },
  };
})();
