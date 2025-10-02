// GlowTechLights basic interactions

(function () {
  const $ = (sel, root = document) => root.querySelector(sel);

  function initYear() {
    const y = new Date().getFullYear();
    const el = document.getElementById('year');
    if (el) el.textContent = String(y);
  }

  function initBackToTop() {
    const back = document.querySelector('.back-to-top');
    if (!back) return;
    back.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function initMobileNav() {
    const btn = document.getElementById('navToggle');
    const menu = document.getElementById('navMenu');
    if (!btn || !menu) return;
    btn.addEventListener('click', () => {
      menu.classList.toggle('open');
    });
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));
  }

  window.addEventListener('DOMContentLoaded', () => {
    initYear();
    initBackToTop();
    initMobileNav();
  });
})();



