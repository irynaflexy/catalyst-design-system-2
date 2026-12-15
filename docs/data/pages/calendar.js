/* Calendar page spec (Dec 11): one real example in Try it; variants as named rows, as on Button.
   Calendar has no size prop; its day states are drawn by the kit as you use it. Weekday and Weekdays are its parts. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const MONTH = new Date(2027, 2, 1);
  const TODAY = new Date(2027, 2, 10);
  const cal = p => h(I.Calendar, Object.assign({ defaultMonth: MONTH, today: TODAY }, p));
  return {
    name: 'Calendar',
    try: {
      render: () => cal({ defaultValue: new Date(2027, 2, 18), 'aria-label': 'Due date' }),
      code: '<IFS.Calendar defaultValue={new Date(2027, 2, 18)} />',
    },
    rows: {
      variants: [
        { name: 'Single date', code: 'defaultValue={date}', text: 'Pick one day; today has its own mark.', render: () => cal({ defaultValue: new Date(2027, 2, 18) }) },
        { name: 'Range', code: 'range', text: 'Pick a start and an end day.', render: () => cal({ range: true, defaultValue: { start: new Date(2027, 2, 8), end: new Date(2027, 2, 19) } }) },
        { name: 'With events', code: "events={{ '2027-03-24': ['danger', 'warning'] }}", text: 'Dots under a day for what happens on it.', render: () => cal({ events: { '2027-03-15': ['info'], '2027-03-24': ['danger', 'warning'] } }) },
        { name: 'Blocked days', code: 'disabledDates={[…]}', text: 'Days the screen blocks look disabled and cannot be picked.', render: () => cal({ disabledDates: ['2027-03-16', '2027-03-17', '2027-03-18'] }) },
      ],
    },
    parts: {
      Weekday: { code: '<IFS.Weekday>Wed</IFS.Weekday>', text: 'One weekday name at the top of a column.', render: () => h('div', { role: 'grid', 'aria-label': 'Weekday' }, h('div', { role: 'row' }, h(I.Weekday, null, 'Wed'))) },
      Weekdays: { code: '<IFS.Weekdays weekStartsOn={1} />', text: 'The row of seven names; the first day follows the locale.', render: () => h('div', { role: 'grid', 'aria-label': 'Weekdays, Monday start' }, h(I.Weekdays, { weekStartsOn: 1 })) },
    },
  };
})();
