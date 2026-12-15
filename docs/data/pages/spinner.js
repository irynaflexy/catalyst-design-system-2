/* Spinner page spec (Dec 11): the loader ring. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  return {
    name: 'Spinner',
    try: {
      render: () => h(I.Spinner, { ring: true }),
      code: '<IFS.Spinner ring />',
    },
    rows: {
      sizes: [
        { name: '12', code: 'size={12}', text: 'Inside small text or an S control.', render: () => h(I.Spinner, { ring: true, size: 12 }) },
        { name: '16', code: 'size={16}', text: 'Next to body text, as in a button. The default.', render: () => h(I.Spinner, { ring: true, size: 16 }) },
        { name: '24', code: 'size={24}', text: 'On its own in a larger area.', render: () => h(I.Spinner, { ring: true, size: 24 }) },
      ],
    },
  };
})();
