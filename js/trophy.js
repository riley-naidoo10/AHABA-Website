/* The award and the main link stay available without dialog support. */
(() => {
  const viewer = document.querySelector('#trophy-viewer');
  const open = document.querySelector('.trophy-open');
  if (!open || typeof viewer?.showModal !== 'function') return;

  const views = [...viewer.querySelectorAll('[data-view]')];
  const choose = button => {
    viewer.dataset.detail = button.dataset.view;
    views.forEach(view => view.setAttribute('aria-pressed', String(view === button)));
  };

  function showTrophy() {
    choose(views[0]);
    viewer.showModal();
  }

  open.addEventListener('click', showTrophy);
  document.querySelector('.award-sculpture').addEventListener('click', showTrophy);
  viewer.querySelector('.trophy-close').addEventListener('click', () => viewer.close());
  viewer.addEventListener('close', () => open.focus({ preventScroll: true }));
  views.forEach(button => button.addEventListener('click', () => choose(button)));
  viewer.addEventListener('keydown', event => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const current = views.findIndex(view => view.getAttribute('aria-pressed') === 'true');
    const step = event.key === 'ArrowRight' ? 1 : -1;
    const next = views[(current + step + views.length) % views.length];
    choose(next);
    next.focus();
  });
  open.hidden = false;
})();
