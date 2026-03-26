/**
 * nav.js
 * - Adds 'scrolled' class to #nav after 100px scroll
 * - Hamburger button toggles 'nav-open' class on #nav
 */
(function () {
  const nav = document.getElementById('nav');
  const hamburger = document.querySelector('.nav-hamburger');

  // Scroll handler
  window.addEventListener('scroll', function () {
    if (window.scrollY > 100) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }, { passive: true });

  // Hamburger toggle
  if (hamburger) {
    hamburger.addEventListener('click', function () {
      nav.classList.toggle('nav-open');
    });
  }

  // Close mobile menu on link click
  const mobileLinks = document.querySelectorAll('.nav-mobile-menu a');
  mobileLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      nav.classList.remove('nav-open');
    });
  });
})();
