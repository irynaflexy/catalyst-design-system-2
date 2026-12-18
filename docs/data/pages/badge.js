/* Badge page spec (Dec 11): one real example in Try it, named rows below. Badge = category; status is Indicator.
   Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const b = (props, label) => h(I.Badge, props, label);
  return {
    name: 'Badge',
    try: {
      render: () => b({ size: 'm' }, 'Technology'),
      code: '<IFS.Badge size="m">Technology</IFS.Badge>',
    },
    rows: {
      variants: [
        { name: 'Neutral', code: 'color="white"', text: 'Most categories. The default.', render: () => b({}, 'Technology') },
        { name: 'Red', code: 'color="red"', text: 'A category coloured red by the product, such as Compliance.', render: () => b({ color: 'red' }, 'Compliance') },
        { name: 'Green', code: 'color="green"', text: 'A category coloured green, such as Sustainability.', render: () => b({ color: 'green' }, 'Sustainability') },
        { name: 'Orange', code: 'color="orange"', text: 'A category coloured orange, such as Growth.', render: () => b({ color: 'orange' }, 'Growth') },
        { name: 'Info', code: 'color="info"', text: 'A source or reference, as on a source card.', render: () => b({ color: 'info', iconLeft: 'system-access-point' }, 'Finance system') },
        { name: 'Ghost', code: 'color="ghost"', text: 'No fill, for a quiet label among other text.', render: () => b({ color: 'ghost' }, 'Opex') },
        { name: 'With icon', code: 'iconLeft="system-star-favourite"', text: 'An icon before the label.', render: () => b({ iconLeft: 'system-star-favourite' }, 'Favourite') },
        { name: 'With avatar', code: 'avatar={{ name: "Alex Kim" }}', text: 'A person, such as the owner of an item.', render: () => b({ size: 'm', avatar: { initials: 'AK', type: 'blue' } }, 'Alex Kim') },
      ],
      sizes: [
        { name: 'L', code: 'size="l"', text: 'Next to a large heading.', render: () => b({ size: 'l' }, 'Technology') },
        { name: 'M', code: 'size="m"', text: 'In a table cell or a card.', render: () => b({ size: 'm' }, 'Technology') },
        { name: 'S', code: 'size="s"', text: 'In dense rows. The default.', render: () => b({ size: 's' }, 'Technology') },
      ],
      states: [
        { name: 'Loading', code: 'color="loading"', text: 'The category is still loading.', render: () => b({ color: 'loading', size: 'm' }) },
        { name: 'Long label', code: 'children', text: 'Ends in an ellipsis past 12.5rem; the full label shows on hover.', render: () => b({ size: 'm' }, 'Warehouse expansion and logistics modernisation programme') },
      ],
    },
  };
})();
