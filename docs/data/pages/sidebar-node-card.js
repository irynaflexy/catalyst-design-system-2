/* SidebarNodeCard page spec (Dec 11): a node in the side list that you drag (or press Enter) onto the canvas. Real kit only. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const card = p => h(I.SidebarNodeCard, Object.assign({ title: 'Cost estimate', description: 'Scores projects by their total cost.' }, p));
  return {
    name: 'SidebarNodeCard',
    rowsWide: true, // drawn at real size, full-width rows
    try: {
      render: () => card({ onAdd: () => {} }),
      code: '<IFS.SidebarNodeCard title="Cost estimate" description="Scores projects by their total cost." onAdd={…} />',
    },
    rows: {
      variants: [
        { name: 'Default', text: 'A node you can add to the canvas.', render: () => card({}) },
        { name: 'Cooper', code: 'cooper', text: 'A node Cooper suggests, with the Cooper ring.', render: () => card({ cooper: true, title: 'Schedule risk', description: 'Suggested by Cooper for this portfolio.' }) },
      ],
      states: [
        { name: 'Rest', text: 'Ready to drag, or to add with Enter or Space.', render: () => card({}) },
        { name: 'Hover', code: 'state="hover"', text: 'The pointer is on the card; the drag handle shows.', render: () => card({ state: 'hover' }) },
        { name: 'Focus', code: 'state="focus"', text: 'Keyboard focus shows the focus ring.', render: () => card({ state: 'focus' }) },
        { name: 'Dragging', code: 'state="drag"', text: 'While the card is being dragged to the canvas.', render: () => card({ state: 'drag' }) },
        { name: 'Cooper hover', code: 'state="cooper-hover"', text: 'Hover on a card Cooper suggests.', render: () => card({ cooper: true, state: 'cooper-hover', title: 'Schedule risk', description: 'Suggested by Cooper for this portfolio.' }) },
        { name: 'Cooper dragging', code: 'state="cooper-drag"', text: 'Dragging a card Cooper suggests.', render: () => card({ cooper: true, state: 'cooper-drag', title: 'Schedule risk', description: 'Suggested by Cooper for this portfolio.' }) },
      ],
    },
  };
})();
