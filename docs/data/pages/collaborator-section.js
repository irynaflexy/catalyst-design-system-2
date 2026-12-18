/* CollaboratorSection page spec (Dec 11): a titled group of rows in the Collaborators panel. Real kit only. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '20rem' } }, node);
  const P = (id, name, title, type, initials, extra) => Object.assign({ id, name, title, initials, avatar: { type } }, extra);
  const ANA = P('ar', 'Sam Lee', 'Finance lead', 'dark-pink', 'SL', { status: 'joined', access: 'editor', online: true });
  const OMAR = P('oh', 'Morgan Chen', 'Project manager', 'blue', 'MC', { status: 'joined', access: 'viewer' });
  const LENA = P('lf', 'Taylor Brooks', 'Portfolio analyst', 'yellow', 'TB', { status: 'suggested' });
  const row = p => h(I.CollaboratorRow, { key: p.id, person: p, onOpen: () => {}, onRemove: () => {}, onAdd: () => {}, onRoleChange: () => {} });
  return {
    name: 'CollaboratorSection',
    rowsWide: true, // drawn at real size, full-width rows
    try: {
      render: () => wrap(h(I.CollaboratorSection, { title: 'People with access' }, row(ANA), row(OMAR))),
      code: '<IFS.CollaboratorSection title="People with access">{rows}</IFS.CollaboratorSection>',
    },
    rows: {
      variants: [
        { name: 'Plain', text: 'A soft heading over its rows.', render: () => wrap(h(I.CollaboratorSection, { title: 'Awaiting' }, row(OMAR))) },
        { name: 'Cooper', code: 'cooper', text: 'People Cooper suggests: the Cooper mark and gradient heading.', render: () => wrap(h(I.CollaboratorSection, { title: 'Suggested by Cooper', cooper: true }, row(LENA))) },
      ],
    },
  };
})();
