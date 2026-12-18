/* Readiness facts page spec (Dec 11). Try it = the facts behind one readiness check; rows = plain and toned values. Real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '22rem' } }, node);
  return {
    name: 'Readiness facts',
    try: {
      render: () => wrap(h(I.ReadinessFacts, { rows: [['Approved budget', '$2.10M'], ['Proposed cost', '$2.24M'], ['Over by', '$140K', 'danger'], ['Requires', 'Finance lead sign-off']] })),
      code: '<IFS.ReadinessFacts rows={[[\'Approved budget\', \'$2.10M\'], [\'Proposed cost\', \'$2.24M\'], [\'Over by\', \'$140K\', \'danger\']]} />',
    },
    rows: {
      variants: [
        { name: 'Plain', code: '[label, value]', text: 'Label and value pairs with no judgement on them.', render: () => wrap(h(I.ReadinessFacts, { rows: [['Gained', '357'], ['Lost', '519'], ['Unchanged', '745']] })) },
        { name: 'Good value', code: "tone: 'success'", text: 'A value that helps the case, in the success colour.', render: () => wrap(h(I.ReadinessFacts, { rows: [['Current', '$2.14M'], ['Proposed', '$2.24M'], ['Change', '+4.8%', 'success']] })) },
        { name: 'Problem value', code: "tone: 'danger'", text: 'A value that blocks approval, in the danger colour.', render: () => wrap(h(I.ReadinessFacts, { rows: [['Approved budget', '$2.10M'], ['Over by', '$140K', 'danger']] })) },
      ],
    },
  };
})();
