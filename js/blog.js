/* Blog helpers: TOC scroll-spy, mobile TOC collapse, copy buttons for code */
(function () {
  document.addEventListener('DOMContentLoaded', function () {
    // Collapse TOC on small screens
    var toc = document.querySelector('.toc');
    if (toc && window.matchMedia('(max-width: 960px)').matches) toc.removeAttribute('open');

    // Scroll-spy
    var links = Array.prototype.slice.call(document.querySelectorAll('.toc a'));
    var map = {};
    links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var targets = Object.keys(map).map(function (id) { return document.getElementById(id); }).filter(Boolean);
    if ('IntersectionObserver' in window && targets.length) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          links.forEach(function (a) { a.classList.remove('active'); a.removeAttribute('aria-current'); });
          var a = map[e.target.id];
          if (a) { a.classList.add('active'); a.setAttribute('aria-current', 'true'); }
        });
      }, { rootMargin: '-20% 0px -70% 0px' });
      targets.forEach(function (t) { io.observe(t); });
    }

    // Close mobile TOC after choosing a section
    links.forEach(function (a) {
      a.addEventListener('click', function () {
        if (toc && window.matchMedia('(max-width: 960px)').matches) toc.removeAttribute('open');
      });
    });

    // Copy buttons on code blocks
    document.querySelectorAll('.post-article pre').forEach(function (pre) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'copy-btn';
      btn.textContent = 'Copy';
      btn.setAttribute('aria-label', 'Copy code to clipboard');
      btn.addEventListener('click', function () {
        var text = pre.querySelector('code').innerText;
        var done = function () { btn.textContent = 'Copied'; setTimeout(function () { btn.textContent = 'Copy'; }, 1800); };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, function () {});
        } else {
          var ta = document.createElement('textarea');
          ta.value = text; document.body.appendChild(ta); ta.select();
          try { document.execCommand('copy'); done(); } catch (e) {}
          document.body.removeChild(ta);
        }
      });
      pre.appendChild(btn);
    });
  });
})();
