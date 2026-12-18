/* Global search pattern page (Dec 17 night, PATTERN-LAYOUT; model: cooper.js): the search on its own, in every state, with no app around it. Generic content
   (an investment-planning app: projects, portfolios, documents), part names for controls. The search layer is composed the way the
   kit's prototype composes it (Search + an inline Popover + ChipRow + SearchModal groups + RegionState); drawn by assets/component-page.js. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  const PH = 'Search projects, portfolios, documents, and more';
  const W = 560;
  const row = (gap, kids, extra) => h('div', { style: Object.assign({ display: 'flex', alignItems: 'center', gap: 'var(--space-' + gap + ')', flexWrap: 'wrap' }, extra) }, kids);
  const soft = text => h('span', { className: 't-body-m-regular', style: { color: 'var(--color-text-softer)' } }, text);
  const title = text => h('span', { className: 't-label-m-medium' }, text);
  const sep = () => h('hr', { 'aria-hidden': 'true', style: { margin: 0, border: 0, borderBlockStart: 'var(--border-width-default) solid var(--color-border-soft)' } });

  const ST = { Approved: 'success', 'In review': 'warning', Draft: 'gray', Active: 'success' };
  const ind = s => h(I.Indicator, { size: 'xs', type: ST[s] }, s);
  const PROJECTS = [
    { label: 'Fleet renewal', code: 'PRJ-1024', description: 'North region · Alex Kim · Updated today', icon: 'currency-dollar', status: ind('Approved') },
    { label: 'Fleet tracking system', code: 'PRJ-1031', description: 'South region · Sam Lee · Updated 3 days ago', icon: 'currency-dollar', status: ind('In review') },
    { label: 'Fleet charging stations', code: 'PRJ-1040', description: 'North region · Jordan Patel · Updated 8 days ago', icon: 'currency-dollar', status: ind('Draft') },
  ];
  const PORTFOLIOS = [
    { label: 'Fleet and transport', code: 'PF-12', description: '14 projects · Riley Chen · Updated 2 days ago', icon: 'system-briefcase', status: ind('Active') },
  ];
  const DOCS = [
    { label: 'Fleet renewal cost estimate.xlsx', code: 'DOC-881', description: 'In Fleet renewal · Alex Kim · Updated today', icon: 'system-file' },
    { label: 'Fleet policy 2027.pdf', code: 'DOC-874', description: 'In Fleet and transport · Riley Chen · Updated 5 days ago', icon: 'system-file' },
  ];
  const withQ = (items, q) => items.map(it => Object.assign({ query: q }, it));
  // One result group: the kit's inline SearchModal as a group of the one listbox, with no frame of its own (as in the kit prototype).
  const group = (id, t, items, q) => h(I.SearchModal, { inline: true, group: true, id, title: t, items: withQ(items, q), onSelect: noop, maxHeight: 10000,
    style: { width: '100%', boxShadow: 'none', background: 'transparent', backdropFilter: 'none', WebkitBackdropFilter: 'none' } });
  const showAll = text => h('div', { style: { display: 'flex', justifyContent: 'flex-end' } }, h(I.Button, { type: 'ghost', size: 's', iconRight: 'arrow-right', onClick: noop }, text));

  const CHIPS = [['All', 9], ['Projects', 5], ['Portfolios', 1], ['Documents', 3]];
  const chipBar = (sel, counts = true, only) => row('200', [
    h('div', { key: 'c', style: { flex: '1 1 0', minInlineSize: 0 } }, h(I.ChipRow, { label: 'Types' },
      CHIPS.filter(([l]) => !only || only.includes(l)).map(([l, n]) => h(I.Chip, { key: l, selected: l === sel, onChange: noop, counter: counts ? n : undefined }, l)))),
    h(I.Menu, { key: 'm', label: 'Match', align: 'end', onSelect: noop, items: [{ label: 'Any field', value: 'any', selected: true }, { label: 'Name', value: 'name' }, { label: 'ID code', value: 'code' }],
      trigger: h(I.Button, { type: 'tertiary', size: 's', iconRight: 'arrow-caret-down-filled' }, 'Match: Any') }),
  ], { flexWrap: 'nowrap' });
  const keys = () => h('div', { className: 't-body-s-regular', style: { display: 'flex', flexWrap: 'wrap', gap: 'var(--space-400)', color: 'var(--color-text-softer)' } },
    [['↑↓', 'Move'], ['Enter', 'Open'], ['Ctrl+Enter', 'New tab'], ['Esc', 'Clear, then close']].map(([k, l]) => h('span', { key: k, style: { display: 'inline-flex', alignItems: 'center', gap: 'var(--space-100)' } }, h(I.Hotkey, null, k), l)));

  // The open search: the field, then the results card under it.
  const Open = ({ q = '', scope, filtersApplied, children }) => h('div', { role: 'search', 'aria-label': 'Global search', style: { inlineSize: W + 'px', maxInlineSize: '100%', display: 'flex', flexDirection: 'column', gap: 'var(--space-100)' } },
    h(I.Search, { placeholder: PH, defaultValue: q, scope, onScopeRemove: scope ? noop : undefined, filter: true, filtersApplied, onFilter: noop, 'aria-label': 'Search everything', style: { inlineSize: '100%' } }),
    h(I.Popover, { inline: true, 'aria-label': 'Search results', width: '100%', showClose: false },
      h('div', { style: { display: 'flex', flexDirection: 'column', gap: 'var(--space-300)' } }, children, sep(), keys())));

  const skeletonRows = () => h('div', { 'aria-hidden': 'true', style: { display: 'flex', flexDirection: 'column', gap: 'var(--space-300)' } }, [0, 1, 2].map(i =>
    h('div', { key: i, style: { display: 'flex', alignItems: 'center', gap: 'var(--space-300)' } },
      h(I.Skeleton, { shape: 'block', width: 24, height: 24 }),
      h('div', { style: { flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--space-100)' } }, h(I.Skeleton, { width: '45%', height: 14 }), h(I.Skeleton, { width: '70%', height: 12 })),
      h(I.Skeleton, { width: 64, height: 16 }))));

  const RECENT = [
    { label: 'Office upgrade', code: 'PRJ-1025', description: 'Project · Sam Lee', icon: 'currency-dollar', status: ind('In review') },
    { label: 'Data platform', code: 'PRJ-1026', description: 'Project · Jordan Patel', icon: 'currency-dollar', status: ind('Draft') },
    { label: 'Spend by quarter.xlsx', code: 'DOC-702', description: 'Document · Riley Chen', icon: 'system-file' },
  ];

  // The anatomy picture: the open search with results of one type, the Show all link and the hints.
  const anatomySearch = () => h(Open, { q: 'fleet' }, chipBar('All'), sep(),
    h('div', { role: 'listbox', 'aria-label': 'Search results' }, group('gs-an', 'Projects', PROJECTS.slice(0, 2), 'fleet'), showAll('Show all 5 projects')));

  const PAGE = {
    overview: 'Find any record from anywhere. The search opens from the search button in the nav bar, or / on any screen, and shows the best results of every type as people type.',
    when: [
      'Jumping to a record people know by name or ID.',
      'Finding records across the whole product.',
      'Going back to something opened recently.',
    ],
    whenNot: [
      'Searching inside one table: use the table’s own search (see [Tables](tables.html)).',
      'Searching on the map or in a panel: that search stays with its own pattern.',
      'Questions in plain language: ask [Cooper](cooper.html). Search never answers with AI.',
    ],
    variantsIntro: 'The way in, the field, and what it shows: results of every type, one type, and the filters.',
    statesIntro: 'Before typing, while loading, and when nothing is found or the search fails.',
    states: [
      '**Best match:** an exact name or ID match is already selected: one Enter opens it.',
      '**Typing again:** earlier results stay on screen until the new ones arrive.',
    ],
    anatomy: {
      render: anatomySearch,
      wide: true,
      edge: '[role="search"]',
      marks: ['.ifs-search', '.ifs-chip-row', '.ifs-search-modal', '[role="listbox"] .ifs-button--ghost', '.ifs-hotkey'],
      parts: [
        { name: 'Search field', text: 'Holds the query and the type pill. Clear resets the text, the type and the filters; the filter button sits at the end.' },
        { name: 'Type chips and Match', text: 'All, then each type with its result count; only types with results keep a chip. Match picks any field, the name or the ID.' },
        { name: 'Results', text: 'The type icon, the name with the typed words in bold, the ID, one detail line and the status.' },
        { name: 'Show all', text: 'All types show the top 3 of each; Show all opens one type.' },
        { name: 'Keyboard hints', text: 'How to move, open, open in a new tab and close.' },
      ],
    },
    steps: [
      '**Open.** The search button or /. Focus goes to the field.',
      '**Type.** Results come after a short pause; small typos still find results, and the header says what was searched instead.',
      '**Move and open.** ↑↓ moves through the rows and wraps; Enter opens; Ctrl+Enter or ⌘Enter opens in a new tab.',
      '**Limit to one type.** Pick a chip, or type a prefix such as “project:”. The type shows as a pill in the field.',
      '**Filter.** The filter button: filters apply at once, and the button gets a dot.',
      '**Close.** Esc clears the text, then the filters, then closes; focus goes back to the search button.',
    ],
    dd: [
      { kind: 'do', cap: 'Keep earlier results on screen while a refined search runs.', why: 'People keep their place.' },
      { kind: 'dont', cap: 'Clear the list or show “Searching…”.', why: 'The list jumps and people lose their place.' },
      { kind: 'do', cap: 'Offer ways to widen the search that find something.', why: 'Each option shows how many results it would add.',
        render: () => h('div', { style: { display: 'flex', flexDirection: 'column', gap: 'var(--space-200)' } }, title('Widen the search'),
          row('200', [h(I.Button, { key: 'a', type: 'secondary', size: 's', onClick: noop }, 'Remove filters (2)'), h(I.Button, { key: 'b', type: 'secondary', size: 's', onClick: noop }, 'Show all types (4)')])) },
      { kind: 'dont', cap: 'Offer options that still find nothing.', why: 'A second empty page wastes the person’s time.',
        render: () => h('div', { style: { display: 'flex', flexDirection: 'column', gap: 'var(--space-200)' } }, title('Widen the search'),
          row('200', [h(I.Button, { key: 'a', type: 'secondary', size: 's', onClick: noop }, 'Remove filters'), h(I.Button, { key: 'b', type: 'secondary', size: 's', onClick: noop }, 'Show all types'), h(I.Button, { key: 'c', type: 'secondary', size: 's', onClick: noop }, 'Match: Any field')])) },
      { kind: 'do', cap: 'Let Tab move focus to the next control.', why: 'Arrow keys move through the results; Tab leaves them.' },
      { kind: 'dont', cap: 'Use Tab to switch types.', why: 'Keyboard users get stuck in the search.' },
    ],
    writing: [
      'The placeholder names what can be found: “Search projects, portfolios, documents, and more”.',
      'No results: say what was searched, in order: the text, the type, the match and the filters.',
      'The error offers “Try again”, never “Retry”.',
    ],
    placement: [
      'The search button sits at the end of the nav bar, before notifications and the person’s initials.',
      'Open, the field grows out of the button in the nav bar row, about `37.5rem` wide; the results hang under it, `--space-100` below the field.',
      'Inside the results, sections are `--space-300` apart, with a soft line between them.',
      '**Narrow screens:** below 600 the field covers the whole nav bar while search is open. A narrow layout for the results is not designed yet.',
    ],
    inContext: [
      { id: 'open', view: 'open', title: 'Open, before typing', cap: 'The field grows in the nav bar; the last searches and recently opened records are one click away.', alt: 'Catalyst with the global search open in the nav bar: chips for recent searches and a list of recently opened records.' },
      { id: 'results', view: 'open', title: 'Results of every type', cap: 'The top results per type, the typed words in bold, a count on every type chip.', alt: 'The global search with the query “substation”: type chips with counts and grouped results for assets and investments.',
        run: "const i = document.querySelector('input[placeholder^=\"Search assets\"]'); if (i) { i.focus(); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(i, 'substation'); i.dispatchEvent(new Event('input', { bubbles: true })); } await new Promise(r => setTimeout(r, 1500));" },
      { id: 'one-type', view: 'open', title: 'One type', cap: 'A prefix limits the search to one type: every result, a count and a link to the full list.', alt: 'The global search limited to investments: a type pill in the field, a result count and the list of matching investments.',
        run: "const i = document.querySelector('input[placeholder^=\"Search assets\"]'); if (i) { i.focus(); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(i, 'inv: substation'); i.dispatchEvent(new Event('input', { bubbles: true })); } await new Promise(r => setTimeout(r, 1500));" },
      { id: 'error', view: 'error', title: 'The search fails', cap: 'The query, type and filters stay, and Try again runs the search once more.', alt: 'The global search showing an error message under the field with a Try again button.',
        run: "const b = document.querySelector('.ifs-navbar [aria-label^=\"Search\"]'); b && b.click(); await new Promise(r => setTimeout(r, 600)); const i = document.querySelector('input[placeholder^=\"Search assets\"]'); if (i) { i.focus(); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(i, 'substation'); i.dispatchEvent(new Event('input', { bubbles: true })); } await new Promise(r => setTimeout(r, 1800));" },
    ],
    related: {
      patterns: ['app-shell', 'tables', 'cooper'],
      components: ['Search', 'ChipRow', 'Chip', 'SearchModal', 'FilterPanel', 'RegionState', 'Hotkey'],
      later: ['A Cooper answer above the results', 'Searching people, help and settings', 'Saved searches and alerts', 'Ask Cooper as the last row, once its place is decided'],
    },
    a11y: [
      'The field is a combobox: ↑↓ moves the active result, which is announced with its type and position; Enter opens it.',
      'The whole result list is one tab stop. Tab never switches types.',
      'Keyboard path: the field, Clear, Filters, the type chips, Match, Show all, then Try again when it shows.',
      '/ opens search only when focus is not in a text field, and people can turn single-key shortcuts off (rule 9.18).',
      'Esc clears, then closes, with focus back on the search button (rule 9.6).',
    ],
  };

  return {
    name: 'Global search',
    rowsWide: true,
    rows: {
      variants: [
        { name: 'Search button', code: '<IFS.IconButton icon="system-search" label="Search" aria-keyshortcuts="/" />', text: 'The way in, at the end of the app bar: a click or / opens the search on any screen.',
          render: () => row('300', [h(I.IconButton, { key: 'b', type: 'tertiary', icon: 'system-search', label: 'Search', 'aria-keyshortcuts': '/', onClick: noop }), h('span', { key: 'k', style: { display: 'inline-flex', alignItems: 'center', gap: 'var(--space-100)' } }, soft('Shortcut'), h(I.Hotkey, null, '/'))]) },
        { name: 'Search field', code: `<IFS.Search placeholder="${PH}" filter onFilter={…} />`, text: 'The field the button opens into: it names what can be found, with the filter button at the end.',
          render: () => h('div', { style: { inlineSize: W + 'px', maxInlineSize: '100%' } }, h(I.Search, { placeholder: PH, filter: true, onFilter: noop, state: 'focus', style: { inlineSize: '100%' } })) },
        { name: 'Results, all types', code: '<IFS.Chip counter={5}>Projects</IFS.Chip> + <IFS.SearchModal inline group title="Projects" query="fleet" items={results} />', text: 'Typing shows the top results of each type with a count per type chip; Show all opens one type.',
          render: () => h(Open, { q: 'fleet' }, chipBar('All'), sep(),
            h('div', { role: 'listbox', 'aria-label': 'Search results', style: { display: 'flex', flexDirection: 'column', gap: 'var(--space-300)' } },
              h('div', null, group('gs-p', 'Projects', PROJECTS.slice(0, 2), 'fleet'), showAll('Show all 5 projects')),
              group('gs-f', 'Portfolios', PORTFOLIOS, 'fleet'),
              h('div', null, group('gs-d', 'Documents', DOCS.slice(0, 2), 'fleet'), showAll('Show all 3 documents')))) },
        { name: 'One type', code: '<IFS.Search scope="Projects" onScopeRemove={…} /> + "5 results" + <IFS.LinkButton>View all in Projects</IFS.LinkButton>', text: 'Limited to one type with a chip or a prefix such as "project:": every result, a count and a link to the full list.',
          render: () => h(Open, { q: 'fleet', scope: 'Projects' }, chipBar('Projects'), sep(),
            row('200', [h('span', { key: 'n', style: { flex: 1 } }, title('5 results')), h(I.LinkButton, { key: 'l', size: 's', href: '#', onClick: e => e.preventDefault() }, 'View all in Projects')], { flexWrap: 'nowrap' }),
            h('div', { role: 'listbox', 'aria-label': 'Search results' }, group('gs-one', 'Projects', PROJECTS.concat([
              { label: 'Fleet maintenance contract', code: 'PRJ-1052', description: 'East region · Riley Chen · Updated 12 days ago', icon: 'currency-dollar', status: ind('Draft') },
              { label: 'Fleet safety training', code: 'PRJ-1058', description: 'West region · Sam Lee · Updated 20 days ago', icon: 'currency-dollar', status: ind('Approved') }]), 'fleet'))) },
        { name: 'Filters applied', code: '<IFS.Search filter filtersApplied /> + <IFS.FilterPanel inline kind="categories" … />', text: 'The filter button opens sort and filters inside the results; applied filters show as a dot on the button, never as chips.',
          render: () => h(Open, { q: 'fleet', scope: 'Projects', filtersApplied: true }, chipBar('Projects'), sep(),
            h(I.FilterPanel, { inline: true, kind: 'categories', title: 'Sort and filter · Projects', width: '100%', onChange: noop, onClearAll: noop, resultCount: 2,
              defaultValue: { status: ['Approved'] },
              groups: [{ id: 'sort', label: 'Sort by', kind: 'sort', multiple: false, defaultValue: 'Relevance', options: ['Relevance', 'Name A–Z', 'Last edited'] },
                { id: 'status', label: 'Status', options: ['Approved', 'In review', 'Draft'] }, { id: 'owner', label: 'Owner', options: ['Alex Kim', 'Sam Lee', 'Jordan Patel', 'Riley Chen'] }]
                .map(g => Object.assign({}, g, { options: g.options.map(v => ({ value: v, label: v })) })) })) },
        { name: 'Cooper search', code: '<IFS.Search cooper placeholder="Ask anything" /> + <IFS.SearchModal title="Suggested questions" items={…} />', text: 'Questions in plain language go to Cooper, not to the global search: a separate field with suggested questions under it.',
          render: () => h('div', { style: { inlineSize: '22.5rem', maxInlineSize: '100%', display: 'flex', flexDirection: 'column', gap: 'var(--space-100)' } },
            h(I.Search, { cooper: true, placeholder: 'Ask anything', width: '100%', onSubmit: noop }),
            h(I.SearchModal, { id: 'gs-cooper', title: 'Suggested questions', items: ['Which projects are over budget?', 'What changed in Fleet renewal this week?', 'Show spend by quarter'], onSelect: noop })) },
      ],
      states: [
        { name: 'Empty field', code: '<IFS.ChipRow>{searches.map(s => <IFS.Chip kind="suggestion" … />)}</IFS.ChipRow> + <IFS.SearchModal inline group title="Recently opened" items={…} />', text: 'Before anything is typed: your last searches and the items you opened last, one click away.',
          render: () => h(Open, {}, chipBar('All', false),
            sep(),
            h('div', { style: { display: 'flex', flexDirection: 'column', gap: 'var(--space-200)' } },
              row('200', [h('span', { key: 't', style: { flex: 1 } }, title('Your searches')), h(I.Button, { key: 'c', type: 'ghost', size: 's', onClick: noop }, 'Clear all')], { flexWrap: 'nowrap' }),
              h(I.ChipRow, { label: 'Your searches' }, ['fleet', 'office upgrade', 'PRJ-1026'].map(s => h(I.Chip, { key: s, kind: 'suggestion', iconLeft: 'system-clock-time', onClick: noop }, s)))),
            sep(),
            h('div', { role: 'listbox', 'aria-label': 'Recently opened' }, group('gs-recent', 'Recently opened', RECENT, ''))) },
        { name: 'First visit', code: '<IFS.RegionState cause="first-run" icon={null} heading="Nothing opened yet" body="…" />', text: 'Nothing searched or opened yet: one line on what will appear here, and no type chips.',
          render: () => h(Open, {}, h(I.RegionState, { cause: 'first-run', icon: null, heading: 'Nothing opened yet', body: 'Search by name, ID code, or any detail. Items you open show up here.' })) },
        { name: 'Loading', code: '<IFS.Skeleton shape="block" /> × 3', text: 'Three skeleton rows while the first results load; chips, filters and hints stay real. A refined search keeps the earlier results instead.',
          render: () => h(Open, { q: 'fleet' }, chipBar('All', false), sep(), skeletonRows()) },
        { name: 'No results', code: '<IFS.RegionState cause="no-results" icon={null} heading="No results for “fleet van”" body="Searched in projects, 1 filter." />', text: 'Says what was searched and offers only the ways to widen it that find something.',
          render: () => h(Open, { q: 'fleet van', scope: 'Projects', filtersApplied: true }, chipBar('All', false, ['All']), sep(),
            h(I.RegionState, { cause: 'no-results', icon: null, heading: 'No results for “fleet van”', body: 'Searched in projects, 1 filter.' }),
            h('div', { style: { display: 'flex', flexDirection: 'column', gap: 'var(--space-200)' } }, title('Widen the search'),
              row('200', [h(I.Button, { key: 'a', type: 'secondary', size: 's', onClick: noop }, 'Remove filters (2)'), h(I.Button, { key: 'b', type: 'secondary', size: 's', onClick: noop }, 'Show all types (4)')]))) },
        { name: 'Error', code: '<IFS.RegionState cause="error" heading="Search didn’t respond" primaryAction={{ label: "Try again" }} />', text: 'The search failed: the query, type and filters stay, and Try again runs it once more.',
          render: () => h(Open, { q: 'fleet' }, chipBar('All', false), sep(),
            h(I.RegionState, { cause: 'error', heading: 'Search didn’t respond', body: 'Your search for “fleet” is kept. Try again.', primaryAction: { label: 'Try again', onClick: noop } })) },
      ],
    },
    page: PAGE,
  };
})();
