/* UBS app shell behaviour: mobile sidebar toggle + active menu item.
   Plain JS with no dependencies, so it works whatever else a page loads. */
(function () {
    'use strict';

    function ready(fn) {
        if (document.readyState !== 'loading') { fn(); } else { document.addEventListener('DOMContentLoaded', fn); }
    }

    ready(function () {
        var body = document.body;

        // Mobile: open/close the sidebar
        document.addEventListener('click', function (e) {
            if (e.target.closest('[data-ubs-toggle="sidebar"]')) {
                body.classList.toggle('ubs-nav-open');
            } else if (e.target.closest('.ubs-backdrop') ||
                       (body.classList.contains('ubs-nav-open') && e.target.closest('.ubs-sidebar .side-link'))) {
                body.classList.remove('ubs-nav-open');
            }
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') { body.classList.remove('ubs-nav-open'); }
        });

        // Highlight the menu item for the current page (longest matching path wins)
        var here = window.location.pathname.replace(/\/+$/, '') || '/';
        var best = null, bestLen = -1;
        document.querySelectorAll('.ubs-sidebar a.side-link[href]').forEach(function (a) {
            var path;
            try { path = new URL(a.getAttribute('href'), window.location.href).pathname.replace(/\/+$/, '') || '/'; }
            catch (err) { return; }
            if (path === '/' ) { return; }
            if ((here === path || here.indexOf(path + '/') === 0) && path.length > bestLen) {
                best = a; bestLen = path.length;
            }
        });
        if (best) { best.classList.add('active'); best.setAttribute('aria-current', 'page'); }
    });
})();
