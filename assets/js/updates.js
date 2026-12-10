(() => {
  'use strict';
  const dialog = document.getElementById('update-dialog');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const templates = [...document.querySelectorAll('template[data-update-template]')];
  const content = document.getElementById('update-dialog-content');
  const previous = dialog.querySelector('[data-update-prev]');
  const next = dialog.querySelector('[data-update-next]');
  const status = document.getElementById('update-dialog-position');
  const scroll = dialog.querySelector('.update-dialog-scroll');
  const german = document.documentElement.lang === 'de';
  let index = 0;
  let opener = null;
  let previousOverflow = '';
  function render() {
    content.replaceChildren(templates[index].content.cloneNode(true));
    const title = content.querySelector('h2');
    title.id = 'update-dialog-title';
    title.tabIndex = -1;
    document.getElementById('update-permalink').href = `/${german ? 'de' : 'en'}/updates/#${templates[index].dataset.updateTemplate}`;
    previous.disabled = index === 0;
    next.disabled = index === templates.length - 1;
    status.textContent = `${index + 1} ${german ? 'von' : 'of'} ${templates.length}`;
    scroll.scrollTop = 0;
    title.focus({ preventScroll: true });
  }
  document.querySelectorAll('[data-open-update]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      const target = templates.findIndex(t => t.dataset.updateTemplate === link.dataset.openUpdate);
      if (target < 0) return;
      event.preventDefault();
      opener = link;
      index = target;
      previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      dialog.showModal();
      render();
    });
  });
  previous.addEventListener('click', () => { if (index > 0) { index--; render(); } });
  next.addEventListener('click', () => { if (index < templates.length - 1) { index++; render(); } });
  dialog.querySelector('[data-close-update]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
  content.addEventListener('click', event => {
    if (event.target.closest('a')) dialog.close();
  });
  dialog.addEventListener('close', () => {
    document.body.style.overflow = previousOverflow;
    opener?.focus({ preventScroll: true });
  });
})();
