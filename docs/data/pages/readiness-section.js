/* Readiness section page spec (Dec 11). Try it = one open readiness card; rows = what sits on its right, and open or closed. Real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '22rem' } }, node);
  const facts = rows => h(I.ReadinessFacts, { rows });
  const sec = (p, body) => wrap(h(I.ReadinessSection, p, body));
  return {
    name: 'Readiness section',
    try: {
      render: () => sec({ title: 'Budget check', badge: { label: 'Over by $140M', tone: 'danger' }, defaultOpen: true },
        h(React.Fragment, null, h('p', null, 'Proposed spend is over the FY27 capital budget approved for this plan.'),
          facts([['Approved FY27 budget', '$2.10B'], ['Proposed spend', '$2.24B'], ['Over by', '$140M', 'danger']]))),
      code: '<IFS.ReadinessSection title="Budget check" badge={{ label: \'Over by $140M\', tone: \'danger\' }} defaultOpen>…</IFS.ReadinessSection>',
    },
    rows: {
      variants: [
        { name: 'With badge', code: 'badge="1,621"', text: 'A plain number or word that sums up the section.', render: () => sec({ title: 'Re-scored', badge: '1,621' }, facts([['Gained', '357']])) },
        { name: 'With toned badge', code: "badge={{ label, tone: 'success', icon }}", text: 'A result that helps or blocks approval, with its colour and icon.', render: () => sec({ title: 'Portfolio impact', badge: { label: '+4.8%', tone: 'success', icon: 'arrow-caret-up-filled' } }, facts([['Change', '+4.8%', 'success']])) },
        { name: 'With counter', code: 'count={2}', text: 'How many items are inside, such as reviewer notes.', render: () => sec({ title: 'Reviewer notes', count: 2 }, facts([['K. Duval', 'Check the FY28 split.']])) },
      ],
      states: [
        { name: 'Closed', text: 'Only the title row; the caret opens it. The default.', render: () => sec({ title: 'Budget check', badge: { label: 'Over by $140M', tone: 'danger' } }, facts([['Over by', '$140M', 'danger']])) },
        { name: 'Open', code: 'defaultOpen', text: 'The facts behind the result show under the title.', render: () => sec({ title: 'Portfolio impact', badge: { label: '+4.8%', tone: 'success', icon: 'arrow-caret-up-filled' }, defaultOpen: true }, facts([['Current', '$2.14B'], ['Proposed', '$2.24B'], ['Change', '+4.8%', 'success']])) },
      ],
    },
  };
})();
