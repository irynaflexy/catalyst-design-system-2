/* Drop indicator page spec (Dec 11). Try it = the line between rows where a dragged widget will land; rows = across and upright.
   Real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  return {
    name: 'Drop indicator',
    try: {
      render: () => h(I.DropIndicator, { style: { inlineSize: '100%', maxInlineSize: '24rem' } }),
      code: '<IFS.DropIndicator orientation="horizontal" />',
    },
    rows: {
      variants: [
        { name: 'Horizontal', code: 'orientation="horizontal"', text: 'Between rows: the widget lands in a new row. The default.', render: () => h(I.DropIndicator, { style: { inlineSize: '100%' } }) },
        { name: 'Vertical', code: 'orientation="vertical"', text: 'Inside a row: the widget is placed beside the others.', render: () => h(I.DropIndicator, { orientation: 'vertical', style: { blockSize: '6rem' } }) },
      ],
    },
  };
})();
