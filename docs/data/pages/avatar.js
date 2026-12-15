/* Avatar page spec (Dec 11): one real example in Try it, named rows below. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const av = extra => h(I.Avatar, Object.assign({ name: 'Tom Nguyen', type: 'blue' }, extra));
  return {
    name: 'Avatar',
    try: {
      render: () => av({ size: 'l' }),
      code: '<IFS.Avatar name="Tom Nguyen" type="blue" size="l" />',
    },
    rows: {
      variants: [
        { name: 'Initials', code: 'name="Tom Nguyen"', text: 'A person, shown by their initials.', render: () => av({}) },
        { name: 'Colour from name', code: 'type="auto"', text: 'Picks a collaboration colour from the name, so each person keeps theirs.', render: () => h(I.Avatar, { name: 'Ada Park', type: 'auto' }) },
        { name: 'Cooper', code: 'type="cooper"', text: 'Something Cooper did or said.', render: () => h(I.Avatar, { type: 'cooper', name: 'Cooper' }) },
        { name: 'Awaiting', code: 'type="awaiting"', text: 'Invited but not joined yet.', render: () => h(I.Avatar, { type: 'awaiting', name: 'Lee Chan' }) },
        { name: 'Inactive', code: 'type="inactive"', text: 'A person who left the item or the company.', render: () => h(I.Avatar, { type: 'inactive', name: 'Mia Ross' }) },
        { name: 'With status', code: 'status="online"', text: 'A small mark for presence or a check.', render: () => av({ size: 'l', status: 'online' }) },
      ],
      sizes: [
        { name: 'XXS', code: 'size="xxs"', text: '16, inside a badge.', render: () => av({ size: 'xxs' }) },
        { name: 'XS', code: 'size="xs"', text: '20, in dense rows.', render: () => av({ size: 'xs' }) },
        { name: 'S', code: 'size="s"', text: '24, in a timeline or table cell.', render: () => av({ size: 's' }) },
        { name: 'M', code: 'size="m"', text: '32, in cards and lists. The default.', render: () => av({ size: 'm' }) },
        { name: 'L', code: 'size="l"', text: '40, in a header for one person.', render: () => av({ size: 'l' }) },
        { name: 'XL', code: 'size="xl"', text: '56, on a profile.', render: () => av({ size: 'xl' }) },
      ],
      states: [
        { name: 'Rest', code: 'onClick={…}', text: 'A clickable avatar opens the person.', render: () => av({ onClick: () => {}, label: 'Tom Nguyen' }) },
        { name: 'Hover', code: 'state="hover"', text: 'Under the pointer.', render: () => av({ onClick: () => {}, state: 'hover', label: 'Tom Nguyen' }) },
        { name: 'Pressed', code: 'state="pressed"', text: 'While held.', render: () => av({ onClick: () => {}, state: 'pressed', label: 'Tom Nguyen' }) },
        { name: 'Focus', code: 'state="focus"', text: 'Keyboard focus shows the focus ring.', render: () => av({ onClick: () => {}, state: 'focus', label: 'Tom Nguyen' }) },
        { name: 'Loading', code: 'type="loading"', text: 'The person is still loading.', render: () => h(I.Avatar, { type: 'loading' }) },
      ],
    },
  };
})();
