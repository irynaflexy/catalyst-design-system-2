/* TimelineChart page spec (Dec 11): a Gantt of investment phases on a quarterly axis. Real kit only. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const groups = ['2027', '2028', '2029'].map(y => ({ label: y, slots: ['Q1', 'Q2', 'Q3', 'Q4'] }));
  const tasks = [
    { title: 'Site survey', label: 'Q1 2027', start: 0, end: 0.8 },
    { title: 'Permits', label: 'Q1 2027', start: 0.6, end: 1.8 },
  ];
  const phases = [
    { id: 1, title: 'Design', subtitle: 'Internal', color: 1, start: 0, end: 1.8, tasks, defaultExpanded: true },
    { id: 2, title: 'Procurement', subtitle: 'Vendor', color: 3, start: 2, end: 4.5 },
    { id: 3, title: 'Construction', badge: '6 weeks behind', color: 7, start: 4.5, end: 9.5 },
    { id: 4, title: 'Commissioning', subtitle: 'Internal', color: 9, start: 9.5, end: 11.5 },
  ];
  return {
    name: 'TimelineChart',
    rowsWide: true, // drawn at real size, full-width rows
    try: {
      wide: true,
      render: () => h('div', { style: { inlineSize: '100%' } }, h(I.TimelineChart, { groups, phases })),
      code: '<IFS.TimelineChart groups={[{ label: \'2027\', slots: [\'Q1\', \'Q2\', \'Q3\', \'Q4\'] }, …]} phases={phases} />',
    },
    parts: {
      TimelinePhase: { code: '<IFS.TimelinePhase title="Build" subtitle="Contractor" color={7} start={0.5} end={3.5} />',
        text: 'One phase row: its name and a bar from its start to its end; it opens to list its tasks.',
        // Drawn in its parent chart (one year).
        render: () => h('div', { style: { inlineSize: '100%' } }, h(I.TimelineChart, { groups: groups.slice(0, 1), phases: [{ id: 1, title: 'Build', subtitle: 'Contractor', color: 7, start: 0.5, end: 3.5 }] })) },
    },
  };
})();
