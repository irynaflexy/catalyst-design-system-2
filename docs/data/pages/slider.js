/* Slider page spec (Dec 11). The reference for every generated component page: Try it = ONE real example (Dark and Light
   side by side, drawn by the page); rows = named variants, sizes and states, each with its prop and one line, as on Button.
   Real words from Catalyst, never placeholders. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '22rem' } }, node);
  const budget = v => '$' + v + 'M';
  return {
    name: 'Slider',
    try: {
      render: () => wrap(h(I.Slider, { label: 'Risk tolerance', description: 'How much risk the plan may take on.', defaultValue: 40 })),
      code: '<IFS.Slider label="Risk tolerance" description="How much risk the plan may take on." defaultValue={40} />',
    },
    rows: {
      variants: [
        { name: 'Single', code: 'type="single"', text: 'One value on a scale. The default.', render: () => wrap(h(I.Slider, { label: 'Risk tolerance', defaultValue: 40 })) },
        { name: 'Centered', code: 'type="centered"', text: 'A change around zero, such as a budget shift up or down.', render: () => wrap(h(I.Slider, { label: 'Budget shift', type: 'centered', min: -50, max: 50, defaultValue: 20, formatValue: v => (v > 0 ? '+' : '') + v + '%' })) },
        { name: 'Range', code: 'type="range"', text: 'A from–to range; drag either end.', render: () => wrap(h(I.Slider, { label: 'Budget range', type: 'range', defaultValue: [20, 70], formatValue: budget })) },
        { name: 'Bare track', code: 'no label', text: 'Only the track, inside another component that already names it.', render: () => wrap(h(I.Slider, { defaultValue: 40, 'aria-label': 'Risk tolerance' })) },
      ],
      states: [
        { name: 'Rest', text: 'Ready to drag or use the arrow keys.', render: () => wrap(h(I.Slider, { label: 'Risk tolerance', defaultValue: 40 })) },
        { name: 'Hover', code: 'thumbState="hover"', text: 'The thumb grows under the pointer.', render: () => wrap(h(I.Slider, { label: 'Risk tolerance', defaultValue: 40, thumbState: 'hover' })) },
        { name: 'Dragging', code: 'thumbState="drag"', text: 'While the thumb is held.', render: () => wrap(h(I.Slider, { label: 'Risk tolerance', defaultValue: 40, thumbState: 'drag' })) },
        { name: 'Focus', code: 'thumbState="focus"', text: 'Keyboard focus shows the focus ring on the thumb.', render: () => wrap(h(I.Slider, { label: 'Risk tolerance', defaultValue: 40, thumbState: 'focus' })) },
        { name: 'Disabled', code: 'disabled', text: 'Shown but not changeable.', render: () => wrap(h(I.Slider, { label: 'Risk tolerance', defaultValue: 40, disabled: true })) },
      ],
    },
    parts: {
      SliderTrack: { code: '<IFS.SliderTrack type="range" defaultValue={[20, 70]} aria-label="Budget range" />', text: 'Only the track and thumbs, for a custom layout. The Slider draws it for you.',
        render: () => wrap(h(I.SliderTrack, { type: 'range', defaultValue: [20, 70], 'aria-label': 'Budget range' })) },
    },
  };
})();
