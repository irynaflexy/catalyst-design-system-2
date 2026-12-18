/* InlineLoading page spec (Dec 11): one real example in Try it. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  return {
    name: 'InlineLoading',
    try: {
      render: () => h(I.InlineLoading, null, 'Loading more projects…'),
      code: '<IFS.InlineLoading>Loading more projects…</IFS.InlineLoading>',
    },
    rows: {},
  };
})();
