/* StageProgress page spec (Dec 11): one real example in Try it, named rows below. Every visual is the real kit (IFS.*).
   Dec 17 night (page checklist): pinned anatomy and a do/don't pair added; two-column rows (owner Dec 17): the rows show three stages so each fits the picture column. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = (node, max) => h('div', { style: { inlineSize: '100%', maxInlineSize: max || '24rem' } }, node);
  const STAGES = ['Step 1', 'Step 2', 'Step 3', 'Step 4'].map(label => ({ label }));
  const STAGES3 = STAGES.slice(0, 3);
  const one = (status, extra) => wrap(h(I.StageProgress, { steps: [Object.assign({ label: 'Step 1', status }, extra)] }), '8rem');
  return {
    name: 'StageProgress',
    // owner Dec 17: two-column rows like every page
    try: {
      render: () => wrap(h(I.StageProgress, { current: 2, steps: STAGES })),
      code: '<IFS.StageProgress current={2} steps={[{ label: "Step 1" }, { label: "Step 2" }, { label: "Step 3" }, { label: "Step 4" }]} />',
      wide: true,
    },
    rows: {
      variants: [
        { name: 'In progress', code: 'current={1}', text: 'Earlier stages are done, the current one is in progress, later ones are ahead.', render: () => wrap(h(I.StageProgress, { current: 1, steps: STAGES3 }), '100%') },
        { name: 'All done', code: 'current={4}', text: 'Every stage is completed.', render: () => wrap(h(I.StageProgress, { current: 4, steps: STAGES3 }), '100%') },
        { name: 'Long stage name', code: 'steps={[…]}', text: 'A name longer than the stage ends in an ellipsis; the full name shows in a tooltip.', render: () => wrap(h(I.StageProgress, { current: 1, steps: [{ label: 'Step 1' }, { label: 'A much longer step name than fits' }, { label: 'Step 3' }] }), '100%') },
      ],
      states: [
        { name: 'Completed', code: 'status="completed"', text: 'A stage that is done.', render: () => one('completed') },
        { name: 'In progress', code: 'status="in-progress"', text: 'The stage the item is in now.', render: () => one('in-progress') },
        { name: 'Not started', code: 'status="not-started"', text: 'A stage still ahead.', render: () => one('not-started') },
        { name: 'Hover', code: 'state="hover"', text: 'Shows the stage’s tooltip; stages are not clickable.', render: () => h('div', { style: { paddingBlockEnd: 'var(--space-800)', paddingInlineStart: 'var(--space-1100)' } }, one('in-progress', { state: 'hover', tooltip: 'Reviewers check the business case' })) },
      ],
    },
    anatomy: {
      render: () => h(I.StageProgress, { current: 1, steps: [{ label: 'Step 1' }, { label: 'Step 2' }] }),
      parts: [
        { selector: '.ifs-stage', at: 'start', below: true },
        { selector: '.ifs-stage .ifs-icon' },
        { selector: '.ifs-stage__label' },
        { selector: '.ifs-stage__line', below: true },
      ],
    },
    dd: [
      { kind: 'do', cap: 'Stage names that fit', why: 'One word where possible, so every name shows in full (rule 8.72).', render: () => wrap(h(I.StageProgress, { current: 1, steps: [{ label: 'Input' }, { label: 'Review' }, { label: 'Approve' }] }), '24rem') },
      { kind: 'dont', cap: 'Long stage names', why: 'A name longer than its stage is cut; the full name only shows in a tooltip.', render: () => wrap(h(I.StageProgress, { current: 1, steps: [{ label: 'Collect the input' }, { label: 'Review by the board' }, { label: 'Final approval' }] }), '24rem') },
    ],
    parts: {
      Step: { code: '<IFS.StageProgress steps={[{ label: "Step 1", status: "completed" }]} />', text: 'One stage. Old name of a stage: pass it in steps instead.', render: () => one('completed') },
      Stepper: { code: '<IFS.StageProgress current={1} steps={[…]} />', text: 'Old name of StageProgress; use StageProgress.', render: () => wrap(h(I.StageProgress, { current: 1, steps: STAGES3 }), '100%') },
    },
  };
})();
