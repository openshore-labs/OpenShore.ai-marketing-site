// The tab row under the header (founder, 2026-11-19). The six tabs fit
// across a phone (2026-11-20; six since 2026-12-09); only on a screen too narrow for them does the
// row scroll sideways, and then this keeps the current page's tab in view
// when the page opens and fades the edge that has more tabs. Without it the
// row still scrolls; nothing is hidden.
(function () {
  'use strict';
  var row = document.querySelector('.ent-tabs-row');
  if (!row) return;
  var cur = row.querySelector('[aria-current="page"]');
  if (cur) {
    var right = cur.offsetLeft + cur.offsetWidth + 32 - row.clientWidth;
    if (right > 0) row.scrollLeft = right;
  }
  function edges() {
    var max = row.scrollWidth - row.clientWidth;
    row.classList.toggle('is-left', row.scrollLeft > 2);
    row.classList.toggle('is-right', row.scrollLeft < max - 2);
  }
  row.addEventListener('scroll', edges, { passive: true });
  window.addEventListener('resize', edges);
  edges();
})();

// The header on a phone (founder, 2026-12-21): it stays on screen with Book a
// demo and a menu. The menu is a details element, so it opens and closes
// without this script; here it also closes on Escape, on a tap on one of its
// links and when the screen grows to a desktop, and the page behind it holds
// still while it is open. The header draws its rule once the page has
// scrolled under it.
(function () {
  'use strict';
  var root = document.documentElement;
  var top = document.querySelector('.ent-top');
  var menu = document.querySelector('[data-menu]');
  if (top) {
    var stuck = function () { var y = window.scrollY > 4; top.classList.toggle('is-stuck', y); top.classList.toggle('is-top', !y); };
    window.addEventListener('scroll', stuck, { passive: true });
    stuck();
  }
  if (!menu) return;
  var summary = menu.querySelector('summary');
  function sync() {
    root.classList.toggle('ent-menu-open', menu.open);
    if (summary) summary.setAttribute('aria-label', menu.open ? 'Close menu' : 'Menu');
  }
  function close(focus) {
    if (!menu.open) return;
    menu.open = false;
    sync();
    if (focus && summary) summary.focus();
  }
  menu.addEventListener('toggle', sync);
  menu.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a') : null;
    if (a && menu.contains(a)) close(false);
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(true); });
  if (window.matchMedia) {
    var wide = window.matchMedia('(min-width: 760px)');
    var onWide = function () { if (wide.matches) close(false); };
    if (wide.addEventListener) wide.addEventListener('change', onWide);
    else if (wide.addListener) wide.addListener(onWide);
  }
  // Coming back to the page from the back button, the menu is shut.
  window.addEventListener('pageshow', function () { close(false); });
})();
