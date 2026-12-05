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

  document.querySelectorAll('.lang-switch a[data-lang]').forEach((link) => {
    link.addEventListener('click', () => {
      try {
        window.localStorage.setItem('btwidea-language', link.dataset.lang);
      } catch (error) {
        // Navigation still works when storage is unavailable.
      }
    });
  });

  document.querySelectorAll('[data-copyright]').forEach((node) => {
    const template = node.getAttribute('data-copyright') || '';
    node.textContent = template.replace('{year}', String(new Date().getFullYear()));
  });
})();
