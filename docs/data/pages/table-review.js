/* Table review page spec (Dec 11). Try it = the grouped review table with the "Unchanged" group folded. Real kit (IFS.*).
   Rows are full width (rowsWide): folded and open groups. Sorting and filters are the kit Table's. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const ROWS = [
    { id: 1, group: 'Biggest gainers', name: 'Substation upgrade', type: 'Reliability', total: { from: '$3.1M', to: '$4.4M' }, change: { value: '+$1.3M', direction: 'up' }, ratio: { from: '2.6', to: '3.7' } },
    { id: 2, group: 'Biggest gainers', name: 'Feeder hardening', type: 'Reliability', total: { from: '$5.0M', to: '$6.2M' }, change: { value: '+$1.2M', direction: 'up' }, ratio: { from: '2.5', to: '3.1' } },
    { id: 3, group: 'Lost the most value', name: 'Vegetation management', type: 'Safety', total: { from: '$4.2M', to: '$2.9M' }, change: { value: '-$1.3M', direction: 'down' }, ratio: { from: '1.6', to: '1.1' } },
    { id: 4, group: 'Lost the most value', name: 'Pole replacement', type: 'Asset renewal', total: { from: '$3.6M', to: '$3.0M' }, change: { value: '-$0.6M', direction: 'down' }, ratio: { from: '1.7', to: '1.4' } },
    { id: 5, group: 'Unchanged', name: 'Meter data platform', type: 'Cost', total: { from: '$1.2M', to: '$1.2M' }, ratio: { from: '1.4', to: '1.4' } },
    { id: 6, group: 'Unchanged', name: 'Feeder automation', type: 'Reliability', total: { from: '$2.0M', to: '$2.0M' }, ratio: { from: '2.1', to: '2.1' } },
  ];
  return {
    name: 'Table review',
    rowsWide: true,
    try: {
      render: () => h('div', { style: { inlineSize: '100%' } }, h(I.TableReview, { rows: ROWS, defaultCollapsed: ['Unchanged'] })),
      code: '<IFS.TableReview rows={investments} defaultCollapsed={[\'Unchanged\']} />',
      wide: true,
    },
    rows: {
      states: [
        { name: 'Group folded', code: "defaultCollapsed={['Unchanged']}", text: 'A group that needs no review starts folded; its count stays in view.', render: () => h('div', { style: { inlineSize: '100%' } }, h(I.TableReview, { rows: ROWS.slice(2), defaultCollapsed: ['Unchanged'] })) },
        { name: 'All groups open', text: 'Every group shows its investments.', render: () => h('div', { style: { inlineSize: '100%' } }, h(I.TableReview, { rows: ROWS.slice(2) })) },
      ],
    },
  };
})();
