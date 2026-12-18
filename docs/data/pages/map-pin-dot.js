/* MapPinDot page spec (Dec 11): the round status marker on the map: a count on a cluster, or a status glyph. Real kit only. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const dot = p => h(I.MapPinDot, Object.assign({ counter: '12', label: '12 faults' }, p));
  return {
    name: 'MapPinDot',
    try: {
      render: () => dot({ onSelectedChange: () => {} }),
      code: '<IFS.MapPinDot counter="12" label="12 faults" />',
    },
    rows: {
      variants: [
        { name: 'Danger', code: 'status="danger"', text: 'High risk, in red. The default.', render: () => dot({}) },
        { name: 'Warning', code: 'status="warning"', text: 'Medium risk, in yellow.', render: () => dot({ status: 'warning', label: '12 warnings' }) },
        { name: 'Neutral', code: 'status="neutral"', text: 'Low risk, in grey.', render: () => dot({ status: 'neutral', label: '12 projects' }) },
        { name: 'Icon', code: 'type="icon"', text: 'A status glyph instead of a count.', render: () => dot({ type: 'icon', label: 'Fault' }) },
        { name: 'Highlight', code: 'highlight', text: 'A glow ring that draws the eye to one point.', render: () => dot({ highlight: true }) },
      ],
      sizes: [
        { name: 'L', code: 'size="l"', text: '32 px, for a large cluster count.', render: () => dot({ size: 'l' }) },
        { name: 'M', code: 'size="m"', text: '24 px, the default.', render: () => dot({}) },
        { name: 'S', code: 'size="s"', text: '16 px, no count.', render: () => dot({ size: 's', label: 'Fault' }) },
        { name: 'XS', code: 'size="xs"', text: '8 px, a single point along a line.', render: () => dot({ size: 'xs', label: 'Fault' }) },
      ],
      states: [
        { name: 'Rest', text: 'Ready to select.', render: () => dot({}) },
        { name: 'Selected', code: 'selected', text: 'The point you clicked.', render: () => dot({ state: 'selected' }) },
        { name: 'Dimmed', code: 'dimmed', text: 'Faded while another point is in focus.', render: () => dot({ state: 'out-of-hover' }) },
      ],
    },
  };
})();
