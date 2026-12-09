// Site look & feel: theme toggle, sticky nav, scroll progress, reveal-on-scroll, back-to-top.
(function () {
  var root = document.documentElement;

  // ---- Theme (light / dark), remembered per visitor, defaults to OS setting ----
  function storedTheme() { try { return localStorage.getItem('theme'); } catch (e) { return null; } }
  function applyTheme(t) {
    root.setAttribute('data-theme', t);
    var btn = document.querySelector('.theme-toggle');
    if (btn) { btn.textContent = t === 'dark' ? '☀️' : '🌙'; btn.setAttribute('aria-label', t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'); }
  }
  var initial = storedTheme() || (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

  function ready(fn) { document.readyState !== 'loading' ? fn() : document.addEventListener('DOMContentLoaded', fn); }

  ready(function () {
    // toggle button in the navbar
    var wrap = document.querySelector('.masthead__inner-wrap');
    if (wrap && !document.querySelector('.theme-toggle')) {
      var btn = document.createElement('button');
      btn.className = 'theme-toggle'; btn.type = 'button';
      btn.addEventListener('click', function () {
        var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        try { localStorage.setItem('theme', next); } catch (e) {}
      });
      wrap.appendChild(btn);
    }
    applyTheme(initial);

    // highlight current page in the nav
    var here = location.pathname.replace(/\/+$/, '') || '/';
    document.querySelectorAll('.greedy-nav .visible-links a').forEach(function (a) {
      var p = (new URL(a.href, location.href)).pathname.replace(/\/+$/, '') || '/';
      if (p === here && p !== '/') a.classList.add('is-active');
    });

    // progress bar + back-to-top
    var bar = document.createElement('div'); bar.id = 'scroll-progress'; document.body.appendChild(bar);
    var top = document.createElement('button'); top.id = 'back-to-top'; top.type = 'button';
    top.setAttribute('aria-label', 'Back to top'); top.textContent = '↑';
    top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
    document.body.appendChild(top);
    var mast = document.querySelector('.masthead');
    var ticking = false;
    function onScroll() {
      var y = window.scrollY, h = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = 'scaleX(' + (h > 0 ? y / h : 0) + ')';
      if (mast) mast.classList.toggle('is-scrolled', y > 8);
      top.classList.toggle('is-shown', y > 500);
      ticking = false;
    }
    window.addEventListener('scroll', function () { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
    onScroll();

    // reveal-on-scroll for content blocks, with a small stagger inside lists
    var items = document.querySelectorAll('.page__content > p, .page__content > h2, .page__content > div, .page__content li, .archive__item');
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    items.forEach(function (el) {
      el.classList.add('reveal');
      if (el.tagName === 'LI') {
        var i = Array.prototype.indexOf.call(el.parentNode.children, el);
        el.style.transitionDelay = Math.min(i, 6) * 70 + 'ms';
      }
      io.observe(el);
    });
  });

  // set theme as early as possible to avoid a flash
  root.setAttribute('data-theme', initial);
})();
