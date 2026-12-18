/* RegionState page spec (Dec 11; page checklist Dec 17 night): Try it with every cause, named rows, pinned anatomy, pairs.
   Every visual is the real kit (IFS.*). Top examples name the button by its part (Primary button); pairs keep real-use labels. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '22rem' } }, node);
  const rs = props => wrap(h(I.RegionState, props));
  const P = { label: 'Primary button' };
  const CAUSE = {
    'first-run': { heading: 'No projects yet', body: 'Create a project to start tracking its budget.', primaryAction: P },
    'empty-container': { heading: 'No tasks in this project', body: 'Add a task to start planning.', primaryAction: P },
    'all-done': { heading: 'All caught up', body: 'No approvals are waiting for you.' },
    error: { heading: 'Couldn’t load the budget', body: 'The server didn’t respond. Try again in a minute.', primaryAction: P },
    'no-access': { heading: 'You don’t have access to this project', body: 'Ask the project owner to share it with you.', primaryAction: P },
    'no-results': { heading: 'No projects match these filters', body: 'Try a different term, or clear filters to see all projects.', primaryAction: P },
    'no-results-similar': { heading: 'No results for “Projet”', body: 'You might be looking for', suggestions: ['Project 1', 'Project 2'] },
    loading: { heading: 'Loading projects…' },
  };
  const OPTS = [['first-run', 'First run'], ['empty-container', 'Empty'], ['all-done', 'All done'], ['error', 'Error'], ['no-access', 'No access'], ['no-results', 'No results'], ['no-results-similar', 'Similar'], ['loading', 'Loading']].map(([value, label]) => ({ value, label }));
  const one = c => rs(Object.assign({ cause: c }, CAUSE[c]));
  return {
    name: 'RegionState',
    playground: {
      controls: [
        { prop: 'cause', label: 'Cause', kind: 'segmented', default: 'first-run', options: OPTS },
        { prop: 'full', label: 'Full size', kind: 'switch', default: false },
      ],
      render: (p, act) => {
        const c = Object.assign({ cause: p.cause }, CAUSE[p.cause]);
        if (c.primaryAction) c.primaryAction = { label: 'Primary button', onClick: () => act('Pressed “Primary button”') };
        return p.full ? h('div', { style: { display: 'flex', inlineSize: '100%', blockSize: '16rem' } }, h(I.RegionState, Object.assign({ size: 'full' }, c))) : rs(c);
      },
      code: p => { const c = CAUSE[p.cause]; return `<IFS.RegionState cause="${p.cause}"${p.full ? ' size="full"' : ''} heading="${c.heading.replace(/“|”/g, '')}"${c.body ? ` body="${c.body}"` : ''}${c.primaryAction ? ' primaryAction={{ label: "Primary button", onClick: … }}' : ''}${c.suggestions ? ' suggestions={[…]}' : ''} />`; },
    },
    rows: {
      variants: [
        { name: 'First run', code: 'cause="first-run"', text: 'Nothing has been made yet; invite the first one.', render: () => one('first-run') },
        { name: 'Empty container', code: 'cause="empty-container"', text: 'This container exists but holds nothing yet.', render: () => one('empty-container') },
        { name: 'All done', code: 'cause="all-done"', text: 'Everything is handled; nothing waits for the person.', render: () => one('all-done') },
        { name: 'Error', code: 'cause="error"', text: 'The region couldn’t load; say why and offer a retry.', render: () => one('error') },
        { name: 'No access', code: 'cause="no-access"', text: 'The person can’t see this; say who can give access.', render: () => one('no-access') },
        { name: 'No results', code: 'cause="no-results"', text: 'A search or filter found nothing.', render: () => one('no-results') },
        { name: 'No results, with suggestions', code: 'cause="no-results-similar"', text: 'Nothing matched, but close matches exist.', render: () => one('no-results-similar') },
        { name: 'Loading', code: 'cause="loading"', text: 'Loading content whose shape isn’t known. No buttons.', render: () => one('loading') },
      ],
      sizes: [
        { name: 'Section', code: 'size="section"', text: 'Inside a card or panel; hugs its content. The default.', render: () => one('all-done') },
        { name: 'Full', code: 'size="full"', text: 'Fills a page or main region and centres in it.', render: () => h('div', { style: { display: 'flex', inlineSize: '100%', blockSize: '16rem' } }, h(I.RegionState, Object.assign({ size: 'full', cause: 'all-done' }, CAUSE['all-done']))) },
      ],
    },
    anatomy: {
      // Narrow, so the heading and body lines fill the width and the start pins land on the text
      render: () => h('div', { style: { inlineSize: '12rem' } }, h(I.RegionState, { cause: 'first-run', heading: 'No projects in this portfolio yet', body: 'Create a project to start tracking its budget.', primaryAction: { label: 'Primary button' } })),
      parts: [
        { selector: '.ifs-state-media' },
        { selector: '.ifs-empty__heading', at: 'start' },
        { selector: '.ifs-empty__body', at: 'start', below: true },
        { selector: '.ifs-empty__actions > .ifs-button', below: true },
      ],
    },
    dd: [
      { kind: 'do', cap: 'Situation, next step, the button that does it', why: 'The heading says what is going on, the body what to do, the button does it (rule 8.22).', render: () => rs({ cause: 'first-run', heading: 'No projects yet', body: 'Create a project to start tracking its budget.', primaryAction: { label: 'Create project' } }) },
      { kind: 'dont', cap: 'A vague heading and no way on', why: '“No data” doesn’t say why or what to do next.', render: () => rs({ cause: 'first-run', heading: 'No data', body: 'There is nothing here.', primaryAction: { label: 'OK' } }) },
      { kind: 'do', cap: 'Say who can give access', why: 'People know what to do and who to ask (rule 8.22).', render: () => rs({ cause: 'no-access', heading: 'You don’t have access to this project', body: 'Ask the project owner to share it with you.', primaryAction: { label: 'Request access' } }) },
      { kind: 'dont', cap: 'An error code', why: 'Say what went wrong in the person’s words, never a code alone (rule 8.18).', render: () => rs({ cause: 'error', heading: 'Error 403', body: 'Forbidden.', primaryAction: { label: 'Try again' } }) },
    ],
  };
})();
