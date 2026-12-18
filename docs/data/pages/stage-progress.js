/* StageProgress page spec (Dec 11): one real example in Try it, named rows below. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = (node, max) => h('div', { style: { inlineSize: '100%', maxInlineSize: max || '24rem' } }, node);
  const STAGES = ['Step 1', 'Step 2', 'Step 3', 'Step 4'].map(label => ({ label }));
  const one = (status, extra) => wrap(h(I.StageProgress, { steps: [Object.assign({ label: 'Step 1', status }, extra)] }), '8rem');
  return {
    name: 'StageProgress',
    rowsWide: true,
    try: {
      render: () => wrap(h(I.StageProgress, { current: 2, steps: STAGES })),
      code: '<IFS.StageProgress current={2} steps={[{ label: "Step 1" }, { label: "Step 2" }, { label: "Step 3" }, { label: "Step 4" }]} />',
      wide: true,
    },
    rows: {
      variants: [
        { name: 'In progress', code: 'current={1}', text: 'Earlier stages are done, the current one is in progress, later ones are ahead.', render: () => wrap(h(I.StageProgress, { current: 1, steps: STAGES }), '32rem') },
        { name: 'All done', code: 'current={4}', text: 'Every stage is completed.', render: () => wrap(h(I.StageProgress, { current: 4, steps: STAGES }), '32rem') },
        { name: 'Long stage name', code: 'steps={[…]}', text: 'A name longer than the stage ends in an ellipsis; the full name shows in a tooltip.', render: () => wrap(h(I.StageProgress, { current: 1, steps: [{ label: 'Step 1' }, { label: 'A much longer step name than fits' }, { label: 'Step 3' }] }), '32rem') },
      ],
      states: [
        { name: 'Completed', code: 'status="completed"', text: 'A stage that is done.', render: () => one('completed') },
        { name: 'In progress', code: 'status="in-progress"', text: 'The stage the item is in now.', render: () => one('in-progress') },
        { name: 'Not started', code: 'status="not-started"', text: 'A stage still ahead.', render: () => one('not-started') },
        { name: 'Hover', code: 'state="hover"', text: 'Shows the stage’s tooltip; stages are not clickable.', render: () => h('div', { style: { paddingBlockEnd: 'var(--space-800)', paddingInlineStart: 'var(--space-1100)' } }, one('in-progress', { state: 'hover', tooltip: 'Reviewers check the business case' })) },
      ],
    },
    parts: {
      Step: { code: '<IFS.StageProgress steps={[{ label: "Step 1", status: "completed" }]} />', text: 'One stage. Old name of a stage: pass it in steps instead.', render: () => one('completed') },
      Stepper: { code: '<IFS.StageProgress current={1} steps={[…]} />', text: 'Old name of StageProgress; use StageProgress.', render: () => wrap(h(I.StageProgress, { current: 1, steps: STAGES }), '32rem') },
    },
  };
})();
