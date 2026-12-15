/* Cooper chip page spec (Dec 11): one example in Try it, named states as rows. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const chip = p => h(I.CooperChip, p, '3 recommendations');
  return {
    name: 'Cooper chip',
    try: { render: () => chip({}), code: '<IFS.CooperChip onClick={…}>3 recommendations</IFS.CooperChip>' },
    rows: {
      states: [
        { name: 'Rest', text: 'Cooper has recommendations for this item. Click to open them.', render: () => chip({}) },
        { name: 'Hover', code: 'state="hover"', text: 'Under the pointer.', render: () => chip({ state: 'hover' }) },
        { name: 'Focus', code: 'state="focus"', text: 'Keyboard focus shows the focus ring.', render: () => chip({ state: 'focus' }) },
        { name: 'Selected', code: 'selected', text: 'While its recommendations are open.', render: () => chip({ selected: true }) },
        { name: 'Disabled', code: 'disabled', text: 'Shown but can’t be opened right now.', render: () => chip({ disabled: true }) },
      ],
    },
  };
})();
