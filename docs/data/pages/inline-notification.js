/* InlineNotification page spec (Dec 17 night, page checklist): Try it with every type, named rows, pinned anatomy, pairs.
   Every visual is the real kit (IFS.*). Neutral content: generic project placeholders. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '30rem' } }, node);
  const n = (props, body) => wrap(h(I.InlineNotification, Object.assign({ closable: false }, props), body));
  const TEXT = {
    info: ['This project is read-only', 'You can view and comment. Only editors can make changes.'],
    warning: ['Budget figures changed', 'Recalculate the totals before you send the project for approval.'],
    error: ['Couldn’t load the budget', 'Check your connection and try again.'],
  };
  return {
    name: 'InlineNotification',
    playground: {
      controls: [
        { prop: 'type', label: 'Type', kind: 'segmented', default: 'warning', options: [{ value: 'info', label: 'Info' }, { value: 'warning', label: 'Warning' }, { value: 'error', label: 'Error' }] },
        { prop: 'action', label: 'Action', kind: 'switch', default: true },
        { prop: 'closable', label: 'Closable', kind: 'switch', default: false },
      ],
      render: (p, act) => wrap(h(I.InlineNotification, {
        type: p.type, title: TEXT[p.type][0],
        action: p.action ? 'Action' : undefined, onAction: () => act('Pressed “Action”'),
        closable: p.closable, onClose: p.closable ? () => act('Pressed “Close”') : undefined,
      }, TEXT[p.type][1])),
      code: p => `<IFS.InlineNotification type="${p.type}" title="${TEXT[p.type][0]}"${p.action ? ' action="Action" onAction={…}' : ''}${p.closable ? ' closable onClose={…}' : ''}>${TEXT[p.type][1]}</IFS.InlineNotification>`,
    },
    rows: {
      variants: [
        { name: 'Info', code: 'type="info"', text: 'A condition of this page that changes what people can do here.', render: () => n({ type: 'info', title: TEXT.info[0] }, TEXT.info[1]) },
        { name: 'Warning', code: 'type="warning"', text: 'Something on this page needs attention before going on. Stays while the condition holds.', render: () => n({ type: 'warning', title: TEXT.warning[0] }, TEXT.warning[1]) },
        { name: 'Error', code: 'type="error"', text: 'Something on this page failed. Says what and how to fix it; stays until fixed.', render: () => n({ type: 'error', title: TEXT.error[0] }, TEXT.error[1]) },
        { name: 'With action', code: 'action="Try again"', text: 'One Secondary S button for the next step, never Primary.', render: () => n({ type: 'error', title: TEXT.error[0], action: 'Try again' }, 'The chart shows last week’s numbers.') },
        { name: 'With two actions', code: 'action secondaryAction', text: 'A Secondary and a Tertiary button, such as Accept and Decline.', render: () => n({ type: 'info', title: 'Alex Kim invited you to edit Project 1', action: 'Accept', secondaryAction: { label: 'Decline', onClick: () => {} } }) },
        { name: 'Closable', code: 'closable onClose={…}', text: 'A close button, only when the message can be dismissed. None by default.', render: () => n({ type: 'warning', title: 'Unsaved changes', closable: true, onClose: () => {} }, 'Save the draft before you leave this page.') },
      ],
    },
    anatomy: {
      render: () => h(I.InlineNotification, { type: 'warning', title: TEXT.warning[0], action: 'Recalculate', closable: true, onClose: () => {} }, TEXT.warning[1]),
      parts: [
        { selector: '.ifs-alert', at: 'start', below: true },
        { selector: '.ifs-alert__status' },
        { selector: '.ifs-alert__title', at: 'start' },
        { selector: '.ifs-alert__body', below: true },
        { selector: '.ifs-alert__main > .ifs-button', below: true },
        { selector: '.ifs-alert > button, .ifs-alert__close' },
      ],
    },
    dd: [
      { kind: 'do', cap: 'Say the problem, then the fix', why: 'The title names the problem; the body says what it means and how to fix it (rule 8.52).', render: () => n({ type: 'warning', title: TEXT.warning[0] }, TEXT.warning[1]) },
      { kind: 'dont', cap: 'A label as the title', why: 'The icon already shows the tone; “Warning” says nothing (rule 8.54).', render: () => n({ type: 'warning', title: 'Warning' }, 'Something changed. Please check.') },
      { kind: 'do', cap: 'One Secondary action that fixes it', why: 'The page keeps its one Primary (rule 14.2).', render: () => n({ type: 'error', title: TEXT.error[0], action: 'Try again' }, TEXT.error[1]) },
      { kind: 'dont', cap: 'Confirm something that went well', why: 'There is no success inline notification; the result of the person’s own action is a Snackbar.', render: () => n({ type: 'info', title: 'Project saved', action: 'View project' }, 'Your changes were saved.') },
    ],
  };
})();
