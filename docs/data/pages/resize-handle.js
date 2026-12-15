/* Resize handle page spec (Dec 11). Try it = the handle on a widget edge; rows = which arrows show. Real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  return {
    name: 'Resize handle',
    try: {
      render: () => h(I.ResizeHandle, null),
      code: '<IFS.ResizeHandle arrows="both" />',
    },
    rows: {
      variants: [
        { name: 'Both ways', code: 'arrows="both"', text: 'The widget can grow and shrink. The default.', render: () => h(I.ResizeHandle, { arrows: 'both' }) },
        { name: 'Grow only', code: 'arrows="right"', text: 'At its smallest: it can only get wider.', render: () => h(I.ResizeHandle, { arrows: 'right' }) },
        { name: 'Shrink only', code: 'arrows="left"', text: 'At its widest: it can only get narrower.', render: () => h(I.ResizeHandle, { arrows: 'left' }) },
        { name: 'No arrows', code: 'arrows="none"', text: 'While dragging, or when no size change is possible.', render: () => h(I.ResizeHandle, { arrows: 'none' }) },
      ],
    },
  };
})();
