/* AvatarGroup page spec (Dec 11; Dec 17 checklist pass): one real example in Try it, named rows, pinned anatomy, do and don't.
   Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const PEOPLE = ['Alex Kim', 'Sam Lee', 'Jordan Patel', 'Taylor Brooks', 'Morgan Chen', 'Riley Davis', 'Casey Wong'].map(name => ({ name, type: 'auto' }));
  const g = extra => h(I.AvatarGroup, Object.assign({ label: 'Project team', people: PEOPLE }, extra));
  const withFirst = p => [Object.assign({}, PEOPLE[0], p)].concat(PEOPLE.slice(1, 6));
  return {
    name: 'AvatarGroup',
    try: {
      render: () => g({}),
      code: '<IFS.AvatarGroup label="Project team" people={people} />',
    },
    rows: {
      variants: [
        { name: 'A few people', code: 'people={…}', text: 'Up to four people, each shown.', render: () => g({ people: PEOPLE.slice(0, 3) }) },
        { name: 'More than fit', code: 'max={4}', text: 'After four, a “+N” button lists the rest.', render: () => g({}) },
      ],
      sizes: [
        { name: 'XS', code: 'size="xs"', text: 'In dense rows.', render: () => g({ size: 'xs', people: PEOPLE.slice(0, 6) }) },
        { name: 'S', code: 'size="s"', text: 'In a table cell.', render: () => g({ size: 's', people: PEOPLE.slice(0, 6) }) },
        { name: 'M', code: 'size="m"', text: 'In cards and headers. The default.', render: () => g({ size: 'm', people: PEOPLE.slice(0, 6) }) },
        { name: 'L', code: 'size="l"', text: 'Where the people are the main content.', render: () => g({ size: 'l', people: PEOPLE.slice(0, 6) }) },
      ],
      states: [
        { name: 'Rest', text: 'Shows who is on the item. Each face has its name in a tooltip.', render: () => g({ people: PEOPLE.slice(0, 6) }) },
        { name: 'Hover', code: 'onPersonClick', text: 'With onPersonClick each face is a button and darkens under the pointer (Alex Kim).', render: () => g({ people: withFirst({ state: 'hover' }), onPersonClick: () => {} }) },
        { name: 'Focus', code: 'onPersonClick', text: 'Keyboard focus shows the focus ring (Alex Kim).', render: () => g({ people: withFirst({ state: 'focus' }), onPersonClick: () => {} }) },
        { name: 'Loading', code: "type: 'loading'", text: 'A person still loading keeps their place in the row.', render: () => g({ people: withFirst({ type: 'loading' }).slice(0, 4) }) },
      ],
    },
    anatomy: {
      render: () => g({ size: 's', people: PEOPLE.slice(0, 6) }),
      parts: [
        { selector: '.ifs-avatar', at: 'start' },
        { selector: '.ifs-avatar-group__more' },
      ],
    },
    dd: [
      { kind: 'do', cap: 'Let the group keep its width', why: 'Four faces, then “+N”: the row is the same width for every team.', render: () => g({}) },
      { kind: 'dont', cap: 'Raise the limit to show everyone', why: 'The row grows with the team and pushes the layout around it.', render: () => g({ max: 7 }) },
    ],
  };
})();
