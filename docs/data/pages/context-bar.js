/* ContextBar page spec (Dec 11). The bar at the bottom of every page inside one entity: Cooper's context, documents, prompts, the orb. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  const wrap = node => h('div', { style: { inlineSize: '100%' } }, node);
  const docs = { label: '16 documents', icon: 'system-file' };
  const bar = p => wrap(h(I.ContextBar, Object.assign({ documents: docs, onUpload: noop }, p)));
  return {
    rowsWide: true,
    name: 'ContextBar',
    try: {
      wide: true,
      render: () => bar({ prompts: ['Summarize the risks', 'What changed this week?'] }),
      code: '<IFS.ContextBar documents={{ label: "16 documents", icon: "system-file" }} onUpload={…} prompts={["Summarize the risks", "What changed this week?"]} />',
    },
    rows: {
      variants: [
        { name: 'In progress', code: 'inProgress coverage={40}', text: 'A coverage bar while Cooper builds its context.', render: () => bar({ inProgress: true, coverage: 40 }) },
        { name: 'Read-only', code: 'no onUpload', text: 'On an active framework: no upload button.', render: () => wrap(h(I.ContextBar, { documents: docs })) },
        { name: 'No Cooper', code: 'showCooper={false}', text: 'Without the orb, for example while the Cooper chat is open.', render: () => bar({ showCooper: false }) },
      ],
    },
    parts: {
      BottomSheet: { code: '<IFS.ContextBar … />', text: 'The old name of ContextBar, kept until 3.0. Write ContextBar, or MapBar on the map.', render: () => bar({}) },
    },
  };
})();
