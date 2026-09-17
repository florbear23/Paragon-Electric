/* Paragon Electric — shared behavior. No build step; loaded as-is on every page. */
(function () {
  'use strict';

  /* Mobile nav toggle -------------------------------------------------- */
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.classList.toggle('is-active', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('is-open');
        toggle.classList.remove('is-active');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* Scroll-reveal: fades/lifts common content blocks into view. Applied
     generically by selector so no page markup needs a data attribute.
     No-op (everything just visible) if IntersectionObserver is missing
     or the visitor prefers reduced motion. */
  var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    var revealSelectors = [
      '.service-row', '.trust-item', '.panel', '.feature-item', '.framed',
      '.area-group', '.form-panel', '.info-item', '.section-head'
    ];
    var revealEls = document.querySelectorAll(revealSelectors.join(','));
    revealEls.forEach(function (el, i) {
      el.classList.add('reveal');
      el.style.transitionDelay = (i % 4) * 60 + 'ms';
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* The quote form is an embedded GoHighLevel form (see contact.html);
     it handles its own validation and submission. */
})();
