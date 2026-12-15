/* VersionHistory page spec (Dec 11): one real example in Try it, named rows below. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '22rem' } }, node);
  const AUTHOR = { name: 'J. Carter', avatar: { initials: 'JC', type: 'dark-orange' } };
  const ACT = [
    { key: 'a', avatar: { initials: 'AP', type: 'blue' }, title: 'Ada Park', badge: 'Action', time: '5:10 PM · May 9', children: 'Approved.' },
    { key: 'b', avatar: { type: 'cooper', name: 'Cooper' }, title: 'Cooper', badge: 'Auto-action', time: '5:12 PM · May 9', children: 'Set this version as active.' },
  ];
  const v = (extra) => Object.assign({ key: 'v3', title: 'Version 3', description: 'Adjusted the reliability targets.', author: AUTHOR, time: '2:40 PM · May 10' }, extra);
  const vh = versions => wrap(h(I.VersionHistory, { versions }));
  return {
    name: 'VersionHistory',
    rowsWide: true,
    try: {
      render: () => vh([v({ badge: 'Current' }), v({ key: 'v2', title: 'Version 2', description: 'Added the Q3 forecast.', time: '11:15 AM · May 6' })]),
      code: '<IFS.VersionHistory versions={[{ title: "Version 3", badge: "Current", … }, { title: "Version 2", … }]} />',
    },
    rows: {
      variants: [
        { name: 'Collapsed', code: 'versions={…}', text: 'Each version with its author, time and one line on what changed.', render: () => vh([v({})]) },
        { name: 'Current version', code: 'badge="Current"', text: 'A badge marks the version in use.', render: () => vh([v({ badge: 'Current' })]) },
        { name: 'Expanded', code: 'defaultExpanded activity={…}', text: 'Opens to show what happened in that version.', render: () => vh([v({ defaultExpanded: true, activity: ACT })]) },
      ],
      states: [
        { name: 'Rest', text: 'Ready to open or rename.', render: () => vh([v({})]) },
        { name: 'Hover', code: 'state="hover"', text: 'Shows the version’s menu.', render: () => vh([v({ state: 'hover' })]) },
        { name: 'Rename', code: 'state="rename"', text: 'The name becomes a field; Enter saves, Esc cancels.', render: () => vh([v({ state: 'rename' })]) },
      ],
    },
    parts: {
      VersionEntry: { code: '<IFS.VersionEntry title="Version 3" description="…" author={…} time="2:40 PM · May 10" last />', text: 'One version in the list.',
        render: () => wrap(h('div', { role: 'list', className: 'ifs-timeline' }, h(I.VersionEntry, Object.assign({}, v({}), { key: undefined, last: true })))) },
    },
  };
})();
