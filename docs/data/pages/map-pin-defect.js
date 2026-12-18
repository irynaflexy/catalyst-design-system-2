/* MapPinDefect page spec (Dec 11): a weather or hazard defect at one point on the map. Real kit only. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  return {
    name: 'MapPinDefect',
    try: {
      render: () => h(I.MapPinDefect, { type: 'storm', label: 'Storm damage, confirmed', onClick: () => {} }),
      code: '<IFS.MapPinDefect type="storm" label="Storm damage, confirmed" onClick={…} />',
    },
    rows: {
      variants: [
        { name: 'Cyclone', code: 'type="cyclone"', text: 'Cyclone damage. The default.', render: () => h(I.MapPinDefect, { label: 'Cyclone damage' }) },
        { name: 'Flood', code: 'type="flood"', text: 'Flooding at this point.', render: () => h(I.MapPinDefect, { type: 'flood', label: 'Flooding' }) },
        { name: 'Heat', code: 'type="heat"', text: 'Heat stress at this point.', render: () => h(I.MapPinDefect, { type: 'heat', label: 'Heat stress' }) },
        { name: 'Storm', code: 'type="storm"', text: 'Storm damage.', render: () => h(I.MapPinDefect, { type: 'storm', label: 'Storm damage' }) },
        { name: 'Confirmed', code: 'state="confirmed"', text: 'Checked on site, in red. The default.', render: () => h(I.MapPinDefect, { type: 'storm', label: 'Storm damage, confirmed' }) },
        { name: 'Unconfirmed', code: 'state="unconfirmed"', text: 'Reported but not yet checked, in amber.', render: () => h(I.MapPinDefect, { type: 'storm', state: 'unconfirmed', label: 'Storm damage, unconfirmed' }) },
        { name: 'Monitoring', code: 'state="monitoring"', text: 'Being watched, in green.', render: () => h(I.MapPinDefect, { type: 'storm', state: 'monitoring', label: 'Storm damage, monitoring' }) },
      ],
    },
  };
})();
