/* AvatarGroup page spec (Dec 11): one real example in Try it, named rows below. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const PEOPLE = ['Alex Kim', 'Sam Lee', 'Jordan Patel', 'Taylor Brooks', 'Morgan Chen', 'Riley Davis', 'Casey Wong'].map(name => ({ name, type: 'auto' }));
  const g = extra => h(I.AvatarGroup, Object.assign({ label: 'Project team', people: PEOPLE }, extra));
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
    },
  };
})();
