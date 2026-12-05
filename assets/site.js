(() => {
  const root = document.documentElement;
  root.classList.add('js');

  const header = document.querySelector('[data-header]');
  if (header) {
    let scheduled = false;
    const syncHeader = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
      scheduled = false;
    };
    const requestSync = () => {
      if (scheduled) return;
      scheduled = true;
      window.requestAnimationFrame(syncHeader);
    };
    syncHeader();
    window.addEventListener('scroll', requestSync, { passive: true });
  }

  document.querySelectorAll('[data-copyright]').forEach((node) => {
    const template = node.getAttribute('data-copyright') || '';
    node.textContent = template.replace('{year}', String(new Date().getFullYear()));
  });
})();
