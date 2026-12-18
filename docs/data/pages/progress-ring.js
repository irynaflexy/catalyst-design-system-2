/* ProgressRing page spec (Dec 11): one real example in Try it, named rows below. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  return {
    name: 'ProgressRing',
    try: {
      render: () => h(I.ProgressRing, { value: 72, label: 'Completion', showValue: true }),
      code: '<IFS.ProgressRing value={72} label="Completion" showValue />',
    },
    rows: {
      variants: [
        { name: 'Ring only', code: 'value={60}', text: 'How far, where a word next to it names what.', render: () => h(I.ProgressRing, { value: 60, label: 'Completion' }) },
        { name: 'With value', code: 'showValue', text: 'Adds the rounded percentage beside the ring.', render: () => h(I.ProgressRing, { value: 60, label: 'Completion', showValue: true }) },
      ],
      sizes: [
        { name: '24', code: 'size={24}', text: 'In a table cell or a row. The default.', render: () => h(I.ProgressRing, { value: 72, label: 'Completion' }) },
        { name: '48', code: 'size={48}', text: 'On a card where the ring is the main figure.', render: () => h(I.ProgressRing, { value: 72, size: 48, label: 'Completion' }) },
      ],
    },
  };
})();
