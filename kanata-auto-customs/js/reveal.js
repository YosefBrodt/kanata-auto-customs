/**
 * reveal.js
 * Uses IntersectionObserver to fade-in elements with class="reveal"
 * Adds class "revealed" which triggers the CSS transition.
 */
(function () {
  // Set initial hidden state for all reveal elements
  const style = document.createElement('style');
  style.textContent = `
    .reveal {
      opacity: 0;
      transform: translateY(30px);
      transition: opacity 0.6s ease, transform 0.6s ease;
    }
    .reveal.revealed {
      opacity: 1;
      transform: translateY(0);
    }
  `;
  document.head.appendChild(style);

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        const el = entry.target;
        // Stagger siblings: find index among siblings with .reveal
        const parent = el.parentElement;
        const siblings = parent ? Array.from(parent.querySelectorAll('.reveal')) : [];
        const index = siblings.indexOf(el);
        el.style.transitionDelay = (index * 0.1) + 's';
        el.classList.add('revealed');
        observer.unobserve(el);
      }
    });
  }, {
    threshold: 0.15
  });

  // Observe all current .reveal elements
  function initReveal() {
    document.querySelectorAll('.reveal').forEach(function (el) {
      observer.observe(el);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initReveal);
  } else {
    initReveal();
  }
})();
