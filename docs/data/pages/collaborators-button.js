/* CollaboratorsButton page spec (Dec 11): who is in, in the page header: accepted / invited. Its States section is hand-written
   (tools/pages/collaborators-button.html). Real kit only. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  return {
    name: 'CollaboratorsButton',
    try: {
      render: () => h(I.CollaboratorsButton, { accepted: 3, invited: 5, onClick: () => {} }),
      code: '<IFS.CollaboratorsButton accepted={3} invited={5} onClick={…} />',
    },
    rows: {
      variants: [
        { name: 'Owner only', code: 'accepted={1} invited={1}', text: 'Nobody else has been invited yet.', render: () => h(I.CollaboratorsButton, {}) },
        { name: 'Awaiting answers', code: 'accepted={1} invited={4}', text: 'Invites sent; nobody has accepted yet.', render: () => h(I.CollaboratorsButton, { accepted: 1, invited: 4 }) },
        { name: 'Some accepted', code: 'accepted={3} invited={5}', text: 'Some people have joined.', render: () => h(I.CollaboratorsButton, { accepted: 3, invited: 5 }) },
        { name: 'All accepted', code: 'accepted={5} invited={5}', text: 'Everyone invited has joined.', render: () => h(I.CollaboratorsButton, { accepted: 5, invited: 5 }) },
      ],
    },
  };
})();
