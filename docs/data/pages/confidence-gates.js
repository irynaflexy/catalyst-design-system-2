/* Confidence gates page spec (Dec 11). Try it = approval readiness with gates still open; rows = open and all passed.
   Real kit (IFS.*): IFS.useIssueReport drives it. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
const GATES = [{ id: 'obj', label: 'Weighting' }, { id: 'align', label: 'Alignment' }, { id: 'risk', label: 'Risk balance' }, { id: 'gov', label: 'Governance' }];
  const FIX = [
    { id: 's1', title: 'Rebalance all weights', description: 'Spread the weights so the total returns to 100%.', recommended: true },
    { id: 's2', title: 'Use Cooper’s suggested weight', description: 'Apply a weight based on the current projects.' },
  ];
  const CONF = [
    { id: 'q1', kind: 'question', gate: 'risk', title: 'Technology over-weighted', description: 'The new weighting pulls most of the budget into Technology.', solutions: FIX, upload: true, answer: true },
    { id: 'q2', kind: 'question', gate: 'gov', title: 'Facilities spend above the cap', description: '41% of the budget sits in one category, 6 points over the cap.', solutions: FIX, answer: true },
    { id: 'w1', kind: 'warning', gate: 'gov', title: 'Projects will be re-scored', description: 'Projects using these weights are re-scored when they are published.', okay: true },
  ];
  const TRACE = [
    { id: 'e1', kind: 'error', title: 'Weighting is no longer balanced', description: 'Adding this category takes the total weight above 100%.', solutions: FIX },
    { id: 'e2', kind: 'error', title: 'Scoring is not set up', description: 'The category has no scoring criteria, so it adds no benefit.', solutions: [{ id: 'a', title: 'Set up scoring now', description: 'Add at least one criterion.', recommended: true }] },
    { id: 'w1', kind: 'warning', title: 'Reports may need updating', description: 'Dashboards don’t include this category yet.', okay: true },
    { id: 'n1', kind: 'note', title: 'Saved as a new draft version', description: 'Version history has the change.', okay: true },
  ];
  const DONE = CONF.map(x => ({ ...x, status: x.okay ? { viewed: true } : { applied: 's1' } }));
  function Gates({ done }) {
    const c = I.useIssueReport({ issues: done ? DONE : CONF, gates: GATES });
    return h('div', { style: { inlineSize: '100%', maxInlineSize: '22rem' } }, h(I.ConfidenceGates, { controller: c }));
  }
  return {
    name: 'Confidence gates',
    try: {
      render: () => h(Gates, {}),
      code: 'const report = IFS.useIssueReport({ issues, gates });\n<IFS.ConfidenceGates controller={report} />',
    },
    rows: {
      variants: [
        { name: 'Gates open', text: 'Each open gate shows how many of its issues are resolved, per kind.', render: () => h(Gates, {}) },
        { name: 'All passed', text: 'Every gate reads Passed and readiness is full.', render: () => h(Gates, { done: true }) },
      ],
    },
  };
})();
