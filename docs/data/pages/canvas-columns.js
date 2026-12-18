/* CanvasColumns page spec (Dec 11; checklist pass Dec 17 night). The column strip under the entity header on a canvas page.
   Try it = the full strip (wide); the rows are two-column and scroll sideways when the columns don't fit (as the canvas does). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', overflowX: 'auto' } }, node);
  const COLS = ['Column 1', 'Column 2', 'Column 3', 'Column 4', 'Column 5'];
  const strip = (kids, p) => wrap(h(I.CanvasColumns, Object.assign({ ruler: false }, p), kids));
  const col = (p, label) => h(I.CanvasColumn, Object.assign({ key: label || 'c' }, p), label || 'Column 1');
  // A column that folds keeps its own open state, as on the canvas
  function Folding({ start, label }) {
    const [open, setOpen] = React.useState(start);
    return h(I.CanvasColumn, { expanded: open, onExpandedChange: setOpen }, label || 'Column 1');
  }
  return {
    name: 'CanvasColumns',
    try: {
      wide: true,
      render: () => wrap(h(I.CanvasColumns, { columns: COLS })),
      code: '<IFS.CanvasColumns columns={["Column 1", "Column 2", "Column 3", "Column 4", "Column 5"]} />',
    },
    rows: {
      variants: [
        { name: 'With ruler', code: 'ruler', text: 'The default: the zoom ruler runs under the column headings.', render: () => wrap(h(I.CanvasColumns, { columns: ['Column 1', 'Column 2'] })) },
        { name: 'Headings only', code: 'ruler={false}', text: 'Only the column headings, for a canvas that does not zoom.', render: () => wrap(h(I.CanvasColumns, { columns: ['Column 1', 'Column 2'], ruler: false })) },
        { name: 'Column that folds', code: 'expanded onExpandedChange', text: 'A column with more than one node gets one Expand or Collapse button on its heading.', render: () => strip([h(Folding, { key: 'a', start: false })]) },
        { name: 'Column with a button', code: 'action={{ icon, label }}', text: 'Any other single button on a heading, such as Add.', render: () => strip([col({ action: { icon: 'system-plus', label: 'Add item' } })]) },
      ],
      states: [
        { name: 'Closed', code: 'expanded={false}', text: 'The column is folded; its button says “Expand Column 1”.', render: () => strip([col({ expanded: false, onExpandedChange: () => {} })]) },
        { name: 'Open', code: 'expanded', text: 'The column is open; its button says “Collapse Column 1”.', render: () => strip([col({ expanded: true, onExpandedChange: () => {} })]) },
        { name: 'Cut name', code: '', text: 'A name too long for the column is cut; a tooltip shows it in full, and the heading takes focus.', render: () => strip([col({}, 'Column with a name that is far too long to fit on its heading')]) },
      ],
    },
    // The old-name part comes before the anatomy: gen-components looks for it in the first part list
    parts: {
      CanvasHeader: { code: '<IFS.CanvasColumns … />', text: 'The old name of CanvasColumns, kept until 3.0. Write CanvasColumns.', render: () => wrap(h(I.CanvasColumns, { columns: ['Column 1', 'Column 2'] })) },
    },
    anatomy: {
      render: () => h('div', { style: { inlineSize: '100%' } }, h(I.CanvasColumns, null,
        h(I.CanvasColumn, { expanded: false, onExpandedChange: () => {} }, 'Column 1'),
        h(I.CanvasColumn, null, 'Column 2'))),
      parts: [
        { selector: '.ifs-canvas-header__columns', at: 'start' },
        { selector: '.ifs-canvas-column:first-child .ifs-canvas-column__label', below: true },
        { selector: '.ifs-canvas-column:first-child .ifs-icon-button' },
        { selector: '.ifs-canvas-header__ruler', below: true },
      ],
    },
    dd: [
      { kind: 'do', cap: 'Short column names that fit', why: 'People read every column at a glance.', render: () => strip([col({}, 'Goals'), col({}, 'Objectives')]) },
      { kind: 'dont', cap: 'Names that get cut', why: 'A cut name needs a hover to read; keep it to a few words.', render: () => strip([col({}, 'Long-term strategic goals of the organization'), col({}, 'Objectives')]) },
      { kind: 'do', cap: 'Sentence case', why: 'Only the first word and names take a capital (rule 8.17).', render: () => strip([col({}, 'Strategic goals')]) },
      { kind: 'dont', cap: 'Capitals for emphasis', why: 'Capitals are harder to read and look like shouting.', render: () => strip([col({}, 'STRATEGIC GOALS')]) },
    ],
  };
})();
