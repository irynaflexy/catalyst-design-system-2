/* Readiness evaluation page spec (Dec 11). Try it = the sidebar content in its Panel for a project that is over budget; rows = ready and blocked.
   Real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const facts = rows => h(I.ReadinessFacts, { rows });
  const P = t => h('p', null, t);
  const sections = blocked => [
    ...(blocked ? [{ id: 'budget', title: 'Budget check', badge: { label: 'Over by $140K', tone: 'danger' }, content: h(React.Fragment, null,
      P('The proposed cost is over the approved budget for this project.'),
      facts([['Approved budget', '$2.10M'], ['Proposed cost', '$2.24M'], ['Over by', '$140K', 'danger']])) }] : []),
    { id: 'impact', title: 'Portfolio impact', badge: { label: '+4.8%', tone: 'success', icon: 'arrow-caret-up-filled' }, content: facts([['Current', '$2.14M'], ['Proposed', '$2.24M'], ['Change', '+4.8%', 'success']]) },
    { id: 'rescored', title: 'Projects re-scored', badge: '1,621', content: facts([['Gained', '357'], ['Lost', '519'], ['Unchanged', '745']]) },
    { id: 'notes', title: 'Reviewer notes', count: 0, content: P('No reviewer notes yet.') },
  ];
  const READY = { summary: { title: 'Ready to approve', text: 'Every check passed. Portfolio value rises 4.8% with 1,621 projects re-scored.' }, readiness: 100,
    checks: [{ label: 'Cost estimate', end: 'Passed' }, { label: 'Schedule', end: 'Passed' }, { label: 'Risk review', end: 'Passed' }], sections: sections(false) };
  const BLOCKED = { summary: { title: 'Budget exceeded', text: 'The proposed cost is $140K over the approved budget.' }, readiness: 40,
    checks: [{ label: 'Cost estimate', end: 'Passed' }, { label: 'Schedule', end: 'Passed' }, { label: 'Budget check', type: 'warning', end: 'Exceeded' }],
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
