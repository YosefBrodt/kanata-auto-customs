/**
 * marquee.js
 * Duplicates .marquee-track inner content for a seamless infinite loop.
 */
(function () {
  function initMarquee() {
    const track = document.querySelector('.marquee-track');
    if (!track) return;

    // Clone all children and append them so the animation loops seamlessly
    const originalChildren = Array.from(track.children);
    originalChildren.forEach(function (child) {
      const clone = child.cloneNode(true);
      track.appendChild(clone);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMarquee);
  } else {
    initMarquee();
  }
})();
