/* ToastNotification page spec (Dec 17 night): notifications from someone else or the system (title, description, actions).
   The result of the person's own action is a Snackbar (its own page). Every visual is the real kit (IFS.*).
   Decided behaviour (rule 14.12): warning and error toasts stay until closed. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { display: 'flex', justifyContent: 'center', inlineSize: '100%' } }, node);
  const AV = { name: 'Alex Kim', initials: 'AK' };
  const t = (props, body) => wrap(h(I.ToastNotification, Object.assign({ onClose: () => {} }, props), body));
  return {
    name: 'ToastNotification',
    playground: {
      controls: [
        { prop: 'status', label: 'Style', kind: 'segmented', default: 'default', options: [{ value: 'default', label: 'Default' }, { value: 'warning', label: 'Warning' }, { value: 'error', label: 'Error' }] },
        { prop: 'avatar', label: 'Someone else', kind: 'switch', default: false },
        { prop: 'body', label: 'Description', kind: 'switch', default: false },
        { prop: 'actions', label: 'Actions', kind: 'switch', default: true },
      ],
      render: (p, act) => wrap(h(I.ToastNotification, {
        status: p.status === 'default' ? undefined : p.status,
        avatar: p.avatar ? AV : undefined,
        title: p.avatar ? 'Alex Kim approved Project 1' : 'Notification title',
        primaryAction: p.actions ? { label: 'Action 1', onClick: () => act('Pressed “Action 1”') } : undefined,
        secondaryAction: p.actions ? { label: 'Action 2', onClick: () => act('Pressed “Action 2”') } : undefined,
        onClose: () => act('Pressed “Dismiss”'),
      }, p.body ? 'One line of description, only when it helps.' : undefined)),
      code: p => {
        const a = [];
        if (p.status !== 'default') a.push(`status="${p.status}"`);
        if (p.avatar) a.push('avatar={{ name: "Alex Kim" }}');
        a.push(`title="${p.avatar ? 'Alex Kim approved Project 1' : 'Notification title'}"`);
        if (p.actions) a.push('primaryAction={{ label: "Action 1", onClick: … }} secondaryAction={{ label: "Action 2", onClick: … }}');
        a.push('onClose={…}');
        return p.body ? `<IFS.ToastNotification ${a.join(' ')}>One line of description, only when it helps.</IFS.ToastNotification>` : `<IFS.ToastNotification ${a.join(' ')} />`;
      },
    },
    rows: {
      variants: [
        { name: 'Default', code: 'title', text: 'A message from the system, such as a job that finished.', render: () => t({ title: 'Notification title' }) },
        { name: 'From someone else', code: 'avatar={{ name: "Alex Kim" }}', text: 'Something another person did. When it closes by itself it stays in the notification tray.', render: () => t({ avatar: AV, title: 'Alex Kim approved Project 1' }) },
        { name: 'With description', code: 'children', text: 'One line under the title, only when it helps, such as why an upload was refused.', render: () => t({ status: 'error', title: 'Upload refused' }, 'The file is over 50 MB.') },
        { name: 'With actions', code: 'primaryAction secondaryAction', text: 'Up to two Secondary S buttons under the text, never Primary.', render: () => t({ title: 'Notification title', primaryAction: { label: 'Action 1' }, secondaryAction: { label: 'Action 2' } }) },
        { name: 'Warning', code: 'status="warning"', text: 'Something didn’t go as planned. Stays until closed.', render: () => t({ status: 'warning', title: 'Notification title' }) },
        { name: 'Error', code: 'status="error"', text: 'Something failed that doesn’t block this page. Stays until closed.', render: () => t({ status: 'error', title: 'Upload failed', primaryAction: { label: 'Try again' } }) },
        { name: 'Progress', code: 'progress={{ value: 40 }} onCancel', text: 'A long job that runs while the person works on: what is running, how far, and Cancel.', render: () => t({ title: 'Importing 1,240 projects…', progress: { value: 42, valueText: '520 of 1,240' }, onCancel: () => {} }) },
      ],
    },
    anatomy: {
      render: () => h(I.ToastNotification, { status: 'error', title: 'Upload refused', primaryAction: { label: 'Try again' }, onClose: () => {} }, 'The file is over 50 MB.'),
      parts: [
        { selector: '.ifs-snackbar', at: 'start', below: true },
        { selector: '.ifs-snackbar__status' },
        { selector: '.ifs-snackbar__title', at: 'start' },
        { selector: '.ifs-snackbar__desc', below: true },
        { selector: '.ifs-snackbar__actions .ifs-button', below: true },
        { selector: '.ifs-snackbar__close' },
      ],
    },
    dd: [
      { kind: 'do', cap: 'Name who did what to what', why: 'The title alone tells the news (rule 8.56).', render: () => t({ avatar: AV, title: 'Alex Kim approved Project 1' }) },
      { kind: 'dont', cap: 'A vague title', why: 'Never “You have a new notification” or a label as a prefix (rule 8.54).', render: () => t({ title: 'You have a new notification' }) },
      { kind: 'do', cap: 'Secondary buttons only', why: 'The page keeps its one Primary (rule 14.2).', render: () => t({ status: 'error', title: 'Upload failed', primaryAction: { label: 'Try again' } }) },
      { kind: 'dont', cap: 'Confirm the person’s own action', why: 'What the person just did is a Snackbar, at the bottom centre.', render: () => t({ title: 'Project removed', secondaryAction: { label: 'Undo', iconLeft: 'arrow-back-up' } }) },
    ],
  };
})();
