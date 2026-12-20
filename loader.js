/*!
 * Cwtch: hosted page loader.
 * Paste into a GHL Custom HTML/JS element:
 *   <div data-cwtch-page="advertisers"></div>
 *   <script src="https://joexchange.github.io/CwtchAgency/loader.js" defer></script>
 * The page name matches a file in /pages (advertisers, van-owners).
 *
 * Each page is a complete HTML document. The loader puts its styles and body
 * inside a shadow root, so the page's CSS can't clash with the GHL page and
 * GHL's CSS can't restyle it.
 */
(function () {
  var me = document.currentScript || document.querySelector('script[src*="loader.js"]');
  var base = me ? me.src.replace(/loader\.js(\?.*)?$/, '') : '';
  var bust = '?v=' + Math.floor(Date.now() / 60000); // refresh at most once a minute

  // Fonts must be declared on the main document to work inside a shadow root.
  if (!document.getElementById('cwtch-fonts')) {
    var f = document.createElement('link');
    f.id = 'cwtch-fonts'; f.rel = 'stylesheet';
    f.href = 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,700&family=Inter:wght@400;500;600;700&display=swap';
    document.head.appendChild(f);
  }

  function absolutise(doc, pageUrl) {
    Array.prototype.forEach.call(doc.querySelectorAll('[src],[href]'), function (n) {
      ['src', 'href'].forEach(function (a) {
        var v = n.getAttribute(a);
        if (v && !/^(#|[a-z]+:)/i.test(v)) n.setAttribute(a, new URL(v, pageUrl).href);
      });
    });
  }

  function load(el) {
    var page = (el.getAttribute('data-cwtch-page') || '').replace(/[^a-z0-9-]/gi, '');
    if (!page || el.getAttribute('data-cwtch-loaded')) return;
    el.setAttribute('data-cwtch-loaded', '1');
    var pageUrl = base + 'pages/' + page + '.html';

    fetch(pageUrl + bust, { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then(function (html) {
        var doc = new DOMParser().parseFromString(html, 'text/html');
        absolutise(doc, pageUrl);
        Array.prototype.forEach.call(doc.querySelectorAll('script'), function (s) { s.remove(); });

        var css = Array.prototype.map.call(doc.querySelectorAll('style'), function (s) { return s.textContent; }).join('\n');
        css = css.replace(/:root\s*\{/g, ':host{')
                 .replace(/(^|[}\s,])body\s*\{/g, '$1.cw-body{');

        var root = el.shadowRoot || el.attachShadow({ mode: 'open' });
        root.innerHTML = '<style>:host{display:block}' + css + '</style><div class="cw-body">' + doc.body.innerHTML + '</div>';

        // In-page links (#register, #how) live inside the shadow root, so scroll to them by hand.
        root.addEventListener('click', function (e) {
          var a = e.target.closest && e.target.closest('a[href^="#"]');
          if (!a) return;
          var t = root.getElementById(a.getAttribute('href').slice(1));
          if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
        });
        if (location.hash) {
          var t = root.getElementById(location.hash.slice(1));
          if (t) t.scrollIntoView();
        }
      })
      .catch(function () {
        el.innerHTML = '<p style="font-family:sans-serif;padding:24px">This page didn\'t load. Please refresh, or email ' +
          '<a href="mailto:jo@cwtch.agency">jo@cwtch.agency</a>.</p>';
      });
  }

  function run() { Array.prototype.forEach.call(document.querySelectorAll('[data-cwtch-page]'), load); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
