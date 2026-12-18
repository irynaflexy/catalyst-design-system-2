/* Badge page spec (Dec 11; page checklist Dec 17 night): Try it with every colour and size, named rows, pinned anatomy, pairs.
   Badge = category; status is Indicator. Top examples use the part name (Category); pairs keep real-use labels. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const b = (props, label) => h(I.Badge, props, label);
  const COLORS = [['white', 'Neutral'], ['red', 'Red'], ['green', 'Green'], ['orange', 'Orange'], ['info', 'Info'], ['ghost', 'Ghost']];
  return {
    name: 'Badge',
    playground: {
      controls: [
        { prop: 'color', label: 'Colour', kind: 'segmented', default: 'white', options: COLORS.map(([value, label]) => ({ value, label })) },
        { prop: 'size', label: 'Size', kind: 'segmented', default: 's', options: [{ value: 'l', label: 'L' }, { value: 'm', label: 'M' }, { value: 's', label: 'S' }] },
        { prop: 'icon', label: 'Icon', kind: 'switch', default: false },
      ],
      render: p => b({ color: p.color, size: p.size, iconLeft: p.icon ? 'system-star-favourite' : undefined }, 'Category'),
      code: p => `<IFS.Badge${p.color !== 'white' ? ` color="${p.color}"` : ''}${p.size !== 's' ? ` size="${p.size}"` : ''}${p.icon ? ' iconLeft="system-star-favourite"' : ''}>Category</IFS.Badge>`,
    },
    rows: {
      variants: [
        { name: 'Neutral', code: 'color="white"', text: 'Most categories. The default.', render: () => b({}, 'Category') },
        { name: 'Red', code: 'color="red"', text: 'A category the product colours red.', render: () => b({ color: 'red' }, 'Category') },
        { name: 'Green', code: 'color="green"', text: 'A category the product colours green.', render: () => b({ color: 'green' }, 'Category') },
        { name: 'Orange', code: 'color="orange"', text: 'A category the product colours orange.', render: () => b({ color: 'orange' }, 'Category') },
        { name: 'Info', code: 'color="info"', text: 'A source or reference, as on a source card.', render: () => b({ color: 'info', iconLeft: 'system-access-point' }, 'Source') },
        { name: 'Ghost', code: 'color="ghost"', text: 'No fill, for a quiet label among other text. S only.', render: () => b({ color: 'ghost' }, 'Category') },
        { name: 'With icon', code: 'iconLeft="system-star-favourite"', text: 'An icon before the label.', render: () => b({ iconLeft: 'system-star-favourite' }, 'Category') },
        { name: 'With avatar', code: 'avatar={{ name: "Alex Kim" }}', text: 'A person, such as the owner of an item.', render: () => b({ size: 'm', avatar: { initials: 'AK', type: 'blue' } }, 'Alex Kim') },
      ],
      sizes: [
        { name: 'L', code: 'size="l"', text: 'Next to a large heading.', render: () => b({ size: 'l' }, 'Category') },
        { name: 'M', code: 'size="m"', text: 'In a table cell or a card.', render: () => b({ size: 'm' }, 'Category') },
        { name: 'S', code: 'size="s"', text: 'In dense rows. The default.', render: () => b({ size: 's' }, 'Category') },
      ],
      states: [
        { name: 'Loading', code: 'color="loading"', text: 'The category is still loading.', render: () => b({ color: 'loading', size: 'm' }) },
        { name: 'Long label', code: 'children', text: 'Ends in an ellipsis past 12.5rem; the full label shows on hover.', render: () => b({ size: 'm' }, 'A category name much longer than the badge can hold') },
      ],
    },
    anatomy: {
      render: () => b({ size: 'm', iconLeft: 'system-star-favourite' }, 'Category'),
      parts: [
        { selector: '.ifs-badge', at: 'start', below: true },
        { selector: '.ifs-badge > svg' },
        { selector: '.ifs-badge__label' },
      ],
    },
    dd: [
      { kind: 'do', cap: 'A category', why: 'A badge marks what kind of thing it is: a type, a tag, a goal (rule 2.10).', render: () => b({ size: 'm' }, 'Recommended') },
      { kind: 'dont', cap: 'A status', why: 'A changing state is an Indicator: a dot and words. Never make a badge look like a status.', render: () => b({ size: 'm', color: 'green' }, 'Approved') },
      { kind: 'do', cap: 'One or two words', why: 'It fits, and reads at a glance.', render: () => b({ size: 'm' }, 'Capital') },
      { kind: 'dont', cap: 'A sentence', why: 'It gets cut at 12.5rem; the full text only shows on hover.', render: () => b({ size: 'm' }, 'Needed for the yearly capital plan review') },
    ],
  };
})();
