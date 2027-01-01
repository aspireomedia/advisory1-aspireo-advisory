// Scroll-triggered section reveal
(function () {
  const revealEls = document.querySelectorAll('.reveal, .reveal-item');
  if (!revealEls.length) return;

  if (!('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

  revealEls.forEach((el) => observer.observe(el));

  const groups = document.querySelectorAll('.pillar-grid, .case-grid, .service-grid, .stat-grid, .process-rail, .testimonial-grid, .insight-grid');
  groups.forEach((group) => {
    const items = group.querySelectorAll('.reveal-item');
    items.forEach((item, i) => {
      item.style.transitionDelay = (i * 90) + 'ms';
    });
  });
})();
