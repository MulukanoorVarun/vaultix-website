/* Legal pages: highlight the current section in the table of contents and
   show the back-to-top button. */
(() => {
  'use strict';
  const links = [...document.querySelectorAll('.toc a')];
  const sections = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if (sections.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
      });
    }, { rootMargin: '-20% 0px -70% 0px' });
    sections.forEach((s) => io.observe(s));
  }

  const back = document.querySelector('.back-top');
  if (back) {
    const toggle = () => back.classList.toggle('show', window.scrollY > 800);
    toggle();
    window.addEventListener('scroll', toggle, { passive: true });
  }
})();
