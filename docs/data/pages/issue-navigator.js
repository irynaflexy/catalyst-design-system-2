/* Issue navigator page spec (Dec 11). Try it = one issue with its fixes, stepped through with the pager; rows = the list view.
   Real kit (IFS.*): IFS.useIssueReport drives it. */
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
