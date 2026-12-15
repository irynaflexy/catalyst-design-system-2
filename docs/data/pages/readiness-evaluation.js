/* Readiness evaluation page spec (Dec 11). Try it = the sidebar content in its Panel for a plan that is over budget; rows = ready and blocked.
   Real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const facts = rows => h(I.ReadinessFacts, { rows });
  const P = t => h('p', null, t);
  const sections = blocked => [
    ...(blocked ? [{ id: 'budget', title: 'Budget check', badge: { label: 'Over by $140M', tone: 'danger' }, content: h(React.Fragment, null,
      P('Proposed spend is over the FY27 capital budget approved for this plan.'),
      facts([['Approved FY27 budget', '$2.10B'], ['Proposed spend', '$2.24B'], ['Over by', '$140M', 'danger']])) }] : []),
    { id: 'impact', title: 'Portfolio impact', badge: { label: '+4.8%', tone: 'success', icon: 'arrow-caret-up-filled' }, content: facts([['Current', '$2.14B'], ['Proposed', '$2.24B'], ['Change', '+4.8%', 'success']]) },
    { id: 'rescored', title: 'Investments re-scored', badge: '1,621', content: facts([['Gained', '357'], ['Lost', '519'], ['Unchanged', '745']]) },
    { id: 'notes', title: 'Reviewer notes', count: 0, content: P('No reviewer notes yet.') },
  ];
  const READY = { summary: { title: 'Ready to approve', text: 'Every check passed. Portfolio value rises 4.8% with 1,621 investments re-scored.' }, readiness: 100,
    checks: [{ label: 'Objective weighting', end: 'Passed' }, { label: 'Strategic alignment', end: 'Passed' }, { label: 'Risk balance', end: 'Passed' }], sections: sections(false) };
  const BLOCKED = { summary: { title: 'Budget exceeded', text: 'Proposed spend is $140M over the approved FY27 capital budget.' }, readiness: 40,
    checks: [{ label: 'Objective weighting', end: 'Passed' }, { label: 'Strategic alignment', end: 'Passed' }, { label: 'Budget check', type: 'warning', end: 'Exceeded' }],
    sections: sections(true), defaultOpenSections: ['budget'] };
  const inPanel = p => h(I.Panel, { title: 'Readiness evaluation' }, h(I.ReadinessEvaluation, p));
  // Rows are full width (rowsWide): each panel is drawn at its real size.
  const Fit = ({ w, hgt, children }) => h('div', { style: { inlineSize: w + 'px', maxInlineSize: '100%', blockSize: hgt ? hgt + 'px' : undefined, flex: 'none', display: 'flex' } }, children);
  return {
    name: 'Readiness evaluation',
    rowsWide: true,
    try: {
      render: () => h('div', { style: { blockSize: '42rem', display: 'flex' } }, inPanel(BLOCKED)),
      code: '<IFS.Panel title="Readiness evaluation"><IFS.ReadinessEvaluation summary={summary} readiness={40} checks={checks} sections={sections} defaultOpenSections={[\'budget\']} /></IFS.Panel>',
    },
    rows: {
      variants: [
        { name: 'Ready', code: 'readiness={100}', text: 'Every check passed: the summary says it is ready to approve.', render: () => h(Fit, { w: 360, hgt: 620 }, inPanel(READY)) },
        { name: 'Blocked', code: 'readiness={40}', text: 'A failed check leads, opened, with the facts behind it.', render: () => h(Fit, { w: 360, hgt: 620 }, inPanel(BLOCKED)) },
      ],
    },
  };
})();
