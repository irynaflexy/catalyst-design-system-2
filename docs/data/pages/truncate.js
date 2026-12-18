/* Truncate page spec (Dec 17 checklist pass): one line with "…" and the full text in the kit Tooltip while it is cut.
   Every visual is the real kit (IFS.Truncate). The boxes are narrow on purpose, so the text is cut. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const LONG = 'Fleet renewal and charging network, phase 2';
  const box = (node, w) => h('div', { style: { display: 'flex', inlineSize: w || '12rem', maxInlineSize: '100%' } }, node); // flex: the span is laid out as a block, so it can be cut
  const t = (extra, text, w) => box(h(I.Truncate, extra || {}, text || LONG), w);
  // The tooltip as it shows on hover or focus: the kit Tooltip bubble drawn in place (inline), under the cut text, so it stays in the picture
  const shown = w => h('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 'var(--space-100)' } },
    t({}, LONG, w), h(I.Tooltip, { inline: true, type: 'top', arrow: 'left', content: LONG }));
  const cell = (label, value) => h('div', { style: { display: 'flex', flexDirection: 'column', gap: 'var(--space-50)', inlineSize: '10rem' } }, h('span', { className: 'ifs-detail-list__label' }, label), value);
  return {
    name: 'Truncate',
    try: {
      render: () => t({}, LONG, '14rem'),
      code: '<IFS.Truncate>Fleet renewal and charging network, phase 2</IFS.Truncate>',
    },
    rows: {
      states: [
        { name: 'Fits', text: 'The whole text shows: no “…”, no tooltip and no tab stop.', render: () => t({}, 'Fleet renewal') },
        { name: 'Cut', text: 'One line, ending in “…”. It takes focus so the tooltip can be reached by keyboard.', render: () => t({}) },
        { name: 'Tooltip shown', text: 'On hover or keyboard focus the full text shows in the kit tooltip.', render: () => shown() },
      ],
    },
    anatomy: {
      render: () => shown('11rem'),
      parts: [
        { selector: '.t-truncate', at: 'start' },
        { selector: '.ifs-tooltip', below: true },
      ],
    },
    dd: [
      { kind: 'do', cap: 'Cut a name or title', why: 'The full name stays one hover or focus away.', render: () => cell('Project', box(h(I.Truncate, null, LONG), '10rem')) },
      { kind: 'dont', cap: 'Cut a number or a status', why: 'A cut number reads as a different number; let the layout change instead.', render: () => cell('Budget', box(h(I.Truncate, null, '$12,480,000.00'), '4rem')) },
    ],
  };
})();
