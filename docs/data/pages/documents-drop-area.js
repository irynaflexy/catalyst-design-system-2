/* Documents drop area page spec (Dec 11). Try it = the drop area while files are dragged over it; rows = rest and dragging.
   Real kit (IFS.*): a real drag of one file is started on the area so the overlay draws. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  // Starts a real drag of one file over the area (dragenter + dragover), the way a file from the desktop arrives.
  function Dragged({ children }) {
    const ref = React.useRef(null);
    React.useEffect(() => {
      const el = ref.current && ref.current.querySelector('.ifs-docs-drop'); if (!el) return;
      const dt = new DataTransfer(); dt.items.add(new File(['x'], 'Q3 forecast.xlsx'));
      const r = el.getBoundingClientRect(); const at = { bubbles: true, cancelable: true, dataTransfer: dt, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2 };
      el.dispatchEvent(new DragEvent('dragenter', at)); el.dispatchEvent(new DragEvent('dragover', at));
    }, []);
    return h('div', { ref, style: { inlineSize: '100%' } }, children);
  }
  function Area({ drag }) {
    const c = I.useDocuments({ defaultDocuments: [] });
    const body = h(I.DocumentsDropArea, { controller: c },
      h(I.Card, { title: 'Substation upgrade', description: 'Replace two transformers at the north substation before the FY27 peak.' }));
    return drag ? h(Dragged, null, body) : h('div', { style: { inlineSize: '100%' } }, body);
  }
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '24rem' } }, node);
  return {
    name: 'Documents drop area',
    try: {
      render: () => wrap(h(Area, { drag: true })),
      code: '<IFS.DocumentsDropArea controller={docs}>{content}</IFS.DocumentsDropArea>',
    },
    rows: {
      states: [
        { name: 'Rest', text: 'The content as usual; nothing shows until files are dragged over.', render: () => wrap(h(Area, {})) },
        { name: 'Files dragged over', text: 'The dashed drop overlay covers the area; dropping uploads the files.', render: () => wrap(h(Area, { drag: true })) },
      ],
    },
  };
})();
