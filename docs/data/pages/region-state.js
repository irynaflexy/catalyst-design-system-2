/* RegionState page spec (Dec 11): one real example in Try it, named rows below. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '22rem' } }, node);
  const rs = props => wrap(h(I.RegionState, props));
  return {
    name: 'RegionState',
    try: {
      render: () => rs({ cause: 'first-run', heading: 'No scenarios yet', body: 'Create a scenario to compare investment plans.', primaryAction: { label: 'Create scenario' } }),
      code: '<IFS.RegionState cause="first-run" heading="No scenarios yet" body="Create a scenario to compare investment plans." primaryAction={{ label: "Create scenario" }} />',
    },
    rows: {
      variants: [
        { name: 'First run', code: 'cause="first-run"', text: 'Nothing has been made yet; invite the first one.', render: () => rs({ cause: 'first-run', heading: 'No scenarios yet', body: 'Create a scenario to compare plans.', primaryAction: { label: 'Create scenario' } }) },
        { name: 'Empty container', code: 'cause="empty-container"', text: 'This container exists but holds nothing yet.', render: () => rs({ cause: 'empty-container', heading: 'No investments in this portfolio', body: 'Add an investment to start planning.', primaryAction: { label: 'Add investment' } }) },
        { name: 'All done', code: 'cause="all-done"', text: 'Everything is handled; nothing waits for you.', render: () => rs({ cause: 'all-done', heading: 'All caught up', body: 'No approvals are waiting for you.' }) },
        { name: 'Error', code: 'cause="error"', text: 'The region couldn’t load; say why and offer a retry.', render: () => rs({ cause: 'error', heading: 'Couldn’t load the budget', body: 'The server didn’t respond. Try again in a minute.', primaryAction: { label: 'Try again' } }) },
        { name: 'No access', code: 'cause="no-access"', text: 'You can’t see this; say who can give access.', render: () => rs({ cause: 'no-access', heading: 'You don’t have access to this portfolio', body: 'Ask the portfolio owner to share it with you.' }) },
        { name: 'No results', code: 'cause="no-results"', text: 'A search or filter found nothing.', render: () => rs({ cause: 'no-results', heading: 'No investments match your filters', body: 'Clear filters to see every investment.', primaryAction: { label: 'Clear filters' } }) },
        { name: 'No results, with suggestions', code: 'cause="no-results-similar"', text: 'Nothing matched, but close matches exist.', render: () => rs({ cause: 'no-results-similar', heading: 'No results for “Substaton”', body: 'You might be looking for', suggestions: ['Substation upgrade', 'Substation rebuild'] }) },
        { name: 'Loading', code: 'cause="loading"', text: 'Loading content whose shape isn’t known.', render: () => rs({ cause: 'loading', heading: 'Loading scenarios…' }) },
      ],
      sizes: [
        { name: 'Section', code: 'size="section"', text: 'Inside a card or panel; hugs its content. The default.', render: () => rs({ cause: 'all-done', heading: 'All caught up', body: 'No approvals are waiting for you.' }) },
        { name: 'Full', code: 'size="full"', text: 'Fills a page or main region and centres in it.', render: () => h('div', { style: { display: 'flex', inlineSize: '100%', blockSize: '16rem' } }, h(I.RegionState, { size: 'full', cause: 'all-done', heading: 'All caught up', body: 'No approvals are waiting for you.' })) },
      ],
    },
  };
})();
