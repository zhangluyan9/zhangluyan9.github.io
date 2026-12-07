(() => {
  if (!('IntersectionObserver' in window)) return;
  const links = [...document.querySelectorAll('.section-nav a')];
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(link => {
        const active = link.hash === `#${entry.target.id}`;
        link.classList.toggle('active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-5% 0px -70% 0px' });
  document.querySelectorAll('.content-section > h2[id]').forEach(heading => observer.observe(heading));
})();
