/* Documents popover page spec (Dec 11). Try it = the open popover with a record's documents; rows = short list, searchable and no results.
   Real kit (IFS.*), drawn open in place. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  const NAMES = [['Substation upgrade business case.pdf', 'Jan 15, 2026'], ['Q3 forecast.xlsx', 'Jan 12, 2026'], ['Board approval memo.docx', 'Dec 20, 2025'],
    ['Asset risk register.csv', 'Oct 18, 2025'], ['Feeder inspection log.pdf', 'Sep 2, 2025'], ['Capital plan FY27.xlsx', 'Aug 14, 2025'],
    ['Outage response notes.txt', 'Jul 1, 2025'], ['Pole replacement plan.docx', 'Jun 5, 2025'], ['Storm hardening memo.pdf', 'May 2, 2025'],
    ['Load forecast assumptions.xlsx', 'Apr 11, 2025'], ['Vendor contract renewal.pdf', 'Mar 3, 2025']];
  const DOCS = NAMES.map(([name, date], i) => ({ id: 'd' + i, name, date }));
  const pop = p => h(I.DocumentsPopover, { documents: DOCS.slice(0, 3), onOpen: noop, onClose: noop, onDownload: noop, onRemove: noop, width: 260, ...p });
  return {
    name: 'Documents popover',
    try: {
      render: () => h(I.DocumentsPopover, { documents: DOCS.slice(0, 4), onOpen: noop, onClose: noop, onDownload: noop, onRemove: noop }),
      code: '<IFS.DocumentsPopover documents={documents} onOpen={…} onDownload={…} onRemove={…} onClose={…} />',
    },
    rows: {
      variants: [
        { name: 'Short list', text: 'Under 10 documents: the rows only, as tall as they need. On hover each row offers ⋮ (or only Download when editable={false}).', render: () => pop({}) },
        { name: 'With search', code: 'searchThreshold={10}', text: 'From 10 documents a search field shows; the list scrolls after 360 px.', render: () => pop({ documents: DOCS }) },
      ],
      states: [
        { name: 'No results', code: 'defaultQuery="Pricing"', text: 'The search found nothing: it says so with the query.', render: () => pop({ documents: DOCS, defaultQuery: 'Pricing' }) },
      ],
    },
  };
})();
