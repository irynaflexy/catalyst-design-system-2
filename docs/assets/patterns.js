/* Pattern pages: "Open full screen" opens that live example in the kit's Modal (owner Dec 16; was the browser's full screen, which only
   Esc leaves, so people closed the window instead). The Modal brings the ✕, Esc, an outside click to close, the focus trap and the one
   overlay (rule 9.18). The live example moves into the Modal while it is open and goes back to its place on close, so nothing redraws. */
(() => {
  const h = React.createElement;
  let open = null;
  function show(b) {
    const stage = document.querySelector('#' + b.dataset.full + ' .d-stage');
    if (!stage || open || !window.IFS || !IFS.Modal) return;
    const mark = document.createComment('full'); stage.replaceWith(mark);
    const host = document.createElement('div'); document.body.append(host);
    const root = ReactDOM.createRoot(host);
    const html = document.documentElement, was = html.style.overflow; html.style.overflow = "hidden"; // the page behind stays still while the modal is open
    const title = (b.closest('.d-example, section') || document).querySelector('h3, h2')?.textContent.trim() || 'Example';
    const close = () => { html.style.overflow = was; root.unmount(); host.remove(); mark.replaceWith(stage); open = null; b.focus(); };
    const Full = () => {
      const [isOpen, setOpen] = React.useState(true);
      const slot = React.useCallback(el => { if (el && stage.parentNode !== el) el.append(stage); }, []);
      return h(IFS.Modal, { open: isOpen, onOpenChange: v => { if (!v) { setOpen(false); setTimeout(close, 250); } }, title, size: 'l', className: 'd-full-modal' },
        h('div', { ref: slot, className: 'd-full-modal__stage' }));
    };
    open = root; root.render(h(Full));
  }
  document.addEventListener('click', e => { const b = e.target.closest('[data-full]'); if (b) show(b); });
})();
