/* Avatar page spec (Dec 11): one real example in Try it, named rows below. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const av = extra => h(I.Avatar, Object.assign({ name: 'Alex Kim', type: 'blue' }, extra));
  return {
    name: 'Avatar',
    try: {
      render: () => av({ size: 'l' }),
      code: '<IFS.Avatar name="Alex Kim" type="blue" size="l" />',
    },
    rows: {
      variants: [
        { name: 'Initials', code: 'name="Alex Kim"', text: 'A person, shown by their initials.', render: () => av({}) },
        { name: 'Colour from name', code: 'type="auto"', text: 'Picks a collaboration colour from the name, so each person keeps theirs.', render: () => h(I.Avatar, { name: 'Sam Lee', type: 'auto' }) },
        { name: 'Cooper', code: 'type="cooper"', text: 'Something Cooper did or said.', render: () => h(I.Avatar, { type: 'cooper', name: 'Cooper' }) },
        { name: 'Awaiting', code: 'type="awaiting"', text: 'Invited but not joined yet.', render: () => h(I.Avatar, { type: 'awaiting', name: 'Jordan Patel' }) },
        { name: 'Inactive', code: 'type="inactive"', text: 'A person who left the item or the company.', render: () => h(I.Avatar, { type: 'inactive', name: 'Taylor Brooks' }) },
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
        { name: 'Rest', code: 'onClick={…}', text: 'A clickable avatar opens the person.', render: () => av({ onClick: () => {}, label: 'Alex Kim' }) },
        { name: 'Hover', code: 'state="hover"', text: 'Under the pointer.', render: () => av({ onClick: () => {}, state: 'hover', label: 'Alex Kim' }) },
        { name: 'Pressed', code: 'state="pressed"', text: 'While held.', render: () => av({ onClick: () => {}, state: 'pressed', label: 'Alex Kim' }) },
        { name: 'Focus', code: 'state="focus"', text: 'Keyboard focus shows the focus ring.', render: () => av({ onClick: () => {}, state: 'focus', label: 'Alex Kim' }) },
        { name: 'Loading', code: 'type="loading"', text: 'The person is still loading.', render: () => h(I.Avatar, { type: 'loading' }) },
      ],
    },
    // Dec 17: pinned anatomy (initials, status, face), drawn at XL
    anatomy: {
      render: () => av({ size: 'xl', status: 'online', tooltip: false }),
      parts: [
        { selector: '.ifs-avatar__base', at: 'start' },
        { selector: '.ifs-avatar__name' },
        { selector: '.ifs-avatar__status', below: true },
      ],
    },
    dd: [
      { kind: 'do', cap: 'One size in a list', why: 'Rows line up and read as one list.', render: () => h('div', { style: { display: 'flex', flexDirection: 'column', gap: 'var(--space-200)' } }, ['Alex Kim', 'Sam Lee', 'Jordan Patel'].map(n => h('div', { key: n, style: { display: 'flex', alignItems: 'center', gap: 'var(--space-200)' } }, h(I.Avatar, { name: n, type: 'auto', tooltip: false }), h('span', null, n)))) },
      { kind: 'dont', cap: 'Mixed sizes side by side', why: 'Different sizes suggest a rank that is not there.', render: () => h('div', { style: { display: 'flex', flexDirection: 'column', gap: 'var(--space-200)' } }, [['Alex Kim', 'l'], ['Sam Lee', 's'], ['Jordan Patel', 'm']].map(([n, z]) => h('div', { key: n, style: { display: 'flex', alignItems: 'center', gap: 'var(--space-200)' } }, h(I.Avatar, { name: n, type: 'auto', size: z, tooltip: false }), h('span', null, n)))) },
      { kind: 'do', cap: 'Several people: one AvatarGroup', why: 'It keeps a fixed width and lists the rest under “+N”.', render: () => h(I.AvatarGroup, { label: 'Project team', people: ['Alex Kim', 'Sam Lee', 'Jordan Patel', 'Taylor Brooks', 'Morgan Chen', 'Riley Davis'].map(name => ({ name, type: 'auto' })) }) },
      { kind: 'dont', cap: 'A row of separate avatars', why: 'A loose row grows with the team and has no “and N more”.', render: () => h('div', { style: { display: 'flex', gap: 'var(--space-100)' } }, ['Alex Kim', 'Sam Lee', 'Jordan Patel', 'Taylor Brooks', 'Morgan Chen', 'Riley Davis'].map(n => h(I.Avatar, { key: n, name: n, type: 'auto' }))) },
    ],
  };
})();
