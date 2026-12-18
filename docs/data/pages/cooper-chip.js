/* Cooper chip page spec (Dec 11; page checklist Dec 17 night): one example in Try it, named states as rows. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const chip = (p, t) => h(I.CooperChip, p, t || '3 recommendations');
  return {
    name: 'Cooper chip',
    try: { render: () => chip({}), code: '<IFS.CooperChip onClick={…}>3 recommendations</IFS.CooperChip>' },
    rows: {
      states: [
        { name: 'Rest', text: 'Cooper has recommendations for this item. Click to open them.', render: () => chip({}) },
        { name: 'Hover', code: 'state="hover"', text: 'Under the pointer.', render: () => chip({ state: 'hover' }) },
        { name: 'Focus', code: 'state="focus"', text: 'Keyboard focus shows the focus ring.', render: () => chip({ state: 'focus' }) },
        { name: 'Selected', code: 'selected', text: 'While its recommendations are open: a thin copper line inside its edge.', render: () => chip({ selected: true }) },
        { name: 'Disabled', code: 'disabled', text: 'Shown but can’t be opened right now.', render: () => chip({ disabled: true }) },
      ],
    },
    anatomy: {
      render: () => chip({ tabIndex: -1, 'aria-hidden': true }),
      parts: [
        { selector: '.ifs-cooper-chip', below: true, at: 'start' },
        { selector: '.ifs-cooper-chip > svg' },
        { selector: '.ifs-cooper-chip__label' },
      ],
    },
    dd: [
      { kind: 'do', cap: 'On something that already exists', why: 'A node, asset, field or row Cooper has a recommendation for.', render: () => chip({}, '1 recommendation') },
      { kind: 'dont', cap: 'As a way to open Cooper', why: 'That is the Cooper button’s job; the chip opens one recommendation.', render: () => chip({}, 'Ask Cooper') },
    ],
  };
})();
