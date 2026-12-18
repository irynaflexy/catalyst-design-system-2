/* MapBar page spec (Dec 11; retired Dec 17, short page). The old bar at the bottom of the map. It still works until 3.0 (it warns once),
   so Try it and the anatomy keep the real kit bar for old screens; everything else points to CooperFloat (AppShell cooper). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%' } }, node);
  const box = node => h('div', { style: { position: 'relative', inlineSize: '100%', blockSize: '6rem' } }, node);
  return {
    name: 'MapBar',
    try: {
      wide: true,
      render: () => wrap(h(I.MapBar, { lastSync: 'Today 08:40', prompts: ['Prompt 1', 'Prompt 2'] })),
      code: '<IFS.MapBar lastSync="Today 08:40" prompts={["Prompt 1", "Prompt 2"]} />',
    },
    anatomy: {
      render: () => h('div', { style: { inlineSize: '100%' } }, h(I.MapBar, { lastSync: 'Today 08:40', showPrompts: false })),
      parts: [
        { selector: '.ifs-context-bar__fields', at: 'start' },
        { selector: '.ifs-context-bar__tools' },
        { selector: '.ifs-fta', below: true },
      ],
    },
    dd: [
      { kind: 'do', cap: 'The floating Cooper button on a map', why: 'Map pages have no bar: the orb and prompts float in the corner (rule 14.18).', render: () => box(h(I.CooperFloat, { prompts: ['Prompt 1', 'Prompt 2'] })) },
      { kind: 'dont', cap: 'A MapBar on a new screen', why: 'It is retired: it works until 3.0 and warns once.', render: () => wrap(h(I.MapBar, { showPrompts: false })) },
    ],
  };
})();
