/* Data viz line page spec (Dec 11). Try it = one line (Dark and Light side by side); rows = named variants, each with its prop
   and one line. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wide = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '14rem' } }, node);
  const tall = node => h('div', { style: { display: 'flex', blockSize: 'var(--size-64)' } }, node);
  return {
    name: 'Data viz line',
    try: {
      render: () => wide(h(I.DataVizLine, { dashed: true })),
      code: '<IFS.DataVizLine dashed />',
    },
    rows: {
      variants: [
        { name: 'Solid', code: 'dashed={false}', text: 'A plain line, such as a baseline. The default.', render: () => wide(h(I.DataVizLine)) },
        { name: 'Dashed', code: 'dashed', text: 'A reference line: median, target or budget cap.', render: () => wide(h(I.DataVizLine, { dashed: true })) },
        { name: 'Vertical', code: 'orientation="vertical"', text: 'Runs top to bottom and fills its parent’s height, such as a Today line.', render: () => tall(h(I.DataVizLine, { orientation: 'vertical' })) },
      ],
    },
  };
})();
