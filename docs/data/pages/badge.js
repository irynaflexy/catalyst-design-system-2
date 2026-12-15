/* Badge page spec (Dec 11): one real example in Try it, named rows below. Badge = category; status is Indicator.
   Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const b = (props, label) => h(I.Badge, props, label);
  return {
    name: 'Badge',
    try: {
      render: () => b({ size: 'm' }, 'Capital'),
      code: '<IFS.Badge size="m">Capital</IFS.Badge>',
    },
    rows: {
      variants: [
        { name: 'Neutral', code: 'color="white"', text: 'Most categories. The default.', render: () => b({}, 'Capital') },
        { name: 'Red', code: 'color="red"', text: 'A category coloured red by the product, such as Regulatory.', render: () => b({ color: 'red' }, 'Regulatory') },
        { name: 'Green', code: 'color="green"', text: 'A category coloured green, such as Sustainability.', render: () => b({ color: 'green' }, 'Sustainability') },
        { name: 'Orange', code: 'color="orange"', text: 'A category coloured orange, such as Growth.', render: () => b({ color: 'orange' }, 'Growth') },
        { name: 'Info', code: 'color="info"', text: 'A source or reference, as on a source card.', render: () => b({ color: 'info', iconLeft: 'system-access-point' }, 'Asset register') },
        { name: 'Ghost', code: 'color="ghost"', text: 'No fill, for a quiet label among other text.', render: () => b({ color: 'ghost' }, 'Opex') },
        { name: 'With icon', code: 'iconLeft="system-star-favourite"', text: 'An icon before the label.', render: () => b({ iconLeft: 'system-star-favourite' }, 'Favourite') },
        { name: 'With avatar', code: 'avatar={{ name: "Tom Nguyen" }}', text: 'A person, such as the owner of an item.', render: () => b({ size: 'm', avatar: { initials: 'TN', type: 'blue' } }, 'Tom Nguyen') },
      ],
      sizes: [
        { name: 'L', code: 'size="l"', text: 'Next to a large heading.', render: () => b({ size: 'l' }, 'Capital') },
        { name: 'M', code: 'size="m"', text: 'In a table cell or a card.', render: () => b({ size: 'm' }, 'Capital') },
        { name: 'S', code: 'size="s"', text: 'In dense rows. The default.', render: () => b({ size: 's' }, 'Capital') },
      ],
      states: [
        { name: 'Loading', code: 'color="loading"', text: 'The category is still loading.', render: () => b({ color: 'loading', size: 'm' }) },
        { name: 'Long label', code: 'children', text: 'Ends in an ellipsis past 12.5rem; the full label shows on hover.', render: () => b({ size: 'm' }, 'Distribution substation transformer replacement programme') },
      ],
    },
  };
})();
