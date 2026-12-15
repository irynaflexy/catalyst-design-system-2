/* Issue kind switch page spec (Dec 11). Try it = the switch between open questions and warnings; rows = two or three kinds.
   Real kit (IFS.*): IFS.useIssueReport drives it. It hides itself when only one kind has issues. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
const GATES = [{ id: 'obj', label: 'Objective weighting' }, { id: 'align', label: 'Strategic alignment' }, { id: 'risk', label: 'Risk balance' }, { id: 'gov', label: 'Governance flags' }];
  const FIX = [
    { id: 's1', title: 'Rebalance all objective weights', description: 'Spread the weights so the total returns to 100%.', recommended: true },
    { id: 's2', title: 'Use Cooper’s suggested weight', description: 'Apply a weight based on the current objectives.' },
  ];
  const CONF = [
    { id: 'q1', kind: 'question', gate: 'risk', title: 'Wildfire risk over-weighted', description: 'The new weighting pulls capital into ignition mitigation.', solutions: FIX, upload: true, answer: true },
    { id: 'q2', kind: 'question', gate: 'gov', title: 'Corridor spend above the cap', description: '41% of capital sits in one corridor, 6 points over the cap.', solutions: FIX, answer: true },
    { id: 'w1', kind: 'warning', gate: 'gov', title: 'Investments will be re-scored', description: 'Investments using this framework are re-scored when it is published.', okay: true },
  ];
  const TRACE = [
    { id: 'e1', kind: 'error', title: 'Weighting is no longer balanced', description: 'Adding this objective takes the total weight above 100%.', solutions: FIX },
    { id: 'e2', kind: 'error', title: 'Measures are not set up', description: 'The objective has no measures, so it adds no value.', solutions: [{ id: 'a', title: 'Set up measures now', description: 'Link at least one measure.', recommended: true }] },
    { id: 'w1', kind: 'warning', title: 'Reports may need updating', description: 'Dashboards don’t include this objective yet.', okay: true },
    { id: 'n1', kind: 'note', title: 'Saved as a new draft version', description: 'Version history has the change.', okay: true },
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
