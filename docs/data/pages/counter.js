/* Counter page spec (Dec 11): one real example in Try it, named rows below. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  return {
    name: 'Counter',
    try: {
      render: () => h(I.Counter, null, 12),
      code: '<IFS.Counter>12</IFS.Counter>',
    },
    rows: {
      variants: [
        { name: 'Number', code: 'children', text: 'How many items, such as open approvals. Exact up to 999.', render: () => h(I.Counter, null, 12) },
        { name: 'With dot', code: 'indicator', text: 'Something new among them; the dot is also said in words.', render: () => h(I.Counter, { indicator: true }, 3) },
        { name: 'Compact', code: '{1548}', text: 'From 1,000 it shortens to 1.5K; the exact number stays in its name.', render: () => h(I.Counter, null, 1548) },
        { name: 'Exact', code: 'exact', text: 'Shows the full number when it must be read exactly.', render: () => h(I.Counter, { exact: true }, 1548) },
      ],
      sizes: [
        { name: 'S', code: 'size="s"', text: 'In tabs, chips and S controls. The default.', render: () => h(I.Counter, { size: 's' }, 128) },
        { name: 'M', code: 'size="m"', text: 'Next to M text and headings.', render: () => h(I.Counter, { size: 'm' }, 128) },
      ],
    },
  };
})();
