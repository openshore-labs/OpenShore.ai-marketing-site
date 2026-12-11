/* The workspace map's jumps (platform page, founder 2026-12-11): dotted arcs
   from a card to one further along the stream, such as Chat to Reports or
   Project to Workflows, to show work can skip ahead however the business
   needs. The map's own lines are CSS; this draws only the arcs, measured
   from the cards so they land on them at every width. Above and below the
   map on a desktop; down its sides on a phone. They fade in and out in
   turn, dots running from where the work starts to where it lands (CSS). */
(function () {
  var fig = document.querySelector('[data-grow]');
  if (!fig || !document.createElementNS) return;
  var NS = 'http://www.w3.org/2000/svg';
  // from, to, which side on a desktop, which side on a phone, how far the arc reaches out
  var JUMPS = [
    ['g-chat', 'g-a', 'top', 'left', 40],
    ['g-proj', 'g-bg', 'bottom', 'right', 62],
    ['g-chat', 'g-b', 'bottom', 'right', 40],
    ['g-proj', 'g-ag', 'top', 'left', 62]
  ];
  var svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('class', 'ent-grow-jumps');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  var groups = JUMPS.map(function () {
    var g = document.createElementNS(NS, 'g');
    g.appendChild(document.createElementNS(NS, 'path'));
    var dot = document.createElementNS(NS, 'circle');
    dot.setAttribute('r', '3.5');
    g.appendChild(dot);
    svg.appendChild(g);
    return g;
  });
  fig.appendChild(svg);

  function el(cls) { return fig.querySelector('.' + cls); }
  function draw() {
    var box = fig.getBoundingClientRect();
    var w = box.width, h = box.height;
    if (!w || !h) return;
    svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    var down = window.matchMedia('(max-width: 900px)').matches;
    JUMPS.forEach(function (j, i) {
      var a = el(j[0]).getBoundingClientRect(), b = el(j[1]).getBoundingClientRect();
      var side = down ? j[3] : j[2], reach = j[4];
      var x1, y1, x2, y2, c1x, c1y, c2x, c2y;
      if (side === 'top' || side === 'bottom') {
        var top = side === 'top';
        x1 = a.left + a.width / 2 - box.left; y1 = (top ? a.top : a.bottom) - box.top;
        x2 = b.left + b.width * 0.4 - box.left; y2 = (top ? b.top : b.bottom) - box.top;
        c1x = x1; c2x = x2;
        c1y = c2y = top ? Math.min(y1, y2) - reach : Math.max(y1, y2) + reach;
      } else {
        var left = side === 'left';
        x1 = (left ? a.left : a.right) - box.left; y1 = a.top + a.height / 2 - box.top;
        x2 = (left ? b.left : b.right) - box.left; y2 = b.top + b.height / 2 - box.top;
        var cx = left ? Math.max(3, Math.min(x1, x2) - reach * 0.6) : Math.min(w - 3, Math.max(x1, x2) + reach * 0.6);
        c1x = c2x = cx; c1y = y1; c2y = y2;
      }
      var g = groups[i];
      g.firstChild.setAttribute('d', 'M' + x1 + ' ' + y1 + 'C' + c1x + ' ' + c1y + ' ' + c2x + ' ' + c2y + ' ' + x2 + ' ' + y2);
      g.lastChild.setAttribute('cx', x2);
      g.lastChild.setAttribute('cy', y2);
    });
  }
  draw();
  if ('ResizeObserver' in window) new ResizeObserver(draw).observe(fig);
  else window.addEventListener('resize', draw);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);
})();
