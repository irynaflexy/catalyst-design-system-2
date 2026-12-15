/* Value label page spec (Dec 11). Try it = one label (Dark and Light side by side); rows = named variants and states, each with
   its prop and one line. Capital-planning values. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const vl = state => h(I.ValueLabel, { state }, '$48.6M');
  return {
    name: 'Value label',
    try: {
      render: () => vl('primary'),
      code: '<IFS.ValueLabel>$48.6M</IFS.ValueLabel>',
    },
    rows: {
      variants: [
        { name: 'Primary', code: 'state="primary"', text: 'The main value, such as the total on a bar. The default.', render: () => vl('primary') },
        { name: 'Secondary', code: 'state="secondary"', text: 'A supporting value, such as an axis or legend figure.', render: () => vl('secondary') },
        { name: 'Tertiary', code: 'state="tertiary"', text: 'The quietest value, for side notes.', render: () => vl('tertiary') },
      ],
      states: [
        { name: 'Empty', code: 'state="empty"', text: 'No value yet.', render: () => vl('empty') },
        { name: 'Loading', code: 'state="loading"', text: 'A placeholder while the value loads.', render: () => vl('loading') },
      ],
    },
  };
})();
