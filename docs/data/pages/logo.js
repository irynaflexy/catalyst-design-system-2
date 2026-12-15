/* Logo page spec (Dec 11): one real example in Try it; variants as named rows, as on Button.
   Logo has a height prop, not a size prop, and only shows content, so there are no sizes or states lists. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  return {
    name: 'Logo',
    try: {
      render: () => h(I.Logo, null),
      code: '<IFS.Logo />',
    },
    rows: {
      variants: [
        { name: 'Default', code: 'height={30}', text: 'In the nav bar; the width keeps its ratio.', render: () => h(I.Logo, null) },
        { name: 'Compact', code: 'height={24}', text: 'Where the bar is shorter, such as a compact header.', render: () => h(I.Logo, { height: 24 }) },
        { name: 'Soft colour', code: 'color="var(--color-icon-soft)"', text: 'A quieter mark, such as a footer; use an icon colour token.', render: () => h(I.Logo, { color: 'var(--color-icon-soft)' }) },
      ],
    },
  };
})();
