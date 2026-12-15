/* Pattern pages (Dec 15): "Open full screen" shows that live example full screen (Esc returns, the browser's own way out). */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-full]');
  if (!b) return;
  const stage = document.querySelector('#' + b.dataset.full + ' .d-stage');
  if (stage && stage.requestFullscreen) stage.requestFullscreen().catch(() => {});
});
