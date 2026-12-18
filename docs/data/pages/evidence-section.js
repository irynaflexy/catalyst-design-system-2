/* Evidence section page spec (Dec 11). Try it = one titled section of the evidence chain with its source cards. Real kit (IFS.*).
   It only groups source cards under a title, so it has no variants; the cards' own kinds are on the Source card page. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  const ITEMS = [
    { key: 'a', title: 'Cost estimate review', onOpen: noop, children: '“Three vendor quotes came in 18% over the estimate.”', badge: 'Cost risk rising' },
    { key: 'b', title: 'Resourcing plan', onOpen: noop, children: '“The delivery team is fully booked until Q3.”', badge: 'Limited team capacity' },
  ];
  return {
    name: 'Evidence section',
    try: {
      render: () => h('div', { style: { inlineSize: '100%', maxInlineSize: '22rem' } }, h(I.EvidenceSection, { title: 'Why it’s flagged', items: ITEMS })),
      code: '<IFS.EvidenceSection title="Why it’s flagged" items={sources} />',
    },
  };
})();
