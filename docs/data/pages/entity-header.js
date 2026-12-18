/* EntityHeader page spec (Dec 11; checklist pass Dec 17 night). The thin header on the page of one entity. Try it = the full header (wide);
   the rows are two-column (the header narrows as it does below 720: two rows). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%' } }, node);
  const noop = () => {};
  const MENU = [{ label: 'Activity' }, { label: 'Duplicate' }, { label: 'Rename' }];
  const head = p => wrap(h(I.EntityHeader, Object.assign({ title: 'Project 1', titleMenu: MENU }, p)));
  const status = (t, label) => h(I.Indicator, { type: t || 'gray', size: 'xs' }, label || 'Draft');
  const views = () => h(I.SegmentedControl, { size: 's', defaultValue: 'overview', options: [{ value: 'overview', iconLeft: 'overview', ariaLabel: 'View 1' }, { value: 'map', iconLeft: 'node-map', ariaLabel: 'View 2' }] });
  const sec = () => h(I.Button, { type: 'secondary', size: 's' }, 'Secondary button');
  const pri = (label) => h(I.Button, { type: 'primary', size: 's' }, label || 'Primary button');
  return {
    name: 'EntityHeader',
    try: {
      wide: true,
      render: () => head({ id: 'ID-1024', onBack: noop, backLabel: 'Back to projects', status: status('warning', 'In review'), views: views(), actions: sec(), primaryAction: pri() }),
      code: '<IFS.EntityHeader title="Project 1" id="ID-1024" onBack={…} backLabel="Back to projects" titleMenu={[{ label: "Activity" }, …]} status={…} views={…} actions={…} primaryAction={<IFS.Button type="primary" size="s">Primary button</IFS.Button>} />',
    },
    rows: {
      variants: [
        { name: 'Title and menu', code: 'title titleMenu', text: 'The least it has: the entity’s name and its title menu.', render: () => head({}) },
        { name: 'With back', code: 'onBack backLabel="…"', text: 'A back button that goes up one level and names where it goes.', render: () => head({ onBack: noop, backLabel: 'Back to projects' }) },
        { name: 'With ID and status', code: 'id status={…}', text: 'The ID after the title, then an indicator that says where the entity stands.', render: () => head({ status: status() }) },
        { name: 'With views', code: 'views={…}', text: 'A small icon switch between views of the entity, after a divider.', render: () => head({ views: views() }) },
        { name: 'With actions', code: 'actions primaryAction', text: 'Other buttons, then the one main button, always shown and always last.', render: () => head({ actions: sec(), primaryAction: pri() }) },
      ],
    },
    // The old-name part comes before the anatomy: gen-components looks for it in the first part list
    parts: {
      ExploreHeader: {
        code: '<IFS.EntityHeader variant="map" search={{ placeholder: "Search" }} />',
        text: 'The map bar: search and filter at the start, collaborators and comments at the end.',
        render: () => wrap(h(I.EntityHeader, { variant: 'map', collaborators: null, search: { placeholder: 'Search' } })),
      },
    },
    anatomy: {
      render: () => h('div', { style: { inlineSize: '100%' } }, h(I.EntityHeader, { title: 'Project 1', id: 'ID-1024', onBack: noop, backLabel: 'Back to projects', titleMenu: MENU, status: status('warning', 'In review'), views: views(), actions: sec(), primaryAction: pri() })),
      parts: [
        { selector: '.ifs-page-header__left > .ifs-page-header__text > .ifs-icon-button, .ifs-page-header__left > .ifs-icon-button', at: 'start' },
        { selector: '.ifs-page-header__title', below: true },
        { selector: '.ifs-page-header__id' },
        { selector: '.ifs-page-header__menu', below: true },
        { selector: '.ifs-page-header__left .ifs-indicator' },
        { selector: '.ifs-page-header__left .ifs-segmented, .ifs-page-header__left [role="radiogroup"], .ifs-page-header__left [role="group"]', below: true },
        { selector: '.ifs-page-header__right > :first-child' },
        { selector: '.ifs-page-header__right > :last-child', below: true },
      ],
    },
    dd: [
      { kind: 'do', cap: 'One Primary, last', why: 'The main action is the one Primary and sits at the end (rule 14.2).', render: () => head({ actions: h(I.Button, { type: 'secondary', size: 's' }, 'Edit details'), primaryAction: pri('Submit') }) },
      { kind: 'dont', cap: 'Two Primary buttons', why: 'Neither reads as the main action.', render: () => head({ actions: h(I.Button, { type: 'primary', size: 's' }, 'Edit details'), primaryAction: pri('Submit') }) },
      { kind: 'do', cap: 'The title menu on every entity header', why: 'The ▾ opens the entity’s actions, Activity first (rule 12.1).', render: () => head({ status: status() }) },
      { kind: 'dont', cap: 'An entity header without its menu', why: 'People lose the way to Activity, Duplicate and Rename.', render: () => wrap(h(I.EntityHeader, { title: 'Project 1', status: status() })) },
    ],
  };
})();
