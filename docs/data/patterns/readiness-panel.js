/* Readiness panel pattern showcase (Dec 17, owner): the panel's three variants and its parts on their own, with no app around it.
   Generic content (one project in a planning app), part names for controls. Every visual is the real kit (IFS.*); drawn by
   assets/component-page.js. One useIssueReport controller per example; READINESS_KINDS = blocking / warning / gap. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  const KINDS = I.READINESS_KINDS;
  const TITLE = 'Project readiness';

  const GATES = [{ id: 'budget', label: 'Budget' }, { id: 'schedule', label: 'Schedule' }, { id: 'risk', label: 'Risk' }, { id: 'owner', label: 'Ownership' }];
  const BUDGET_FIX = [
    { id: 's1', title: 'Reduce the budget to the limit', description: 'Lowers the plan to the approved $1.2M.', recommended: true },
    { id: 's2', title: 'Move $100K to next year', description: 'Keeps the scope; spreads the spend over two years.' },
    { id: 's3', title: 'Ask for a budget increase', description: 'Sends a request to the finance lead.' },
  ];
  const RISK_FIX = [
    { id: 'r1', title: 'Raise the risk rating to High', description: 'Matches similar projects from last year.', recommended: true },
    { id: 'r2', title: 'Keep Medium and explain why', description: 'Adds your reason to the project record.' },
  ];
  const CHECK = [
    { id: 'b1', kind: 'blocking', gate: 'budget', title: 'Spend above the approved budget', description: '$1.3M is planned against a $1.2M budget.', solutions: BUDGET_FIX, upload: true, answer: true },
    { id: 'b2', kind: 'blocking', gate: 'risk', title: 'Risk rating looks too low', description: 'Similar projects were rated High risk.', solutions: RISK_FIX, answer: true },
    { id: 'w1', kind: 'warning', gate: 'schedule', title: 'Start date overlaps another project', description: 'Office upgrade uses the same team in March.', okay: true },
    { id: 'g1', kind: 'gap', gate: 'owner', title: 'No executive sponsor named', description: 'Add the sponsor before the project is sent.', okay: true },
  ];
  const CHANGE = [
    { id: 'e1', kind: 'blocking', title: 'Budget is above the limit', description: 'This change takes the portfolio total above the yearly limit.', solutions: BUDGET_FIX },
    { id: 'e2', kind: 'blocking', title: 'Cost estimate is missing', description: 'The new phase has no cost estimate, so its budget can’t be checked.',
      solutions: [{ id: 'a', title: 'Add a cost estimate now', description: 'Enter or upload at least one estimate.', recommended: true }, { id: 'b', title: 'Copy the estimate from Phase 1', description: 'Uses $640K as a starting point.' }] },
    { id: 'w1', kind: 'warning', title: 'Reports may need updating', description: 'Spend by quarter doesn’t include the new phase yet.', okay: true },
    { id: 'g1', kind: 'gap', title: 'Saved as a new draft', description: 'Version history has the change.', okay: true },
  ];
  const resolved = list => list.map(x => ({ ...x, status: x.okay ? { viewed: true } : { applied: x.solutions ? x.solutions[0].id : undefined, answer: x.solutions ? undefined : 'Done' } }));

  // Rows are full width (rowsWide): each panel is drawn at its real size in a box of fixed height.
  const Fit = ({ w, hgt, children }) => h('div', { style: { inlineSize: w + 'px', maxInlineSize: '100%', blockSize: hgt ? hgt + 'px' : undefined, flex: 'none', display: 'flex' } }, children);
  const Narrow = ({ children }) => h('div', { style: { inlineSize: '100%', maxInlineSize: '22rem' } }, children);

  function Check({ issues = CHECK, ...p }) {
    const c = I.useIssueReport({ issues, gates: GATES, kinds: KINDS });
    return h(I.ReadinessPanel, { variant: 'check', title: TITLE, controller: c, onEvidence: noop, ...p });
  }
  function Change(p) {
    const c = I.useIssueReport({ issues: CHANGE, kinds: KINDS });
    return h(I.ReadinessPanel, { variant: 'change', title: TITLE, controller: c, onUndo: () => I.snackbar({ message: 'Change undone' }), ...p });
  }
  // The floating drawer sits in the end slot of whatever it floats over (a canvas, a map); here a bounded stand-in surface.
  const OverSurface = ({ children }) => h('div', { style: { position: 'relative', inlineSize: '100%', blockSize: '700px', overflow: 'hidden', borderRadius: 'var(--radius-container)', background: 'var(--color-surface-canvas)', boxShadow: 'inset 0 0 0 var(--border-width-default) var(--color-border-soft)' } },
    h('div', { style: { position: 'absolute', insetBlockStart: 'var(--space-300)', insetInlineEnd: 'var(--space-300)' } }, children));

  // Review variant: the reviewer's verdict and the sections behind it
  const P = t => h('p', null, t);
  const facts = rows => h(I.ReadinessFacts, { rows });
  const NOTES = h(I.Stack, { gap: '200' },
    h(I.SourceCard, { type: 'user', user: { name: 'Sam Lee', initials: 'SL', type: 'green' } }, '“The vendor quotes match the estimate. Fine to go ahead from finance.”'),
    h(I.SourceCard, { type: 'user', user: { name: 'Riley Chen', initials: 'RC', type: 'orange' } }, '“Please confirm the team is free in March before this starts.”'));
  const sections = blocked => [
    ...(blocked ? [{ id: 'budget', title: 'Budget check', badge: { label: 'Over by $140K', tone: 'danger' }, content: h(React.Fragment, null,
      P('The proposed cost is over the budget approved for this project.'),
      facts([['Approved budget', '$1.20M'], ['Proposed cost', '$1.34M'], ['Over by', '$140K', 'danger'], ['Requires', 'Finance sign-off']])) }] : []),
    { id: 'impact', title: 'Portfolio impact', badge: { label: '+4.8%', tone: 'success', icon: 'arrow-caret-up-filled' }, content: facts([['Current', '$24.6M'], ['Proposed', '$25.8M'], ['Change', '+4.8%', 'success']]) },
    { id: 'rescored', title: 'Projects re-ranked', badge: '42', content: facts([['Moved up', '12'], ['Moved down', '9'], ['Unchanged', '21']]) },
    { id: 'risks', title: 'Flagged risks', badge: { label: '1 resolved', tone: 'success' }, content: P('The overlap with Office upgrade was checked and resolved by the project owner.') },
    { id: 'notes', title: 'Reviewer notes', count: 2, content: NOTES },
  ];
  const READY = { summary: { title: 'Ready to approve', text: 'Every check passed. Portfolio value rises 4.8% and 42 projects are re-ranked.' }, readiness: 100,
    checks: GATES.map(g => ({ label: g.label, end: 'Passed' })), sections: sections(false) };
  const BLOCKED = { summary: { title: 'Budget exceeded', text: 'The proposed cost is $140K over the approved budget. Finance has to sign off before approval.' }, readiness: 40,
    checks: [{ label: 'Budget', type: 'error', end: 'Exceeded' }, { label: 'Schedule', end: 'Passed' }, { label: 'Risk', end: 'Passed' }, { label: 'Ownership', end: 'Passed' }],
    sections: sections(true), defaultOpenSections: ['budget'] };
  const review = p => h(I.ReadinessPanel, { variant: 'review', title: TITLE, onEvidence: noop, ...p });

  // The parts on their own
  function Gates({ done }) {
    const c = I.useIssueReport({ issues: done ? resolved(CHECK) : CHECK, gates: GATES, kinds: KINDS });
    return h(Narrow, null, h(I.ConfidenceGates, { controller: c, label: 'Readiness' }));
  }
  function Switch() {
    const c = I.useIssueReport({ issues: CHECK, gates: GATES, kinds: KINDS });
    return h(Narrow, null, h(I.IssueKindSwitch, { controller: c }));
  }
  function Card({ list }) {
    const c = I.useIssueReport({ issues: CHECK.map((x, i) => (i === 1 && list ? { ...x, status: { applied: 'r1' } } : x)), gates: GATES, kinds: KINDS });
    React.useEffect(() => { if (list) c.showAll(); }, []);
    return h(Narrow, null, h(I.IssueNavigator, { controller: c }));
  }

  return {
    name: 'Readiness panel',
    rowsWide: true,
    rows: {
      types: [
        { name: 'Check', code: '<IFS.ReadinessPanel variant="check" title="Project readiness" controller={report} onEvidence={…} />', text: 'For the author before sending: readiness by gate, then the questions to answer to move on.', render: () => h(Fit, { w: 380, hgt: 900 }, h(Check, {})) },
        { name: 'Check, one severity', code: 'issues={blockingOnly}', text: 'Only blocking questions are open, so the severity switch hides itself.', render: () => h(Fit, { w: 380, hgt: 700 }, h(Check, { issues: CHECK.filter(x => x.kind === 'blocking') })) },
        { name: 'Check, all resolved', code: 'every issue has a status', text: 'Every question answered: 100%, every gate Passed, ready to send.', render: () => h(Fit, { w: 380, hgt: 520 }, h(Check, { issues: resolved(CHECK) })) },
        { name: 'Change, drawer', code: '<IFS.ReadinessPanel variant="change" title="Project readiness" controller={report} onUndo={…} />', text: 'Opens by itself after a change the system thinks is wrong, floating over a canvas or map; Undo takes the change back.', render: () => h(OverSurface, null, h(Fit, { w: 380 }, h(Change, {}))) },
        { name: 'Change, sidebar', code: 'variant="change" type="sidebar"', text: 'The same questions as a side panel, on a page with content beside it.', render: () => h(Fit, { w: 380, hgt: 700 }, h(Change, { type: 'sidebar' })) },
        { name: 'Change, collapsed', code: 'variant="change" defaultExpanded={false}', text: 'It never closes while blocking questions are open: it folds to its title bar.', render: () => h(Fit, { w: 380 }, h(Change, { defaultExpanded: false })) },
        { name: 'Review, ready', code: '<IFS.ReadinessPanel variant="review" title="Project readiness" summary={…} readiness={100} checks={…} sections={…} />', text: 'For the reviewer deciding on someone else’s work: the verdict, the gates, then sections that open.', render: () => h(Fit, { w: 380, hgt: 640 }, review(READY)) },
        { name: 'Review, blocked', code: 'readiness={40} defaultOpenSections={["budget"]}', text: 'A failed gate leads, opened, with the facts behind it.', render: () => h(Fit, { w: 380, hgt: 980 }, review(BLOCKED)) },
        { name: 'Collapsed rail', code: 'variant="review" expanded={false} dot="error"', text: 'Folded to the rail; the dot stays red while blocking questions are open.', render: () => h('div', { style: { blockSize: '10rem', display: 'flex' } }, review({ ...BLOCKED, expanded: false, onExpandedChange: noop, dot: 'error' })) },
        { name: 'Readiness summary', code: '<IFS.ConfidenceGates controller={report} label="Readiness" />', text: 'The readiness % and one row per gate, shared by the check and review variants.', render: () => h(Gates, {}) },
        { name: 'Readiness summary, all passed', code: 'every gate resolved', text: 'Every gate reads Passed and the ring is full.', render: () => h(Gates, { done: true }) },
        { name: 'Severity switch', code: '<IFS.IssueKindSwitch controller={report} />', text: 'Blocking, warnings and gaps with their counts; a severity with no questions hides.', render: () => h(Switch) },
        { name: 'Question card', code: '<IFS.IssueNavigator controller={report} />', text: 'One question at a time with ‹ ›: its solutions with Cooper’s pick first, then My answer and Upload file.', render: () => h(Card, {}) },
        { name: 'Question list', code: 'report.showAll()', text: 'All: every question of the severity as a numbered list; a check marks the answered ones.', render: () => h(Card, { list: true }) },
        { name: 'Solutions', code: '<IFS.IssueSolution title="…" description="…" recommended onSelect={…} />', text: 'Cooper’s recommended solution, another one, and an applied one (Undo shows on hover).', render: () => h(Narrow, null, h(I.Stack, { gap: '200' },
          h(I.IssueSolution, { ...BUDGET_FIX[0], onSelect: noop }), h(I.IssueSolution, { ...BUDGET_FIX[1], onSelect: noop }), h(I.IssueSolution, { ...BUDGET_FIX[2], onUndo: noop }))) },
        { name: 'My answer', code: '<IFS.IssueAnswerField onSubmit={…} onCancel={…} />', text: 'When no solution fits: the person writes their own answer; Enter saves, Esc cancels.', render: () => h(Narrow, null, h(I.IssueAnswerField, { autoFocus: false, defaultValue: 'Keep the budget; scope is cut in Phase 2', onSubmit: noop, onCancel: noop })) },
      ],
    },
  };
})();
