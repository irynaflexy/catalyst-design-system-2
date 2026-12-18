/* ContextBar page spec (Dec 11; checklist pass Dec 17 night). The bar at the bottom of every page inside one entity: its context documents,
   with the orb and prompts. Try it = the full bar (wide); the rows are two-column (the bar narrows as it does: the prompts hide first). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  const wrap = node => h('div', { style: { inlineSize: '100%' } }, node);
  const docs = { label: '16 documents', icon: 'system-file' };
  const bar = p => wrap(h(I.ContextBar, Object.assign({ documents: docs, onUpload: noop }, p)));
  const P2 = ['Prompt 1', 'Prompt 2'];
  // The bar hides its prompts and squeezes its coverage bar when narrow; where a half-width row must show them, the bar is drawn
  // at its real width and shown at 65 % (picture geometry, not a token)
  // The prompts only show in a bar about 800 px wide; a half-width picture shows them the way the bar lines them up, with the orb
  const prompts = labels => h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 'var(--space-200)', flexWrap: 'nowrap', inlineSize: '100%' } },
    labels.map(l => h(I.PromptButton, { key: l }, l)), h(I.FtaButton, null));
  const small = node => h('div', { style: { inlineSize: '100%', overflow: 'hidden' } }, h('div', { style: { zoom: 0.65, inlineSize: '34rem' } }, node));
  return {
    name: 'ContextBar',
    try: {
      wide: true,
      render: () => bar({ prompts: P2 }),
      code: '<IFS.ContextBar documents={{ label: "16 documents", icon: "system-file" }} onUpload={…} prompts={["Prompt 1", "Prompt 2"]} />',
    },
    rows: {
      variants: [
        { name: 'Documents', code: 'documents onUpload', text: 'The default: Cooper’s context, the documents and upload, then the orb.', render: () => bar({}) },
        { name: 'In progress', code: 'inProgress coverage={40}', text: 'A coverage bar while Cooper builds its context.', render: () => small(h(I.ContextBar, { documents: docs, onUpload: noop, inProgress: true, coverage: 40 })) },
        { name: 'Read-only', code: 'no onUpload', text: 'On a read-only record: no upload button.', render: () => wrap(h(I.ContextBar, { documents: docs })) },
        { name: 'No Cooper', code: 'showCooper={false}', text: 'Without the orb, for example while the Cooper chat is open.', render: () => bar({ showCooper: false }) },
      ],
    },
    // The old-name part comes before the anatomy: gen-components looks for it in the first part list
    parts: {
      BottomSheet: { code: '<IFS.ContextBar … />', text: 'The old name of ContextBar, kept until 3.0. Write ContextBar.', render: () => bar({}) },
    },
    anatomy: {
      render: () => h('div', { style: { inlineSize: '100%' } }, h(I.ContextBar, { documents: docs, onUpload: noop, prompts: P2 })),
      parts: [
        { selector: '.ifs-context-bar__context', at: 'start' },
        { selector: '.ifs-context-bar__buttons .ifs-button' },
        { selector: '.ifs-context-bar__buttons .ifs-icon-button', below: true },
        { selector: '.ifs-context-bar__prompts' },
        { selector: '.ifs-fta', below: true },
      ],
    },
    dd: [
      { kind: 'do', cap: 'Two prompts for this screen', why: 'Always two prompts, written for the screen they sit on (rule 14.18).', render: () => prompts(['Summarize the risks', 'What changed?']) },
      { kind: 'dont', cap: 'Generic or extra prompts', why: 'Prompts that fit any screen help no one, and more than two crowd the bar.', render: () => prompts(['Help', 'Ask Cooper', 'Tell me more']) },
    ],
  };
})();
