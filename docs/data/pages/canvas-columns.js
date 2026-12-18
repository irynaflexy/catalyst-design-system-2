/* CanvasColumns page spec (Dec 11). The column strip under the entity header on a canvas page. Try it = the full strip (wide). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%' } }, node);
  const COLS = ['Column 1', 'Column 2', 'Column 3', 'Column 4', 'Column 5'];
  return {
    rowsWide: true,
    name: 'CanvasColumns',
    try: {
      wide: true,
      render: () => wrap(h(I.CanvasColumns, { columns: COLS })),
      code: '<IFS.CanvasColumns columns={["Column 1", "Column 2", "Column 3", "Column 4", "Column 5"]} />',
    },
    rows: {
      variants: [
        { name: 'With ruler', code: 'ruler', text: 'The default: the zoom ruler runs under the column headings.', render: () => wrap(h(I.CanvasColumns, { columns: ['Column 1', 'Column 2', 'Column 3'] })) },
        { name: 'Headings only', code: 'ruler={false}', text: 'Only the column headings, for a canvas that does not zoom.', render: () => wrap(h(I.CanvasColumns, { columns: ['Column 1', 'Column 2', 'Column 3'], ruler: false })) },
      ],
    },
    parts: {
      CanvasColumn: {
        code: '<IFS.CanvasColumn action={{ icon: "system-plus", label: "Add item" }}>Column 1</IFS.CanvasColumn>',
        text: 'One column heading, with an optional button such as Add.',
        render: () => wrap(h(I.CanvasColumns, { ruler: false }, h(I.CanvasColumn, { action: { icon: 'system-plus', label: 'Add item' } }, 'Column 1'))),
      },
      CanvasHeader: { code: '<IFS.CanvasColumns … />', text: 'The old name of CanvasColumns, kept until 3.0. Write CanvasColumns.', render: () => wrap(h(I.CanvasColumns, { columns: ['Column 1', 'Column 2'] })) },
    },
  };
})();
