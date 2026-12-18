/* ProgressIndicator page spec (Dec 17 night, page checklist): one entry for the bar and the ring (owner Dec 14).
   Named two-column rows, pinned anatomy (the bar), pairs. Every visual is the real kit (IFS.ProgressBar, IFS.ProgressRing).
   The page has no Try it section: the generator marks this entry noTry; the try example below feeds the Code tab. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '22rem' } }, node);
  const bar = p => wrap(h(I.ProgressBar, p));
  return {
    name: 'ProgressIndicator',
    try: {
      render: () => bar({ value: 42, title: 'Importing projects', valueText: '520 of 1,240', helper: 'About 2 minutes left. You can leave this page.' }),
      code: '<IFS.ProgressBar value={42} title="Importing projects" valueText="520 of 1,240" helper="About 2 minutes left. You can leave this page." />',
    },
    rows: {
      variants: [
        { name: 'Bar', code: '<IFS.ProgressBar value={60} />', text: 'How far a task is, in a row or a panel, where a label next to it says what.', render: () => bar({ value: 60, label: 'Budget spent' }) },
        { name: 'Bar with value', code: 'showValue', text: 'Adds the rounded percentage at the end.', render: () => bar({ value: 68, label: 'Tasks done', showValue: true }) },
        { name: 'Bar for a long task', code: 'title valueText helper', text: 'Over 10 seconds: says what is happening and how far it is.', render: () => bar({ value: 68, title: 'Recalculating forecasts', valueText: '68 of 100 projects', helper: 'You can keep working.' }) },
        { name: 'Ring', code: '<IFS.ProgressRing value={60} />', text: 'How far, where there is little room: cards and KPI tiles.', render: () => h(I.ProgressRing, { value: 60, label: 'Completion' }) },
        { name: 'Ring with value', code: 'showValue', text: 'Adds the rounded percentage beside the ring.', render: () => h(I.ProgressRing, { value: 60, label: 'Completion', showValue: true }) },
      ],
      sizes: [
        { name: 'Ring 24', code: 'size={24}', text: 'In a table cell or a row. The default.', render: () => h(I.ProgressRing, { value: 72, label: 'Completion' }) },
        { name: 'Ring 48', code: 'size={48}', text: 'On a card where the ring is the main figure.', render: () => h(I.ProgressRing, { value: 72, size: 48, label: 'Completion' }) },
        { name: 'Bar', code: 'value', text: 'One height; it takes the width it is given.', render: () => bar({ value: 72, label: 'Completion' }) },
      ],
      states: [
        { name: 'In progress', code: 'value={42}', text: 'Any value from 0 to 100, never rounded to steps.', render: () => bar({ value: 42, title: 'Importing projects', valueText: '520 of 1,240' }) },
        { name: 'Unknown length', code: 'indeterminate', text: 'A segment slides along while the length isn’t known.', render: () => bar({ indeterminate: true, title: 'Preparing the export', helper: 'This can take a few minutes.' }) },
        { name: 'Error', code: 'status="error"', text: 'The task stopped; the bar keeps its value and the helper says why.', render: () => bar({ value: 42, status: 'error', title: 'Importing projects', valueText: '520 of 1,240', helper: 'Row 521 has no project ID. Fix it and try again.' }) },
      ],
    },
    anatomy: {
      render: () => h('div', { style: { inlineSize: '22rem' } }, h(I.ProgressBar, { value: 45, title: 'Importing', valueText: '558 of 1,240', helper: 'About 2 minutes left.' })),
      parts: [
        { selector: '.ifs-progress-task__title', at: 'start' },
        { selector: '.ifs-progress-task__value' },
        { selector: '.ifs-progress', below: true },
        { selector: '.ifs-progress__bar' },
        { selector: '.ifs-progress-task__helper', at: 'start', below: true },
      ],
    },
    dd: [
      { kind: 'do', cap: 'Say what is running and how far', why: 'A long task names itself and shows its count (rule 8.23).', render: () => bar({ value: 42, title: 'Importing projects', valueText: '520 of 1,240' }) },
      { kind: 'dont', cap: 'A bare bar for a long task', why: 'People can’t tell what is happening or how long it will take.', render: () => h('div', { style: { inlineSize: '100%', maxInlineSize: '22rem', paddingBlock: 'var(--space-300)' } }, h(I.ProgressBar, { value: 42 })) },
      { kind: 'do', cap: 'Unknown length: a moving segment', why: 'Use indeterminate until the task knows how far it is (rule 8.23).', render: () => bar({ indeterminate: true, title: 'Preparing the export' }) },
      { kind: 'dont', cap: 'A made-up percentage', why: 'While the length isn’t known, a number only guesses.', render: () => bar({ value: 50, title: 'Preparing the export', showValue: true }) },
    ],
  };
})();
