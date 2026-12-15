/* Issue navigator page spec (Dec 11). Try it = one issue with its fixes, stepped through with the pager; rows = the list view.
   Real kit (IFS.*): IFS.useIssueReport drives it. */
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
  function Nav({ list, resolvedFirst }) {
    const issues = resolvedFirst ? TRACE.map((x, i) => (i === 0 ? { ...x, status: { applied: 's1' } } : x)) : TRACE;
    const c = I.useIssueReport({ issues, kinds: I.TRACE_KINDS });
    React.useEffect(() => { if (list) c.showAll(); }, []);
    return h('div', { style: { inlineSize: '100%', maxInlineSize: '22rem' } }, h(I.IssueNavigator, { controller: c }));
  }
  return {
    name: 'Issue navigator',
    try: {
      render: () => h(Nav, {}),
      code: 'const report = IFS.useIssueReport({ issues, kinds: IFS.TRACE_KINDS });\n<IFS.IssueNavigator controller={report} />',
    },
    rows: {
      variants: [
        { name: 'One by one', text: 'The pager steps through issues; each shows its fixes. The default.', render: () => h(Nav, { resolvedFirst: true }) },
        { name: 'All', code: 'report.showAll()', text: 'Every issue of the kind as a numbered list; a click opens one.', render: () => h(Nav, { list: true, resolvedFirst: true }) },
      ],
    },
  };
})();
