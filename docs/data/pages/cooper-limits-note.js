/* Cooper limits note page spec (Dec 11): the standing line under the chat input. One look, so Try it only.
   Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  return {
    name: 'Cooper limits note',
    try: {
      render: () => h('div', { className: 'ifs-cooper-surface', style: { inlineSize: '100%', maxInlineSize: '22rem', padding: 'var(--space-300)', borderRadius: 'var(--radius-floating)' } },
        h(I.TextMessageInput, { placeholder: 'Ask Cooper' }), h(I.CooperLimitsNote)),
      code: '<IFS.CooperLimitsNote />',
    },
  };
})();
