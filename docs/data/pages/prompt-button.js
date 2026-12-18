/* Prompt button page spec (Dec 11): one example in Try it, named sizes and states as rows. The button family table on
   this page comes from the generator (left alone). Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const p = (props, label = 'Compare to last quarter') => h(I.PromptButton, props, label);
  return {
    name: 'Prompt button',
    try: { render: () => p({ size: 'm' }), code: '<IFS.PromptButton onClick={…}>Compare to last quarter</IFS.PromptButton>' },
    rows: {
      sizes: [
        { name: 'L', code: 'size="l"', text: 'Suggested questions in the empty Cooper chat panel.', render: () => p({ size: 'l' }, 'What changed in the Q3 forecast?') },
        { name: 'M', code: 'size="m"', text: 'Next to the Cooper button and in the context bar. The default.', render: () => p({ size: 'm' }) },
      ],
      states: [
        { name: 'Rest', text: 'Ready to send its question to Cooper.', render: () => p({}) },
        { name: 'Hover', code: 'state="hover"', text: 'Under the pointer.', render: () => p({ state: 'hover' }) },
        { name: 'Pressed', code: 'state="pressed"', text: 'While it is pressed.', render: () => p({ state: 'pressed' }) },
        { name: 'Focus', code: 'state="focus"', text: 'Keyboard focus shows the focus ring.', render: () => p({ state: 'focus' }) },
        { name: 'Disabled', code: 'disabled', text: 'Shown but not available right now.', render: () => p({ disabled: true }) },
      ],
    },
  };
})();
