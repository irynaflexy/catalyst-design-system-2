/* TimelineChart page spec (Dec 11; Dec 17 checklist pass): a Gantt of phases on a quarterly axis. Real kit only.
   The rows draw one year at 0.8 scale so it fits the picture column; Try it and the anatomy draw it across the page. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const groups = ['2027', '2028', '2029'].map(y => ({ label: y, slots: ['Q1', 'Q2', 'Q3', 'Q4'] }));
  const tasks = [
    { title: 'Requirements', label: 'Q1 2027', start: 0, end: 0.8 },
    { title: 'Vendor selection', label: 'Q1 2027', start: 0.6, end: 1.8 },
  ];
  const phases = [
    { id: 1, title: 'Design', subtitle: 'Internal', color: 1, start: 0, end: 1.8, tasks, defaultExpanded: true },
    { id: 2, title: 'Procurement', subtitle: 'Vendor', color: 3, start: 2, end: 4.5 },
    { id: 3, title: 'Delivery', badge: '6 weeks behind', color: 7, start: 4.5, end: 9.5 },
    { id: 4, title: 'Handover', subtitle: 'Internal', color: 9, start: 9.5, end: 11.5 },
  ];
  const full = node => h('div', { style: { inlineSize: '100%' } }, node);
  // one year (four quarters) for the rows
  const YEAR = groups.slice(0, 1);
  const P1 = [
    { id: 1, title: 'Phase 1', subtitle: 'Internal', color: 1, start: 0, end: 1.5 },
    { id: 2, title: 'Phase 2', subtitle: 'Vendor', color: 3, start: 1.2, end: 3.6 },
  ];
  // drawn at 0.8 so the quarter labels get room next to the fixed phase column (picture scale only)
  const year = (ph, extra) => h('div', { style: { inlineSize: '100%', zoom: 0.8 } }, h(I.TimelineChart, Object.assign({ groups: YEAR, phases: ph || P1 }, extra)));
  return {
    name: 'TimelineChart',
    try: {
      wide: true,
      render: () => full(h(I.TimelineChart, { groups, phases })),
      code: '<IFS.TimelineChart groups={[{ label: \'2027\', slots: [\'Q1\', \'Q2\', \'Q3\', \'Q4\'] }, …]} phases={phases} />',
    },
    rows: {
      variants: [
        { name: 'Phases', code: 'phases={…}', text: 'One row per phase, with a bar from its start to its end. Overlapping bars show parallel work.', render: () => year() },
        { name: 'With tasks', code: 'tasks={…}', text: 'A phase opens to list its tasks, each with its own bar.', render: () => year([Object.assign({}, P1[0], { tasks: [{ title: 'Task 1', label: 'Q1 2027', start: 0, end: 0.8 }, { title: 'Task 2', label: 'Q2 2027', start: 0.6, end: 1.5 }], defaultExpanded: true })]) },
        { name: 'Behind schedule', code: 'badge="6 weeks behind"', text: 'A red badge after the phase name.', render: () => year([Object.assign({}, P1[1], { subtitle: undefined, badge: '6 weeks behind' })]) },
        { name: 'Header tools', code: 'sort filter hint', text: 'The phase header can sort, filter and explain, like a table header. All off by default.', render: () => year(P1, { sort: 'asc', onSort: () => {}, filter: { applied: false, onClick: () => {} }, hint: 'The phases of the project.' }) },
      ],
      states: [
        { name: 'Rest', text: 'Every phase and bar at rest.', render: () => year() },
        { name: 'Phase hover', code: "state: 'hover'", text: 'The row takes the hover fill and shows its actions.', render: () => year([Object.assign({}, P1[0], { state: 'hover', onAdd: () => {}, onMore: () => {} }), P1[1]]) },
        { name: 'Phase open', code: 'defaultExpanded', text: 'Its tasks show under it; the caret points down.', render: () => year([Object.assign({}, P1[0], { tasks: [{ title: 'Task 1', label: 'Q1 2027', start: 0, end: 0.8 }], defaultExpanded: true }), P1[1]]) },
      ],
    },
    anatomy: {
      render: () => full(h(I.TimelineChart, { groups: groups.slice(0, 2), phases: [
        { id: 1, title: 'Design', subtitle: 'Internal', color: 1, start: 0, end: 1.8, tasks: tasks.slice(0, 1), defaultExpanded: true },
        { id: 3, title: 'Delivery', badge: '6 weeks behind', color: 7, start: 2.5, end: 7.5 },
      ] })),
      parts: [
        { selector: '.ifs-timeline-chart__phase-title', at: 'start' },
        { selector: '.ifs-timeline-chart__years' },
        { selector: '.ifs-timeline-chart__slots > :nth-child(7)' },
        { selector: '.ifs-timeline-phase__bar', at: 'start' },
        { selector: '.ifs-timeline-phase__title', at: 'text' },
        { selector: '.ifs-timeline-phase:last-child .ifs-badge', below: true },
        { selector: '.ifs-timeline-phase__bar--task', below: true },
      ],
    },
    dd: [
      { kind: 'do', cap: 'Short phase names', why: 'The bar carries the dates; the subtitle holds who does it.', render: () => year() },
      { kind: 'dont', cap: 'Dates or notes in the name', why: 'Long names are cut and repeat what the bar already shows.', render: () => year([Object.assign({}, P1[0], { title: 'Phase 1 from January to mid May, internal team' }), P1[1]]) },
    ],
  };
})();
