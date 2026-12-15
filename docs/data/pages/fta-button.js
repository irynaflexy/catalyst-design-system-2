/* FTA button (the Cooper button) page spec (Dec 11): one example in Try it, named variants and states as rows. The button
   family table on this page comes from the generator (left alone). Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const fta = p => h(I.FtaButton, Object.assign({ tooltip: false }, p));
  return {
    name: 'FTA button',
    try: { render: () => h(I.FtaButton, { onClick: () => {} }), code: '<IFS.FtaButton onClick={…} />' },
    rows: {
      variants: [
        { name: 'With ring', code: 'stroke', text: 'The glass ring, on any surface that is not black. The default.', render: () => fta({}) },
        { name: 'Bare sphere', code: 'stroke={false}', text: 'No ring, on a black surface such as the context bar.', render: () => fta({ stroke: false }) },
        { name: 'No new insight', code: 'indicator={false}', text: 'No dot: Cooper has nothing new to show.', render: () => fta({ indicator: false }) },
      ],
      states: [
        { name: 'Rest', text: 'Ready to open Cooper. The tooltip names it and its shortcut.', render: () => fta({}) },
        { name: 'Hover', code: 'state="hover"', text: 'Under the pointer.', render: () => fta({ state: 'hover' }) },
        { name: 'Pressed', code: 'state="pressed"', text: 'While it is pressed.', render: () => fta({ state: 'pressed' }) },
        { name: 'Focus', code: 'state="focus"', text: 'Keyboard focus shows the focus ring.', render: () => fta({ state: 'focus' }) },
        { name: 'Disabled', code: 'disabled', text: 'Cooper is not available right now.', render: () => fta({ disabled: true }) },
      ],
    },
  };
})();
