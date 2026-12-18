/* Indicator page spec (Dec 11; page checklist Dec 17 night): Try it with every type, named rows, pinned anatomy, pairs.
   Indicator = status; category is Badge. One size, S (owner Dec 17): size="xs" draws S. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const ind = (type, label) => h(I.Indicator, { type }, label);
  const TYPES = [['info', 'Info', 'In review'], ['success', 'Success', 'Approved'], ['warning', 'Warning', 'At risk'], ['danger', 'Danger', 'Rejected'], ['neutral', 'Neutral', 'Draft'], ['accent', 'Accent', 'Planning'], ['cooper', 'Cooper', 'Suggested'], ['archive', 'Archive', 'Archived']];
  const WORD = Object.fromEntries(TYPES.map(([t, , w]) => [t, w]));
  return {
    name: 'Indicator',
    playground: {
      controls: [
        { prop: 'type', label: 'Type', kind: 'segmented', default: 'info', options: TYPES.map(([value, label]) => ({ value, label })) },
        { prop: 'dotOnly', label: 'Dot only', kind: 'switch', default: false },
        { prop: 'button', label: 'Button', kind: 'switch', default: false },
      ],
      render: (p, act) => p.dotOnly ? h(I.Indicator, { type: p.type, label: WORD[p.type] })
        : h(I.Indicator, { type: p.type, buttonRight: p.button ? 'system-close' : undefined, buttonLabel: 'Remove', onButtonClick: () => act('Pressed “Remove”') }, WORD[p.type]),
      code: p => p.dotOnly ? `<IFS.Indicator type="${p.type}" label="${WORD[p.type]}" />`
        : `<IFS.Indicator type="${p.type}"${p.button ? ' buttonRight="system-close" buttonLabel="Remove" onButtonClick={…}' : ''}>${WORD[p.type]}</IFS.Indicator>`,
    },
    rows: {
      variants: [
        { name: 'Info', code: 'type="info"', text: 'In progress or for information.', render: () => ind('info', 'In review') },
        { name: 'Success', code: 'type="success"', text: 'Done or approved.', render: () => ind('success', 'Approved') },
        { name: 'Warning', code: 'type="warning"', text: 'Needs attention soon. The default.', render: () => ind('warning', 'At risk') },
        { name: 'Danger', code: 'type="danger"', text: 'Failed, blocked or rejected.', render: () => ind('danger', 'Rejected') },
        { name: 'Neutral', code: 'type="neutral"', text: 'No judgement, such as Draft.', render: () => ind('neutral', 'Draft') },
        { name: 'Accent', code: 'type="accent"', text: 'A highlighted stage, such as Planning.', render: () => ind('accent', 'Planning') },
        { name: 'Cooper', code: 'type="cooper"', text: 'Set or suggested by Cooper.', render: () => ind('cooper', 'Suggested') },
        { name: 'Archive', code: 'type="archive"', text: 'Archived or closed: a neutral dot and softer text.', render: () => ind('archive', 'Archived') },
        { name: 'Dot only', code: 'label="Approved"', text: 'No text; the label is read by screen readers.', render: () => h(I.Indicator, { type: 'success', label: 'Approved' }) },
        { name: 'With button', code: 'buttonRight="system-close"', text: 'A small button after the label, such as Remove.', render: () => h(I.Indicator, { type: 'info', buttonRight: 'system-close', buttonLabel: 'Remove', onButtonClick: () => {} }, 'In review') },
      ],
      states: [
        { name: 'Loading', code: 'type="loading"', text: 'The status is still loading.', render: () => h(I.Indicator, { type: 'loading' }, 'Loading') },
      ],
    },
    anatomy: {
      render: () => h(I.Indicator, { type: 'info', buttonRight: 'system-close', buttonLabel: 'Remove', onButtonClick: () => {} }, 'In review'),
      parts: [
        { selector: '.ifs-indicator > .ifs-status-indicator' },
        { selector: '.ifs-indicator > span:not(.ifs-status-indicator)', below: true },
        { selector: '.ifs-indicator > .ifs-icon-button' },
      ],
    },
    dd: [
      { kind: 'do', cap: 'A dot and a few words', why: 'The words carry the meaning; the colour backs them up (rule 9.3).', render: () => ind('success', 'Approved') },
      { kind: 'dont', cap: 'A dot alone for a status that matters', why: 'Colour alone never carries meaning. A dot alone is only for legends and markers.', render: () => h(I.Indicator, { type: 'success', label: 'Approved' }) },
      { kind: 'do', cap: 'An adjective or past participle', why: 'One to three words: “Approved”, “Needs revision” (rule 2.10).', render: () => ind('warning', 'Needs revision') },
      { kind: 'dont', cap: 'A sentence', why: 'A status is a state, not a message.', render: () => ind('success', 'This project was approved by the board') },
    ],
  };
})();
