// Site look & feel: sticky nav, scroll progress, reveal-on-scroll, back-to-top.
(function () {
  function ready(fn) { document.readyState !== 'loading' ? fn() : document.addEventListener('DOMContentLoaded', fn); }

  ready(function () {
    // highlight current page in the nav
    var here = location.pathname.replace(/\/+$/, '') || '/';
    document.querySelectorAll('.greedy-nav .visible-links a').forEach(function (a) {
      var p = (new URL(a.href, location.href)).pathname.replace(/\/+$/, '') || '/';
      if (p === here && p !== '/') a.classList.add('is-active');
    });

    // phones: keep the current page in view in the swipeable menu, and fade the edges that hide more links
    var row = document.querySelector('.greedy-nav .visible-links');
    if (row) {
      var cur = row.querySelector('a.is-active');
      if (cur && row.scrollWidth > row.clientWidth) row.scrollLeft = cur.parentNode.offsetLeft - (row.clientWidth - cur.parentNode.offsetWidth) / 2;
      var edges = function () {
        row.classList.toggle('is-scrolled', row.scrollLeft > 4);
        row.classList.toggle('at-end', row.scrollLeft + row.clientWidth >= row.scrollWidth - 4);
      };
      row.addEventListener('scroll', edges, { passive: true });
      window.addEventListener('resize', edges);
      edges();
    }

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

    // blog: filter posts by kind (papers / events)
    var filters = document.querySelectorAll('.blog-filters button');
    filters.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var f = btn.getAttribute('data-filter');
        filters.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        document.querySelectorAll('.post-list').forEach(function (list) {
          var shown = 0;
          list.querySelectorAll('.post-card').forEach(function (card) {
            var hide = f !== 'all' && card.getAttribute('data-kind') !== f;
            card.classList.toggle('is-hidden', hide);
            if (!hide) shown++;
          });
          list.classList.toggle('is-hidden', shown === 0);
          var h = list.previousElementSibling;
          if (h && h.classList.contains('blog-year')) h.classList.toggle('is-hidden', shown === 0);
        });
      });
    });

    // reveal-on-scroll for content blocks, with a small stagger inside lists
    var items = document.querySelectorAll('.page__content > p, .page__content > h2, .page__content > div, .page__content li, .archive > p, .archive > h2, .archive > h3, .archive > .card-panel, .archive > .chip-list, .archive > .research-topic, .archive .card-list > ul > li, .archive .post-card, .archive__item');
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -40px 0px', threshold: 0 });
    items.forEach(function (el) {
      el.classList.add('reveal');
      if (el.tagName === 'LI') {
        var i = Array.prototype.indexOf.call(el.parentNode.children, el);
        el.style.transitionDelay = Math.min(i, 6) * 70 + 'ms';
      }
      io.observe(el);
    });
  });

})();
