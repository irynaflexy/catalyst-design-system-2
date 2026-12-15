/* ZoomSlider page spec (Dec 11): the zoom control in the Explore bottom sheet. Real kit only. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  return {
    name: 'ZoomSlider',
    try: {
      render: () => h('div', { style: { inlineSize: '100%', maxInlineSize: '20rem' } }, h(I.ZoomSlider, { defaultValue: 40, label: 'Map zoom' })),
      code: '<IFS.ZoomSlider defaultValue={40} label="Map zoom" />',
    },
  };
})();
