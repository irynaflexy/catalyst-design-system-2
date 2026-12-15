/* RoleFilter page spec (Dec 11): the filter button in the Collaborators panel that narrows people by job role. The kit has no prop
   to draw it open, so Try it opens it once on load (a click on its own button) so the role list shows without a click. Real kit only.
   No variant rows: picking a role keeps the same button look (the list shows the ticks). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const ROLES = ['Asset manager', 'Planning engineer', 'Cost estimator', 'Field team lead'];
  function Filter() {
    const [v, setV] = React.useState(['Asset manager']);
    const ref = React.useRef(null);
    React.useEffect(() => { const b = ref.current && ref.current.querySelector('button'); if (b) b.click(); }, []);
    return h('div', { ref, style: { display: 'flex', justifyContent: 'flex-end', inlineSize: '12rem', minBlockSize: '13rem' } },
      h(I.RoleFilter, { roles: ROLES, value: v, onChange: setV }));
  }
  return {
    name: 'RoleFilter',
    try: {
      render: () => h(Filter),
      code: '<IFS.RoleFilter roles={[\'Asset manager\', \'Planning engineer\', …]} value={roles} onChange={setRoles} />',
    },
  };
})();
