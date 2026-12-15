/* Trace report page spec (Dec 11). Try it = the floating drawer after a change the system considers wrong; rows = sidebar and collapsed.
   Real kit (IFS.*): IFS.useIssueReport drives it. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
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
      render: () => h(Report, {}),
      code: 'const report = IFS.useIssueReport({ issues, kinds: IFS.TRACE_KINDS });\n<IFS.TraceReport controller={report} onUndo={…} />',
    },
    rows: {
      variants: [
        { name: 'Drawer', code: 'type="drawer"', text: 'Floats over a canvas; it collapses but never closes. The default.', render: () => h(Fit, { w: 380 }, h(Report, {})) },
        { name: 'Sidebar', code: 'type="sidebar"', text: 'A side panel on pages with content beside it.', render: () => h(Fit, { w: 380, hgt: 640 }, h(Report, { type: 'sidebar' })) },
      ],
      states: [
        { name: 'Collapsed', code: 'defaultExpanded={false}', text: 'Only the title bar, until it is opened again.', render: () => h(Fit, { w: 380 }, h(Report, { defaultExpanded: false })) },
      ],
    },
  };
})();
