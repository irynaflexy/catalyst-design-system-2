/* FTA button (the Cooper button) page spec (Dec 11; page checklist Dec 17 night): one example in Try it, named variants and states as rows.
   The orb alone is the default (stroke false, owner Dec 15). The button family table on this page comes from the generator. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const fta = p => h(I.FtaButton, Object.assign({ tooltip: false }, p));
  const row = (...kids) => h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-400)' } }, ...kids);
  return {
    name: 'FTA button',
    try: { render: () => h(I.FtaButton, { onClick: () => {} }), code: '<IFS.FtaButton onClick={…} />' },
    rows: {
      variants: [
        { name: 'Orb', code: 'stroke={false}', text: 'The default: the orb alone, on every surface. The target stays 48.', render: () => fta({}) },
        { name: 'With ring', code: 'stroke', text: 'The orb in a glass ring; kept for older screens.', render: () => fta({ stroke: true }) },
        { name: 'No new insight', code: 'indicator={false}', text: 'No dot: Cooper has nothing new to show.', render: () => fta({ indicator: false }) },
      ],
      states: [
        { name: 'Rest', text: 'Ready to open Cooper; a thin purple glow, no motion.', render: () => fta({}) },
        { name: 'Hover', code: 'state="hover"', text: 'Light turns slowly inside the orb and an aurora behind it; none with reduced motion.', render: () => fta({ state: 'hover' }) },
        { name: 'Pressed', code: 'state="pressed"', text: 'While it is pressed.', render: () => fta({ state: 'pressed' }) },
        { name: 'Focus', code: 'state="focus"', text: 'Keyboard focus shows the focus ring.', render: () => fta({ state: 'focus' }) },
        { name: 'Disabled', code: 'disabled', text: 'Cooper is not available right now.', render: () => fta({ disabled: true }) },
      ],
    },
    anatomy: {
      render: () => h('div', { style: { zoom: 2 } }, fta({ tabIndex: -1, 'aria-hidden': true })),
      parts: [
        { selector: '.ifs-fta', below: true, at: 'start' },
        { selector: '.ifs-fta__mark' },
        { selector: '.ifs-fta__dot', below: true },
      ],
    },
    dd: [
      { kind: 'do', cap: 'One Cooper button per screen', why: 'One way in; it hides while the chat is open.', render: () => row(fta({})) },
      { kind: 'dont', cap: 'A second Cooper button', why: 'Two ways in make people wonder if they open different things.', render: () => row(fta({}), fta({})) },
    ],
  };
})();
