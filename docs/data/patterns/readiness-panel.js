/* Readiness panel pattern page (Dec 17 night, the component page layout; model: cooper.js). rows (variants / states): the panel's
   three variants and its parts, drawn live with the real kit by assets/component-page.js; generic content (one project in a planning
   app). One useIssueReport controller per example; READINESS_KINDS = blocking / warning / gap. page: the words (read by
   tools/gen-pages.mjs in Node, plain data) plus the anatomy and do / don't pictures. Catalyst-specific content only in inContext.
   The change variant is a docked panel (the floating drawer is deprecated), so it is drawn like the other two. */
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

  // In context: the prototype's strip above the app walks the flow; it is not product UI, so the shots hide it.
  const HIDE = "const st = document.querySelector('.strip'); if (st) st.style.display = 'none';";

  const PAGE = {
    overview: 'The system’s verdict on one record: is it ready to move on, and can it be trusted? One panel in three variants, for the author and for the reviewer. The title names the record: “Project readiness”, “Plan readiness”.',
    when: [
      'A record that has to pass checks before it moves on: a project, a plan, an asset.',
      'Right after a change the system thinks is wrong (after a change).',
      'The author checking a record before sending it (check).',
      'A reviewer deciding on someone else’s work (review).',
    ],
    whenNot: [
      'Explaining one value Cooper wrote: use the [Evidence chain](evidence-chain.html).',
      'A standing audit of everything: the panel is about this record, now.',
      'The record’s history: use [Activity](activity.html).',
      'Messages about other people’s work: use [Notifications](notifications.html).',
    ],
    variantsIntro: 'The three variants, then the parts they share.',
    statesIntro: 'One severity left, everything answered, collapsed, and a review that is blocked.',
    states: [
      '**Everything resolved (after a change):** the panel closes by itself.',
      '**Uploading an answer:** a skeleton row, then “Answered”.',
    ],
    anatomy: {
      render: () => h(Fit, { w: 380, hgt: 900 }, h(Check, {})),
      edge: '.ifs-readiness-panel',
      marks: ['.ifs-panel__header', '.ifs-trc-gates', '.ifs-trc-kinds', '.ifs-trc-issue', '.ifs-trc-solutions', '.ifs-trc-answer, .ifs-trc-actions'],
      parts: [
        { name: 'Header', text: '“{Record} readiness”, the evidence button and collapse. It never closes while blocking questions are open.' },
        { name: 'Readiness summary', text: 'The readiness % and one row per gate. Check and review only.' },
        { name: 'Severity switch', text: 'Blocking, Warnings and Gaps with counts; a severity with no questions hides.' },
        { name: 'Question card', text: 'One question at a time with ‹ ›, or all of them as a list.' },
        { name: 'Solutions', text: 'Cooper’s pick first, then the others. Nothing changes until the person picks one.' },
        { name: 'Other answers', text: 'My answer and Upload file, or Mark as reviewed for warnings and gaps.' },
      ],
    },
    steps: [
      '**A change goes wrong.** The panel (after a change) opens by itself with the blocking questions first.',
      '**Answer.** Pick a solution (“Applied”), write My answer, upload a file, or Mark as reviewed. The question gets a check; its gate turns Passed when all its questions are answered.',
      '**Undo.** Undo on an answered card reopens the question. Undo in the footer (after a change) takes the whole change back.',
      '**Check before sending.** Send for approval always works: with open questions it goes to the first one and says how many are left (rule 14.4).',
      '**Decide.** The reviewer reads the verdict and the sections, then approves or requests revisions in the page header ([Workflow](workflow.html)).',
      '**Ask why.** The evidence button opens the [Evidence chain](evidence-chain.html) in the panel’s place; closing it brings the panel back.',
    ],
    dd: [
      { kind: 'do', cap: 'Name the record in the title.', why: '“Project readiness” fits every step the project goes through.',
        render: () => h(Fit, { w: 380, hgt: 240 }, h(Change, {})) },
      { kind: 'dont', cap: 'Name the step or the next action.', why: '“Approval readiness” only fits one step; the next step is content in the panel.',
        render: () => h(Fit, { w: 380, hgt: 240 }, h(Change, { title: 'Approval readiness' })) },
      { kind: 'do', cap: 'Keep the panel open until its blocking questions are answered.', why: 'It collapses to its rail instead of closing.' },
      { kind: 'dont', cap: 'Let people dismiss a question the system raised.', why: 'A blocking question has to be answered to move on.' },
      { kind: 'do', cap: 'Show only the gates, checks and numbers this case has.', why: 'The panel is built from the case’s data (rule 9.10).' },
      { kind: 'dont', cap: 'Pad the panel with a fixed template.', why: 'Empty rows hide what matters.' },
      { kind: 'do', cap: 'Give a reviewer the review variant.', why: 'It leads with the verdict and what is behind it.' },
      { kind: 'dont', cap: 'Give a reviewer the check variant, or use after a change as a standing audit.', why: 'Each variant answers one person’s question at one moment.' },
    ],
    writing: [
      'Title: “{Record} readiness”, never the step.',
      'Question titles say what is wrong in a few words: “Spend above the approved budget”.',
      'Solutions start with a verb and say the effect: “Move $100K to next year”, “Keeps the scope”.',
      'One word for a finding: “question”, with a severity (blocking, warning, gap). Never “issue”, “error” or “finding” on screen.',
    ],
    placement: [
      'A docked panel at the end of the page, 380 wide; the content shrinks beside it (rule 3.18). On a canvas or map too: the canvas narrows.',
      'One panel on the end side at a time: the Evidence chain opens in its place.',
      'Collapsed, it folds to its rail at the end edge; the rail’s dot stays red while blocking questions are open.',
      '**Narrow screens:** below 1024 the panel opens over the content (rule 3.19). Solutions stack; the ‹ › pager stays on one line.',
    ],
    inContext: [
      { id: 'change', view: 'shape', title: 'After a change', cap: 'A change on the canvas raised blocking questions: the panel opened by itself.', alt: 'A Catalyst value framework on the canvas with the Readiness panel, after a change, listing blocking questions and Undo.', run: HIDE },
      { id: 'check', view: 'review', title: 'Check before sending', cap: 'The author sees readiness by gate and what is still open.', alt: 'A Catalyst framework review page with the Readiness panel, check variant, docked at the end.', run: HIDE },
      { id: 'review', view: 'reviewer', title: 'Review: ready to approve', cap: 'The reviewer gets the verdict first, then the sections behind it.', alt: 'A Catalyst framework seen by a reviewer, with the Readiness panel, review variant, at 100%.', run: HIDE },
      { id: 'blocked', view: 'reviewer', title: 'Review: blocked', cap: 'A failed gate leads, opened, with the facts behind it.', alt: 'The same reviewer screen with the Readiness panel at 40%: the budget gate failed and its section is open.',
        run: "const sw = [...document.querySelectorAll('.strip label, .strip button, .strip [role=switch]')].find(x => /Budget exceeded/.test(x.textContent || x.getAttribute('aria-label') || '')); sw && sw.click(); await new Promise(r => setTimeout(r, 800)); " + HIDE },
    ],
    related: {
      patterns: ['workflow', 'evidence-chain', 'canvas', 'activity'],
      components: ['ReadinessPanel', 'ConfidenceGates', 'IssueKindSwitch', 'IssueNavigator', 'IssueSolution', 'IssueAnswerField', 'ReadinessSection', 'ReadinessFacts', 'SourceCard', 'EvidenceButton'],
      later: [],
    },
    a11y: [
      'The panel never traps focus; after a change it collapses instead of closing.',
      'Send for approval with open questions moves focus to the first open question’s heading and announces the count.',
      'The severity switch is one tab stop with arrow keys; ‹ › are disabled at the ends.',
      'Severities and gates have words (“Blocking”, “Passed”, “Exceeded”), never colour alone (WCAG 1.4.1).',
      'Known gap: choosing a solution after a change drops focus to the page.',
    ],
  };

  return {
    name: 'Readiness panel',
    rowsWide: true,
    rows: {
      variants: [
        { name: 'Check', code: '<IFS.ReadinessPanel variant="check" title="Project readiness" controller={report} onEvidence={…} />', text: 'For the author before sending: the readiness summary (% and gates), then the questions to answer to move on.', render: () => h(Fit, { w: 380, hgt: 900 }, h(Check, {})) },
        { name: 'After a change', code: '<IFS.ReadinessPanel variant="change" title="Project readiness" controller={report} onUndo={…} />', text: 'Opens by itself after a change the system thinks is wrong: no summary, the questions the change raised, and Undo in the footer.', render: () => h(Fit, { w: 380, hgt: 700 }, h(Change, {})) },
        { name: 'Review', code: '<IFS.ReadinessPanel variant="review" title="Project readiness" summary={…} readiness={100} checks={…} sections={…} />', text: 'For the reviewer deciding on someone else’s work: the verdict, the gates, then sections that open.', render: () => h(Fit, { w: 380, hgt: 640 }, review(READY)) },
        { name: 'Readiness summary', code: '<IFS.ConfidenceGates controller={report} label="Readiness" />', text: 'The readiness % and one row per gate, shared by the check and review variants.', render: () => h(Gates, {}) },
        { name: 'Severity switch', code: '<IFS.IssueKindSwitch controller={report} />', text: 'Blocking, warnings and gaps with their counts; a severity with no questions hides.', render: () => h(Switch) },
        { name: 'Question card', code: '<IFS.IssueNavigator controller={report} />', text: 'One question at a time with ‹ ›: its solutions with Cooper’s pick first, then My answer and Upload file.', render: () => h(Card, {}) },
        { name: 'Question list', code: 'report.showAll()', text: 'All: every question of the severity as a numbered list; a check marks the answered ones.', render: () => h(Card, { list: true }) },
        { name: 'Solutions', code: '<IFS.IssueSolution title="…" description="…" recommended onSelect={…} />', text: 'Cooper’s recommended solution, another one, and an applied one (Undo shows on hover).', render: () => h(Narrow, null, h(I.Stack, { gap: '200' },
          h(I.IssueSolution, { ...BUDGET_FIX[0], onSelect: noop }), h(I.IssueSolution, { ...BUDGET_FIX[1], onSelect: noop }), h(I.IssueSolution, { ...BUDGET_FIX[2], onUndo: noop }))) },
        { name: 'My answer', code: '<IFS.IssueAnswerField onSubmit={…} onCancel={…} />', text: 'When no solution fits: the person writes their own answer; Enter saves, Esc cancels.', render: () => h(Narrow, null, h(I.IssueAnswerField, { autoFocus: false, defaultValue: 'Keep the budget; scope is cut in Phase 2', onSubmit: noop, onCancel: noop })) },
      ],
      states: [
        { name: 'Check, one severity', code: 'issues={blockingOnly}', text: 'Only blocking questions are open, so the severity switch hides itself.', render: () => h(Fit, { w: 380, hgt: 700 }, h(Check, { issues: CHECK.filter(x => x.kind === 'blocking') })) },
        { name: 'Check, all resolved', code: 'every issue has a status', text: 'Every question answered: 100%, every gate Passed, ready to send.', render: () => h(Fit, { w: 380, hgt: 520 }, h(Check, { issues: resolved(CHECK) })) },
        { name: 'After a change, collapsed', code: 'variant="change" defaultExpanded={false}', text: 'It never closes while blocking questions are open: it folds to its rail.', render: () => h(Fit, { w: 380 }, h(Change, { defaultExpanded: false })) },
        { name: 'Review, blocked', code: 'readiness={40} defaultOpenSections={["budget"]}', text: 'A failed gate leads, opened, with the facts behind it.', render: () => h(Fit, { w: 380, hgt: 980 }, review(BLOCKED)) },
        { name: 'Collapsed rail', code: 'variant="review" expanded={false} dot="error"', text: 'Folded to the rail; the dot stays red while blocking questions are open.', render: () => h('div', { style: { blockSize: '10rem', display: 'flex' } }, review({ ...BLOCKED, expanded: false, onExpandedChange: noop, dot: 'error' })) },
        { name: 'Readiness summary, all passed', code: 'every gate resolved', text: 'Every gate reads Passed and the ring is full.', render: () => h(Gates, { done: true }) },
      ],
    },
    page: PAGE,
  };
})();
