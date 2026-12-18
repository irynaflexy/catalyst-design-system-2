/* Forms pattern page (Dec 17 night, PATTERN-LAYOUT; model: cooper.js): the parts of a form on their own, with no app around them. Early draft from the pattern
   team (the page says so); rules from rulebook 14.4. Generic content (a new project), part names for controls and options.
   Every visual is the real kit (IFS.*); drawn by assets/component-page.js. The dialog form is drawn in place (Modal inline). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  const OPTS = ['Option 1', 'Option 2', 'Option 3', 'Option 4'];
  const col = (...kids) => h('div', { style: { display: 'flex', flexDirection: 'column', gap: 'var(--space-400)', inlineSize: '100%' } }, ...kids);
  const max = (node, w) => h('div', { style: { inlineSize: '100%', maxInlineSize: w || '28rem' } }, node);
  const buttons = (...kids) => h('div', { style: { display: 'flex', gap: 'var(--space-200)' } }, ...kids);

  const FILLED = { name: 'Fleet renewal', category: 'Option 1', amount: 1250000 };
  const EMPTY = { name: '', category: null, amount: null };
  function ExampleForm({ start }) {
    const ref = React.useRef(null);
    const [v, setV] = React.useState(start === 'errors' ? EMPTY : FILLED);
    const [tried, setTried] = React.useState(start === 'errors');
    const [busy, setBusy] = React.useState(start === 'saving');
    const set = k => x => setV(o => Object.assign({}, o, { [k]: x }));
    const err = {
      name: tried && !v.name.trim() ? 'Enter a project name.' : undefined,
      category: tried && !v.category ? 'Choose a category.' : undefined,
      amount: tried && v.amount == null ? 'Enter a budget of $0 or more.' : undefined,
    };
    const save = e => {
      if (e && e.preventDefault) e.preventDefault();
      setTried(true);
      if (!v.name.trim() || !v.category || v.amount == null) { setTimeout(() => I.focusFirstError(ref.current), 0); return; }
      setBusy(true);
      setTimeout(() => { setBusy(false); setTried(false); }, 1600);
    };
    return h('div', { ref, style: { inlineSize: '100%', maxInlineSize: '28rem' } },
      h(I.Form, { busy, onSubmit: save, noValidate: true, 'aria-label': 'New project' },
        col(
          h(I.RequiredNote),
          h(I.TextField, { label: 'Project name', required: true, value: v.name, onChange: set('name'), error: err.name }),
          h(I.Select, { label: 'Category', required: true, options: OPTS, value: v.category, onChange: set('category'), error: err.category }),
          h(I.NumberField, { label: 'Budget', required: true, format: 'money', value: v.amount, onChange: set('amount'), error: err.amount, description: 'The total over the life of the project.' }),
          buttons(
            h(I.Button, { type: 'primary', loading: busy, onClick: save }, 'Primary button'),
            h(I.Button, { type: 'tertiary', disabled: busy, disabledReason: 'Wait for the save to finish.', onClick: () => { setV(FILLED); setTried(false); } }, 'Secondary button')))));
  }

  function DialogForm() {
    const [name, setName] = React.useState('');
    return h('div', { style: { position: 'relative', inlineSize: '100%' } },
      h(I.Modal, { inline: true, open: true, onOpenChange: noop, size: 'm', title: 'Create project',
        secondaryAction: { label: 'Secondary button', onClick: noop }, primaryAction: { label: 'Primary button', onClick: noop } },
        h(I.Form, { 'aria-label': 'Create project', onSubmit: e => e.preventDefault() },
          col(
            h(I.RequiredNote),
            h(I.TextField, { size: 'm', label: 'Project name', required: true, value: name, onChange: setName }),
            h(I.Select, { size: 'm', label: 'Owner', options: ['Alex Kim', 'Sam Lee', 'Jordan Patel'], defaultValue: 'Alex Kim' }),
            h(I.TextArea, { size: 'm', label: 'Description', description: 'What the project delivers, in a sentence or two.' })))));
  }

  const PAGE = {
    overview: 'Any place people enter several values and save them together: a create dialog, an edit page, a settings page. One form, one save.',
    when: [
      'Creating an item with a few values: a form in a dialog.',
      'Editing the details of a record: a form on the page.',
      'Settings saved together with one button.',
    ],
    whenNot: [
      'One setting that takes effect at once: a switch, not a form.',
      'Narrowing a list: the search and filters of [Tables](tables.html).',
      'Values people may read but not change: show them as read-only, not as disabled fields.',
    ],
    variantsIntro: 'A form on a page and in a dialog, then the parts every form shares.',
    sizesIntro: 'Two field sizes, picked by where the form sits.',
    statesIntro: 'Messages under a field, a submit with fields missing, and while the form saves.',
    states: [
      '**Read-only fields:** no fill, a soft outline and full-contrast text; still focusable and copyable (rule 14.23).',
      '**Couldn’t save:** an inline error above the form says nothing was lost, with Try again.',
      '**No permission and unsaved changes:** not written yet.',
    ],
    anatomy: {
      render: () => h('div', { style: { inlineSize: '28rem', maxInlineSize: '100%' } }, h(ExampleForm, { start: 'filled' })),
      wide: true,
      edge: 'form',
      marks: ['.ifs-required-note', '.ifs-field', '.ifs-field__desc', '.ifs-button--primary'],
      parts: [
        { name: 'Required note', text: 'At the top when any field is required: “Fields marked * are required.”' },
        { name: 'Field', text: 'Only what the task needs, one per line, each with a visible label. Required fields show * after the label (rule 14.4).' },
        { name: 'Field message', text: 'One line under the field: a description, or an error that takes its place and says what is needed (rule 14.21).' },
        { name: 'Buttons', text: 'At the end: one primary action (Save, Create), then the alternatives.' },
      ],
    },
    steps: [
      '**Fill in.** Descriptions stay visible under the fields while people type.',
      '**Leave a field.** An error shows only when the person leaves the field or submits, never while typing; it clears as soon as the value is valid.',
      '**Submit.** The primary button checks everything: each problem shows at its field, focus goes to the first one and the count is announced.',
      '**Save.** While the form sends, its fields lock and the primary button shows its loader.',
      '**Done.** A snackbar confirms (“Details saved”). If saving fails, an inline error says nothing was lost, with Try again.',
    ],
    dd: [
      { kind: 'do', cap: 'Let the field draw the * after its label.', why: 'Screen readers hear “required” from the field itself.',
        render: () => max(col(h(I.RequiredNote), h(I.TextField, { label: 'Project name', required: true, defaultValue: 'Office upgrade' })), '20rem') },
      { kind: 'dont', cap: 'Type * or “(required)” into the label.', why: 'Screen readers read it twice, or read “star”.',
        render: () => max(h(I.TextField, { label: 'Project name (required) *', defaultValue: 'Office upgrade' }), '20rem') },
      { kind: 'do', cap: 'Keep the primary button active and say what is missing on submit.', why: 'People learn what to fix and where.',
        render: () => max(col(h(I.NumberField, { label: 'Budget', required: true, format: 'money', value: null, onChange: noop, error: 'Enter a budget of $0 or more.' }), buttons(h(I.Button, { type: 'primary' }, 'Primary button'))), '20rem') },
      { kind: 'dont', cap: 'Grey out the primary button until the form is complete.', why: 'A greyed-out button says something is wrong, not what or where.',
        render: () => max(col(h(I.NumberField, { label: 'Budget', required: true, format: 'money', value: null, onChange: noop }), buttons(h(I.Button, { type: 'primary', disabled: true, disabledReason: false }, 'Primary button'))), '20rem') },
      { kind: 'do', cap: 'Put the format in a description under the field.', why: 'It stays visible while people type.',
        render: () => max(h(I.TextField, { label: 'Project code', description: 'Letters, numbers and dashes.' }), '20rem') },
      { kind: 'dont', cap: 'Put instructions only in the placeholder.', why: 'They disappear as soon as people start typing.',
        render: () => max(h(I.TextField, { label: 'Project code', placeholder: 'Enter letters, numbers and dashes' }), '20rem') },
    ],
    writing: [
      'Labels are short nouns in sentence case, with no colon.',
      'Descriptions: one sentence of about 80 characters at most, with a full stop; never a repeat of the label (rule 8.47).',
      'Errors say what is needed: “Enter a budget of $0 or more.”, never “Invalid input” (rule 8.18).',
      'Checkbox labels say what is true when it is on: “Send reminders”, not “Don’t send reminders” (rule 8.68).',
    ],
    placement: [
      'One field per line, in a column at most `45rem` wide on a page.',
      'Fields sit `--space-400` apart, with the required note first.',
      'Buttons at the end of the form, `--space-200` apart: on a page, start-aligned with the primary first; in a dialog, in the dialog’s footer.',
      'L fields on full-page forms; M fields in dialogs, drawers and panels.',
      '**Narrow screens:** not written yet. At 320 wide / 400% zoom the form reflows with no sideways scroll (rule 3.23).',
    ],
    inContext: [
      { id: 'create', view: 'investments', title: 'A create dialog', cap: 'Create opens a short form in a dialog: M fields, the required note, and the buttons in the footer.', alt: 'The Investments list in Catalyst with the Create investment dialog open: name, portfolio, budget and description fields.',
        run: "const b = [...document.querySelectorAll('button')].find(x => x.textContent.trim() === 'Create'); b && b.click();" },
      { id: 'create-errors', view: 'investments', title: 'Submitted with fields missing', cap: 'Each missing field says what it needs, and focus goes to the first one.', alt: 'The Create investment dialog after pressing Create with empty fields: error messages under name, portfolio and budget.',
        run: "const b = [...document.querySelectorAll('button')].find(x => x.textContent.trim() === 'Create'); b && b.click(); await new Promise(r => setTimeout(r, 800)); const c = [...document.querySelectorAll('.ifs-modal button')].find(x => x.textContent.trim() === 'Create'); c && c.click();" },
      { id: 'edit', view: 'edit', title: 'An edit page', cap: 'L fields in one column on a card, a read-only amount, and Save first at the end.', alt: 'An investment’s Edit details page in Catalyst: a form card with name, owner, portfolio, budget, a read-only approved amount and more.' },
      { id: 'edit-end', view: 'edit', title: 'The end of an edit form', cap: 'Optional fields carry no mark; the buttons close the form, Save first.', alt: 'The bottom of the Edit details form: delivery options, region checkboxes, a description field, then Save and Cancel.',
        run: "document.querySelectorAll('.ifs-app-shell__content, .ifs-app-shell__main').forEach(e => { e.scrollTop = e.scrollHeight; });" },
    ],
    related: {
      patterns: ['tables', 'notifications', 'page-headers'],
      components: ['Form', 'RequiredNote', 'TextField', 'TextArea', 'NumberField', 'Select', 'Combobox', 'DatePicker', 'RadioGroup', 'CheckboxGroup', 'Button', 'Modal'],
      later: ['A warning before leaving with unsaved changes', 'A summary of problems across several pages or steps', 'A read-only details component'],
    },
    a11y: [
      'Every field has a visible label. The * is hidden from screen readers; they hear “required” from the field.',
      'On submit, focus moves to the first problem, which reads its label and error; the count is announced once (“3 fields need attention”, rule 9.19).',
      'An error is the edge, an icon and the message together, never colour alone (rule 9.3).',
      'A disabled control says why in a tooltip (rule 9.10).',
      'Read-only fields stay focusable and copyable.',
    ],
  };

  return {
    name: 'Forms',
    rowsWide: true,
    rows: {
      variants: [
        { name: 'Form', code: '<IFS.Form onSubmit={save}>\n  <IFS.RequiredNote />\n  <IFS.TextField label="Project name" required … />\n</IFS.Form>',
          text: 'The fields the task needs, the required note at the top, and the buttons at the end; one Primary.',
          render: () => h(ExampleForm, { start: 'filled' }) },
        { name: 'Create dialog', code: '<IFS.Modal size="m" title="Create project" primaryAction={…} secondaryAction={…}>\n  <IFS.Form>…</IFS.Form>\n</IFS.Modal>',
          text: 'A short create form in a dialog: M fields, the required note, and the buttons in the dialog footer. Opens on click; drawn in place here.',
          render: () => h(DialogForm) },
        { name: 'Labels and required marks', code: 'label="…" required  ·  <IFS.RequiredNote />',
          text: 'Every field has a visible label; the field draws the * after it, never typed into the label. Optional fields carry no mark.',
          render: () => max(col(
            h(I.RequiredNote),
            h(I.TextField, { label: 'Project name', required: true, defaultValue: 'Office upgrade' }),
            h(I.DatePicker, { label: 'Start date', required: true, defaultValue: new Date(2027, 3, 1) }),
            h(I.Combobox, { label: 'Owner', options: [{ value: 'ak', label: 'Alex Kim' }, { value: 'sl', label: 'Sam Lee' }, { value: 'jp', label: 'Jordan Patel' }], defaultValue: 'sl' }),
            h(I.RadioGroup, { label: 'Priority', required: true, direction: 'horizontal', options: [{ value: '1', label: 'Option 1' }, { value: '2', label: 'Option 2' }, { value: '3', label: 'Option 3' }], defaultValue: '2' }),
            h(I.CheckboxGroup, { label: 'Category', options: [{ value: '1', label: 'Option 1' }, { value: '2', label: 'Option 2' }], defaultValue: ['1'] }))) },
        { name: 'Buttons', code: '<IFS.Button type="primary">  ·  type="tertiary"  ·  disabled disabledReason="…"',
          text: 'One Primary per form, alternatives beside it. Never grey out Primary for a form people can fix; grey out only what they can’t, with a reason.',
          render: () => buttons(
            h(I.Button, { type: 'primary' }, 'Primary button'),
            h(I.Button, { type: 'secondary' }, 'Secondary button'),
            h(I.Button, { type: 'tertiary' }, 'Tertiary button'),
            h(I.Button, { type: 'secondary', disabled: true, disabledReason: 'Only owners can do this.' }, 'Disabled button')) },
      ],
      sizes: [
        { name: 'Field sizes', code: 'size="l"  ·  size="m"',
          text: 'L on full-page forms; M in dialogs, drawers and panels.',
          render: () => max(col(
            h(I.TextField, { size: 'l', label: 'Project name', defaultValue: 'Fleet renewal' }),
            h(I.TextField, { size: 'm', label: 'Project name', defaultValue: 'Fleet renewal' }))) },
      ],
      states: [
        { name: 'Field messages', code: 'description="…"  ·  error="…"  ·  warning="…"',
          text: 'A hint stays visible under the field; an error shows when you leave the field or submit, never while typing; a warning still lets you save.',
          render: () => max(col(
            h(I.TextField, { label: 'Project code', defaultValue: 'PRJ-1027', description: 'Letters, numbers and dashes.' }),
            h(I.NumberField, { label: 'Budget', required: true, format: 'money', value: null, onChange: noop, error: 'Enter a budget of $0 or more.' }),
            h(I.TextField, { label: 'Project name', defaultValue: 'Data platform', warning: 'Another project has this name.' }))) },
        { name: 'Missing fields on submit', code: 'IFS.focusFirstError(container)',
          text: 'Submit checks everything: each missing field says what it needs, focus goes to the first one and the count is announced.',
          render: () => h(ExampleForm, { start: 'errors' }) },
        { name: 'Saving', code: '<IFS.Form busy>  ·  <IFS.Button type="primary" loading>',
          text: 'While the form sends, its fields lock and the primary button shows its loader.',
          render: () => h(ExampleForm, { start: 'saving' }) },
      ],
    },
    page: PAGE,
  };
})();
