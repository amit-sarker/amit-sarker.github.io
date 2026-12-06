// Footer park: the banner's pixel grass with agents taking the evening off. One naps under a tree; the
// others sit at a picnic, on a bench, or by a campfire, and now and then one gets up and strolls to a free
// spot in another group. Static if the visitor prefers reduced motion.
(function () {
  var cv = document.getElementById('foot-field');
  if (!cv || !cv.getContext) return;
  var g = cv.getContext('2d'), foot = cv.parentNode;
  var C = { ink: '#1a1c2c', green: '#38b764', grassD: '#2a9a55', grassL: '#5ccb72', lime: '#a7f070', pink: '#f77fbe',
    sand: '#ffcd75', cyan: '#73eff7', white: '#f4f4f4', red: '#b13e53', orange: '#ef7d57', gold: '#ffd23f',
    bark: '#7a4b2a', barkD: '#5a361d', dusk: '#333c57' };
  var P = [{ s: '#ef7d57', d: '#b8583a', k: '#f2c9a0', h: '#2b1d0e' }, { s: '#41a6f6', d: '#2f6fc0', k: '#c68642', h: '#1a1c2c' },
    { s: '#a46fd8', d: '#74479f', k: '#e0a878', h: '#b5651d' }, { s: '#38b7a0', d: '#257179', k: '#8d5524', h: '#2b1d0e' },
    { s: '#ffcd75', d: '#d9a24a', k: '#f6d7b0', h: '#5a3825' }, { s: '#f77fbe', d: '#c4568f', k: '#b5784a', h: '#e8c170' },
    { s: '#73eff7', d: '#3fb6c0', k: '#f2c9a0', h: '#7a2f2f' }];
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var S = 4, W, H, B, seed, specks, tufts, props, seats, agents, napper, tick = 0, nextMove = 400, visible = true;
  function R() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
  function px(x, y, w, h, c) { g.fillStyle = c; g.fillRect(x, y, w, h); }

  function head(x, y, p, f, blink) {
    px(x + 2, y, 3, 1, p.h); px(x + 1, y + 1, 5, 1, p.h); px(x + 1, y + 2, 5, 2, p.k); px(x + 2, y + 4, 3, 1, p.k);
    if (f > 0) { px(x + 1, y + 2, 1, 2, p.h); if (!blink) px(x + 4, y + 3, 1, 1, C.ink); } else { px(x + 5, y + 2, 1, 2, p.h); if (!blink) px(x + 2, y + 3, 1, 1, C.ink); }
  }
  function sit(x, yb, p, f) {
    var y = yb - 9;
    g.fillStyle = 'rgba(26,28,44,.22)'; g.fillRect(x - 1, yb, 9, 1);
    head(x, y, p, f, !still && (tick + x * 7) % 220 < 6);
    px(x + 1, y + 5, 5, 3, p.s); px(x + 1, y + 7, 5, 1, p.d); px(f > 0 ? x + 5 : x, y + 6, 2, 1, p.s);
    var lx = f > 0 ? x + 2 : x - 1;
    px(lx, yb - 1, 6, 1, C.dusk); px(f > 0 ? lx + 6 : lx - 1, yb - 1, 1, 1, C.ink);
  }
  function walk(x, yb, p, f) {
    var y = yb - 11, st = (tick >> 3) & 1;
    g.fillStyle = 'rgba(26,28,44,.25)'; g.fillRect(x + 1, yb - 1, 5, 2);
    head(x, y, p, f, false);
    px(x + 1, y + 5, 5, 3, p.s); px(x + 1, y + 7, 5, 1, p.d); px(x, y + 5 + st, 1, 2, p.s); px(x + 6, y + 6 - st, 1, 2, p.s);
    px(x + 1, y + 8, 5, 1, C.dusk);
    if (st) { px(x + 1, y + 9, 2, 1, C.dusk); px(x + 4, y + 9, 2, 1, C.dusk); px(x + 1, y + 10, 1, 1, C.ink); px(x + 5, y + 10, 1, 1, C.ink); }
    else { px(x + 2, y + 9, 1, 1, C.dusk); px(x + 4, y + 9, 1, 1, C.dusk); px(x + 2, y + 10, 1, 1, C.ink); px(x + 4, y + 10, 1, 1, C.ink); }
  }
  function nap(x, yb, p) {
    g.fillStyle = 'rgba(26,28,44,.2)'; g.fillRect(x, yb, 14, 1);
    px(x, yb - 4, 2, 3, p.h); px(x + 2, yb - 4, 3, 3, p.k); px(x + 3, yb - 3, 1, 1, C.ink);
    px(x + 5, yb - 4, 5, 3, p.s); px(x + 5, yb - 2, 5, 1, p.d); px(x + 10, yb - 3, 4, 2, C.dusk); px(x + 14, yb - 3, 1, 2, C.ink);
    if (!still) { var t = (tick >> 2) % 48; for (var k = 0; k < 2; k++) { var tt = (t + k * 24) % 48; zz(x + 3 + (tt >> 3), yb - 8 - (tt >> 2), tt < 40); } }
    else zz(x + 4, yb - 10, true);
  }
  function zz(x, y, on) { if (!on) return; px(x, y, 4, 1, C.white); px(x + 2, y + 1, 1, 1, C.white); px(x + 1, y + 2, 1, 1, C.white); px(x, y + 3, 4, 1, C.white); }
  function tree(x, yb) {
    g.fillStyle = 'rgba(26,28,44,.18)'; g.fillRect(x - 6, yb - 1, 13, 2);
    px(x - 1, yb - 7, 3, 7, C.bark); px(x + 1, yb - 7, 1, 7, C.barkD);
    var rows = [5, 9, 13, 15, 17, 17, 17, 17, 15, 13, 9];
    for (var r = 0; r < rows.length; r++) px(x - (rows[r] >> 1), yb - 7 - rows.length + r, rows[r], 1, r < 2 ? C.lime : r < 6 ? '#2fa85a' : C.grassD);
    px(x - 5, yb - 15, 3, 1, C.grassL); px(x + 4, yb - 11, 1, 1, C.red); px(x - 4, yb - 10, 1, 1, C.red); px(x + 1, yb - 14, 1, 1, C.red);
  }
  function picnic(x, yb) {
    for (var i = 0; i < 16; i++) for (var j = 0; j < 4; j++) px(x + i, yb - 3 + j, 1, 1, ((i >> 1) + j) % 2 ? C.red : C.white);
    px(x + 6, yb - 6, 4, 3, C.bark); px(x + 6, yb - 6, 4, 1, C.barkD); px(x + 7, yb - 8, 2, 1, C.barkD); px(x + 7, yb - 7, 1, 1, C.barkD); px(x + 8, yb - 7, 1, 1, C.barkD);
  }
  function benchBack(x, yb) { px(x, yb - 10, 18, 1, C.bark); px(x, yb - 9, 18, 1, C.barkD); px(x + 1, yb - 8, 1, 4, C.barkD); px(x + 16, yb - 8, 1, 4, C.barkD); }
  function benchSeat(x, yb) { px(x, yb - 4, 18, 1, C.bark); px(x, yb - 3, 18, 1, C.barkD); px(x + 1, yb - 2, 1, 2, C.barkD); px(x + 16, yb - 2, 1, 2, C.barkD); }
  function fire(x, yb) {
    px(x - 3, yb - 1, 7, 1, C.barkD); px(x - 2, yb - 2, 5, 1, C.bark);
    var f = still ? 0 : (tick >> 3) % 3;
    var fl = [[[0, -3, 1, 1], [-1, -4, 3, 1], [0, -6, 1, 2]], [[-1, -3, 3, 1], [0, -5, 1, 2], [1, -6, 1, 1]], [[-1, -3, 3, 1], [-1, -5, 1, 1], [0, -6, 1, 2]]][f];
    px(x - 2, yb - 3, 5, 1, C.orange);
    fl.forEach(function (q) { px(x + q[0], yb + q[1], q[2], q[3], q[1] < -4 ? C.gold : C.orange); });
    if (!still && f === 1) px(x + 2, yb - 9, 1, 1, C.sand);
  }

  // groups: props to draw, plus seats {x, yb (where feet rest), f (facing)}
  var GROUPS = {
    tree: function (x) { props.push([0, function () { tree(x, B - 2); }]); napper = { x: x + 7 }; seats.push({ x: x - 13, yb: B, f: 1 }); },
    picnic: function (x) { props.push([0, function () { picnic(x, B); }]); seats.push({ x: x - 3, yb: B - 1, f: 1 }, { x: x + 12, yb: B - 1, f: -1 }, { x: x + 20, yb: B, f: -1 }); },
    bench: function (x) { props.push([0, function () { benchBack(x, B); }], [2, function () { benchSeat(x, B); }]); seats.push({ x: x + 1, yb: B - 4, f: 1 }, { x: x + 10, yb: B - 4, f: -1 }); },
    fire: function (x) { props.push([0, function () { fire(x, B); }]); seats.push({ x: x - 11, yb: B, f: 1 }, { x: x + 5, yb: B, f: -1 }, { x: x + 13, yb: B, f: -1 }); }
  };
  function build() {
    S = window.innerWidth < 700 ? 3 : 4;
    W = Math.ceil(foot.clientWidth / S); H = Math.ceil(foot.clientHeight / S); B = H - 4;
    cv.width = W; cv.height = H; seed = 11; specks = []; tufts = []; props = []; seats = []; agents = []; napper = null;
    for (var i = 0; i < W * H / 22; i++) { var r = R(); specks.push([(R() * W) | 0, (R() * H) | 0, r < .7 ? C.grassL : r < .8 ? C.pink : r < .9 ? C.sand : C.cyan]); }
    for (var k = 0; k < W / 14; k++) tufts.push([(R() * W) | 0, 2 + ((R() * (H - 4)) | 0)]);
    // groups sit to the left and right of the copyright box in the middle
    var order = W < 200 ? ['picnic', 'fire'] : ['tree', 'picnic', 'bench', 'fire'];
    var at = W < 200 ? [.08, .9] : [.08, .24, .7, .88];
    order.forEach(function (nm, i) { GROUPS[nm](Math.round(W * at[i])); });
    // fill some seats, leave a few free so agents have somewhere to go
    var start = W < 200 ? [0, 1, 3, 4] : [1, 2, 3, 4, 5, 6];
    start.forEach(function (si, n) { seats[si].who = agents.length; agents.push({ p: P[(n + 1) % P.length], seat: si, x: seats[si].x, walking: false }); });
  }
  function draw() {
    px(0, 0, W, H, C.green);
    tufts.forEach(function (t) { px(t[0], t[1], 1, 2, C.grassD); px(t[0] + 2, t[1] + 1, 1, 1, C.grassD); });
    specks.forEach(function (s) { px(s[0], s[1], 1, 1, s[2]); });
    props.forEach(function (q) { if (q[0] === 0) q[1](); });
    if (napper) nap(napper.x, B, P[0]);
    agents.forEach(function (a) { if (!a.walking) { var s = seats[a.seat]; sit(s.x, s.yb, a.p, s.f); } });
    props.forEach(function (q) { if (q[0] === 2) q[1](); });
    agents.forEach(function (a) { if (a.walking) walk(Math.round(a.x), B + 1, a.p, a.dir); });
  }
  function step() {
    tick++;
    var mover = agents.filter(function (a) { return a.walking; })[0];
    if (mover) {
      var t = seats[mover.to].x;
      mover.x += mover.dir * .3;
      if ((mover.dir > 0 && mover.x >= t) || (mover.dir < 0 && mover.x <= t)) { mover.walking = false; mover.seat = mover.to; seats[mover.to].who = agents.indexOf(mover); nextMove = tick + 500 + ((Math.random() * 600) | 0); }
    } else if (tick >= nextMove) {
      var a = agents[(Math.random() * agents.length) | 0];
      var free = seats.map(function (s, i) { return s.who == null ? i : -1; }).filter(function (i) { return i >= 0 && Math.abs(seats[i].x - seats[a.seat].x) > 25; });
      if (free.length) {
        var to = free[(Math.random() * free.length) | 0];
        seats[a.seat].who = null; a.x = seats[a.seat].x; a.to = to; a.dir = seats[to].x > a.x ? 1 : -1; a.walking = true;
        seats[to].who = -1;  // reserved
      } else nextMove = tick + 300;
    }
  }
  function loop() { if (visible) { step(); if (tick % 2 === 0) draw(); } requestAnimationFrame(loop); }
  build(); draw();
  var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { build(); draw(); }, 150); });
  if (still) return;
  if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }).observe(cv);
  requestAnimationFrame(loop);
})();
