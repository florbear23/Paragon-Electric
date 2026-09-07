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

  /* Quote form: validation only — no submission endpoint wired up yet.
     TODO(dev): once the client confirms preferred lead handling (form
     service vs. mailto vs. something else), replace the block marked
     below with the real submit — the validation and success-state UI
     can stay as-is. */
  var form = document.getElementById('quote-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var valid = true;
      var fields = form.querySelectorAll('[required]');
      fields.forEach(function (field) {
        var row = field.closest('.form-row');
        var isEmpty = !field.value || !field.value.trim();
        var isBadEmail = field.type === 'email' && field.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value);
        var hasError = isEmpty || isBadEmail;
        if (row) row.classList.toggle('has-error', hasError);
        if (hasError) valid = false;
      });

      if (!valid) return;

      // ---- TODO(dev): connect real submission here (see note above) ----
      // Example shape once an endpoint is confirmed:
      //   fetch(ENDPOINT_URL, { method: 'POST', body: new FormData(form) })
      //     .then(...) ...
      // For now we just reveal the success state so the UX can be reviewed.
      var panel = form.closest('.form-panel');
      var success = panel ? panel.querySelector('.form-success') : null;
      if (panel && success) {
        panel.classList.add('is-submitted');
        success.classList.add('is-visible');
      }
    });

    // Clear a field's error state as soon as the visitor fixes it.
    form.addEventListener('input', function (e) {
      var row = e.target.closest('.form-row');
      if (row) row.classList.remove('has-error');
    });
  }
})();
