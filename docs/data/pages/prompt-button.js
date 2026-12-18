/* Prompt button page spec (Dec 11; page checklist Dec 17 night): one example in Try it, named sizes and states as rows. The button
   family table on this page comes from the generator (left alone). Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const p = (props, label = 'Prompt 1') => h(I.PromptButton, props, label);
  const row = (...kids) => h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-200)' } }, ...kids);
  return {
    name: 'Prompt button',
    try: { render: () => p({ size: 'm' }, 'Compare to last quarter'), code: '<IFS.PromptButton onClick={…}>Compare to last quarter</IFS.PromptButton>' },
    rows: {
      sizes: [
        { name: 'M', code: 'size="m"', text: 'The default, and the size used everywhere: next to the Cooper button and in the empty chat panel.', render: () => p({ size: 'm' }) },
        { name: 'L', code: 'size="l"', text: 'Larger; no screen uses it now.', render: () => p({ size: 'l' }) },
      ],
      states: [
        { name: 'Rest', text: 'Ready to send its question to Cooper.', render: () => p({}) },
        { name: 'Hover', code: 'state="hover"', text: 'Under the pointer; the label keeps --color-text.', render: () => p({ state: 'hover' }) },
        { name: 'Pressed', code: 'state="pressed"', text: 'While it is pressed; the label turns --color-text-soft.', render: () => p({ state: 'pressed' }) },
        { name: 'Focus', code: 'state="focus"', text: 'Keyboard focus shows the focus ring.', render: () => p({ state: 'focus' }) },
        { name: 'Disabled', code: 'disabled', text: 'Shown but not available right now.', render: () => p({ disabled: true }) },
      ],
    },
    anatomy: {
      render: () => p({ tabIndex: -1, 'aria-hidden': true }),
      parts: [
        { selector: '.ifs-prompt', below: true, at: 'start' },
        { selector: '.ifs-prompt', at: 'text' },
      ],
    },
    dd: [
      { kind: 'do', cap: 'A question for Cooper about this screen', why: 'People see what Cooper can help with here.', render: () => row(p({}, 'Compare to last quarter')) },
      { kind: 'dont', cap: 'A general action', why: 'Saving, exporting and other actions are buttons.', render: () => row(p({}, 'Export')) },
    ],
  };
})();
