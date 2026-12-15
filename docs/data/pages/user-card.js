/* UserCard page spec (Dec 11): one real example in Try it, named rows below. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '24rem' } }, node);
  const card = extra => wrap(h(I.UserCard, Object.assign({ name: 'Ada Park', position: 'Planning engineer', avatar: { initials: 'AP', type: 'green' }, onEdit: () => {} }, extra)));
  return {
    name: 'UserCard',
    rowsWide: true,
    try: {
      render: () => card({}),
      code: '<IFS.UserCard name="Ada Park" position="Planning engineer" avatar={{ initials: "AP" }} onEdit={…} />',
    },
    rows: {
      variants: [
        { name: 'Assigned', code: 'type="assigned"', text: 'A person assigned to the item; can be edited or moved. The default.', render: () => card({}) },
        { name: 'Owner', code: 'type="owner"', text: 'The owner of the item, with the date they took it.', render: () => card({ type: 'owner', onEdit: undefined, date: 'Feb 10, 2026' }) },
        { name: 'Checked', code: 'checked', text: 'Marks a person who has done their part.', render: () => card({ checked: true, badge: null, onEdit: undefined }) },
      ],
      states: [
        { name: 'Rest', text: 'Ready to open or edit.', render: () => card({}) },
        { name: 'Hover', code: 'state="hover"', text: 'Under the pointer.', render: () => card({ state: 'hover' }) },
        { name: 'Focus', code: 'state="focus"', text: 'Keyboard focus shows the focus ring.', render: () => card({ state: 'focus' }) },
        { name: 'Dragging', code: 'state="drag"', text: 'While an assigned card is moved.', render: () => card({ state: 'drag' }) },
        { name: 'Loading', code: 'loading', text: 'The person is still loading.', render: () => wrap(h(I.UserCard, { loading: true })) },
      ],
    },
  };
})();
