// Paper cut-out drawing kit. Everything is a pure function of its arguments: no clocks, no Math.random.
const W = 1080, H = 1920;
const C = {
  paper: '#f8f1e2', paper2: '#f2e8d3', ink: '#3a2c22', ink2: '#6f5d4e', ink3: '#a3917d', rule: '#dccdb0',
  tomato: '#b4472f', tomatoHi: '#cf5a3c', olive: '#6d7b3c', mustard: '#cf9a2b', mustardHi: '#e9b949', teal: '#3f7473', plum: '#7a4a63', desk: '#2e231c',
  sea: '#c3d9d5', land: '#f0e3c4', mint: '#a8d0c5', sky: '#bfe0dc', cheese: '#f3d27c', crust: '#d3924a', sauce: '#c5482c', pine: '#f7cd3b', pineDk: '#dda322', ham: '#e79a8c',
  skin: '#e9b48a', hair: '#46302a', white: '#fffaf0',
};
const TAU = Math.PI * 2;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, u) => a + (b - a) * u;
const hash = (...xs) => { let h = 2166136261; for (const x of xs) { h ^= Math.floor(x * 1000) | 0; h = Math.imul(h, 16777619); h ^= h >>> 13; } h = Math.imul(h ^ (h >>> 16), 2246822507); return ((h ^ (h >>> 13)) >>> 0) / 4294967296; };
const ease = {
  lin: (u) => u, in: (u) => u * u, in3: (u) => u * u * u, out: (u) => 1 - (1 - u) * (1 - u), out3: (u) => 1 - Math.pow(1 - u, 3),
  io: (u) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2),
  back: (u) => 1 + 2.7 * Math.pow(u - 1, 3) + 1.7 * Math.pow(u - 1, 2),
  bounce: (u) => { const n = 7.5625, d = 2.75; if (u < 1 / d) return n * u * u; if (u < 2 / d) return n * (u -= 1.5 / d) * u + 0.75; if (u < 2.5 / d) return n * (u -= 2.25 / d) * u + 0.9375; return n * (u -= 2.625 / d) * u + 0.984375; },
};
const tw = (t, a, b, from = 0, to = 1, e = ease.io) => lerp(from, to, e(clamp((t - a) / (b - a))));
const pop = (t, a, d = 0.32) => (t < a ? 0 : ease.back(clamp((t - a) / d)));
const kick = (t, a, f = 5, k = 7) => (t < a ? 0 : Math.sin((t - a) * TAU * f) * Math.exp(-(t - a) * k));
// keyframes: [[time, value], ...] each move takes `d` seconds and snaps like a cut-out puppet
const hold = (t, keys, d = 0.12) => { let v = keys[0][1]; for (let i = 1; i < keys.length; i++) { const [a, to] = keys[i]; if (t < a) break; const u = ease.out3(clamp((t - a) / d)); v = Array.isArray(to) ? to.map((q, j) => lerp(v[j], q, u)) : lerp(v, to, u); } return v; };

let grainPat = null, postCanvas = null;
function initTextures(c) {
  let s = 7; const r = () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
  const g = new OffscreenCanvas(512, 512), x = g.getContext('2d'), im = x.createImageData(512, 512);
  for (let i = 0; i < 512 * 512; i++) { const v = r(), dark = v < 0.5; const q = dark ? 60 : 255; im.data.set([q, dark ? 40 : 250, dark ? 20 : 235, Math.pow(r(), 3) * (dark ? 46 : 60)], i * 4); }
  x.putImageData(im, 0, 0);
  for (let i = 0; i < 240; i++) { const a = r() * TAU, px = r() * 512, py = r() * 512, l = 6 + r() * 22; x.strokeStyle = r() < 0.5 ? 'rgba(70,45,25,.10)' : 'rgba(255,250,235,.16)'; x.lineWidth = 1 + r(); x.beginPath(); x.moveTo(px, py); x.quadraticCurveTo(px + Math.cos(a) * l * 0.5 + 4, py + Math.sin(a) * l * 0.5, px + Math.cos(a) * l, py + Math.sin(a) * l); x.stroke(); }
  grainPat = c.createPattern(g, 'repeat');
  postCanvas = new OffscreenCanvas(W, H); const p = postCanvas.getContext('2d');
  const v = p.createRadialGradient(W / 2, H * 0.42, 500, W / 2, H * 0.45, 1250); v.addColorStop(0, 'rgba(60,35,15,0)'); v.addColorStop(1, 'rgba(60,35,15,.30)'); p.fillStyle = v; p.fillRect(0, 0, W, H);
}
function toPath(pts, seed, amp, closed = true) {
  const p = new Path2D(), n = pts.length;
  for (let i = 0; i < n; i++) {
    const a = i * 0.8 + seed * 7.3, dx = amp * (Math.sin(a) + 0.6 * Math.sin(a * 2.3 + 1)) * 0.7, dy = amp * (Math.cos(a * 1.1) + 0.6 * Math.sin(a * 1.9 + 2)) * 0.7;
    i ? p.lineTo(pts[i][0] + dx, pts[i][1] + dy) : p.moveTo(pts[i][0] + dx, pts[i][1] + dy);
  }
  if (closed) p.closePath(); return p;
}
// One piece of cut paper: flat colour, its own grain, a pale cut edge and a soft shadow on what lies below.
function paint(c, path, fill, { sh = 9, edge = 0.3, grain = true, rule = 'nonzero' } = {}) {
  c.save();
  if (sh) { c.shadowColor = 'rgba(40,22,8,.42)'; c.shadowBlur = sh * 1.5; c.shadowOffsetX = sh * 0.45; c.shadowOffsetY = sh * 0.8; }
  c.fillStyle = fill; c.fill(path, rule); c.restore();
  if (grain) { c.fillStyle = grainPat; c.fill(path, rule); }
  if (edge) { c.strokeStyle = `rgba(255,250,232,${edge})`; c.lineWidth = 2.5; c.stroke(path); }
}
const piece = (c, pts, fill, o = {}) => paint(c, toPath(pts, o.seed ?? 1, o.amp ?? 1.7), fill, o);
const ellPts = (x, y, rx, ry, a0 = 0, a1 = TAU) => { const n = Math.max(14, Math.round((rx + ry) / 9)), o = []; for (let i = 0; i < n; i++) { const a = a0 + ((a1 - a0) * i) / (a1 - a0 >= TAU - 0.01 ? n : n - 1); o.push([x + Math.cos(a) * rx, y + Math.sin(a) * ry]); } return o; };
const polyPts = (cs, step = 26, closed = true) => { const o = []; for (let i = 0; i < cs.length - (closed ? 0 : 1); i++) { const a = cs[i], b = cs[(i + 1) % cs.length], n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / step)); for (let k = 0; k < n; k++) o.push([lerp(a[0], b[0], k / n), lerp(a[1], b[1], k / n)]); } return o; };
const rrPts = (x, y, w, h, r) => { r = Math.min(r, w / 2, h / 2); const o = [], q = (cx, cy, a) => { for (let i = 0; i <= 6; i++) o.push([cx + Math.cos(a + (i / 6) * Math.PI / 2) * r, cy + Math.sin(a + (i / 6) * Math.PI / 2) * r]); }; q(x + r, y + r, Math.PI); q(x + w - r, y + r, -Math.PI / 2); q(x + w - r, y + h - r, 0); q(x + r, y + h - r, Math.PI / 2); return polyPts(o); };
const ell = (c, x, y, rx, ry, f, o) => piece(c, ellPts(x, y, rx, ry), f, o);
const rr = (c, x, y, w, h, r, f, o) => piece(c, rrPts(x, y, w, h, r), f, o);
const poly = (c, cs, f, o) => piece(c, polyPts(cs), f, o);
// smooth closed blob through points
const blob = (c, cs, f, o) => { const n = cs.length, out = []; for (let i = 0; i < n; i++) { const [p0, p1, p2, p3] = [cs[(i + n - 1) % n], cs[i], cs[(i + 1) % n], cs[(i + 2) % n]]; for (let k = 0; k < 10; k++) { const t = k / 10, q = (a, b, d, e) => 0.5 * (2 * b + (d - a) * t + (2 * a - 5 * b + 4 * d - e) * t * t + (3 * b - a - 3 * d + e) * t * t * t); out.push([q(p0[0], p1[0], p2[0], p3[0]), q(p0[1], p1[1], p2[1], p3[1])]); } } piece(c, out, f, o); };
function strip(c, path, color, lw, { sh = 8 } = {}) { c.save(); c.lineCap = c.lineJoin = 'round'; c.lineWidth = lw; if (sh) { c.shadowColor = 'rgba(40,22,8,.42)'; c.shadowBlur = sh * 1.5; c.shadowOffsetX = sh * 0.45; c.shadowOffsetY = sh * 0.8; } c.strokeStyle = color; c.stroke(path); c.shadowColor = 'transparent'; c.strokeStyle = grainPat; c.stroke(path); c.restore(); }
const curve = (a, m, b) => { const p = new Path2D(); p.moveTo(...a); p.quadraticCurveTo(...m, ...b); return p; };
const seg = (...pts) => { const p = new Path2D(); pts.forEach((q, i) => (i ? p.lineTo(...q) : p.moveTo(...q))); return p; };
const at = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy ?? sx); fn(); c.restore(); };
function text(c, s, x, y, size, { font = 'Fell', color = C.ink, align = 'center', bold = 0, base = 'alphabetic', style = '', space = 0 } = {}) {
  c.save(); c.font = `${style} ${size}px "${font}"`; c.textAlign = align; c.textBaseline = base; c.letterSpacing = `${space}px`; c.fillStyle = c.strokeStyle = color; c.lineJoin = 'round';
  if (bold) { c.lineWidth = bold; c.strokeText(s, x, y); } c.fillText(s, x, y); c.restore();
}

/* ---------- food ---------- */
function ring(c, x, y, r, rot = 0, sq = 1, o = {}) {
  at(c, x, y, 0, 1, sq, () => { c.rotate(rot);
    const pts = [], n = 60; for (let i = 0; i < n; i++) { const a = (i / n) * TAU, k = 1 - 0.07 * Math.pow(Math.abs(Math.sin(a * 5)), 6); pts.push([Math.cos(a) * r * k, Math.sin(a) * r * k]); }
    const p = toPath(pts, 2, r * 0.012); const h = toPath(ellPts(0, 0, r * 0.3, r * 0.3), 5, r * 0.015); const d = new Path2D(p); d.addPath(h);
    if (o.under) { c.save(); c.translate(0, r * 0.13); paint(c, d, C.pineDk, { rule: 'evenodd', sh: o.sh ?? 9, edge: 0 }); c.restore(); }
    paint(c, d, C.pine, { rule: 'evenodd', sh: o.under ? 0 : o.sh ?? 9, edge: 0.6 });
    c.strokeStyle = 'rgba(214,150,20,.55)'; c.lineWidth = Math.max(2, r * 0.028); c.lineCap = 'round';
    for (let i = 0; i < 20; i++) { const a = (i / 20) * TAU + 0.15; c.beginPath(); c.moveTo(Math.cos(a) * r * 0.42, Math.sin(a) * r * 0.42); c.lineTo(Math.cos(a) * r * (0.66 + 0.14 * hash(i, 3)), Math.sin(a) * r * (0.66 + 0.14 * hash(i, 3))); c.stroke(); }
    c.strokeStyle = 'rgba(255,246,190,.8)'; c.lineWidth = r * 0.05; c.beginPath(); c.arc(0, 0, r * 0.88, 3.5, 4.5); c.stroke();
  });
}
function pizza(c, x, y, r, sq = 1, { rings = [], rot = 0, sh = 16, wob = 0, thick = 0 } = {}) {
  at(c, x, y, 0, 1, sq, () => {
    if (thick) ell(c, 0, thick / sq, r, r, '#a86a30', { sh, seed: 3, amp: 4 });
    c.rotate(rot);
    ell(c, 0, 0, r, r, C.crust, { sh: thick ? 0 : sh, seed: 3, amp: 5 });
    for (let i = 0; i < 11; i++) { const a = i * 0.571 + 0.2; ell(c, Math.cos(a) * r * 0.94, Math.sin(a) * r * 0.94, r * 0.055, r * 0.035, 'rgba(120,66,24,.35)', { sh: 0, edge: 0, grain: false, seed: i }); }
    ell(c, 0, 0, r * 0.87, r * 0.87, C.sauce, { sh: 3, seed: 5, amp: 6 });
    const ch = []; for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU; const q = r * (0.76 + 0.07 * Math.sin(i * 2.4) + 0.05 * Math.sin(i * 5.1)) * (1 + wob * Math.cos(a * 3)); ch.push([Math.cos(a) * q, Math.sin(a) * q]); }
    blob(c, ch, C.cheese, { sh: 5, seed: 6 });
    for (let i = 0; i < 9; i++) { const a = i * 2.4 + 0.5, d = r * 0.68 * Math.sqrt((i + 0.6) / 9); ell(c, Math.cos(a) * d, Math.sin(a) * d, r * (0.06 + 0.05 * hash(i, 9)), r * (0.05 + 0.03 * hash(i, 8)), '#fbe7ab', { sh: 0, edge: 0, seed: i }); }
    for (let i = 0; i < 8; i++) { const a = i * 2.4 + 1.7, d = r * 0.66 * Math.sqrt((i + 0.8) / 8); at(c, Math.cos(a) * d, Math.sin(a) * d, a * 3, 1, 1, () => rr(c, -r * 0.09, -r * 0.065, r * 0.18, r * 0.13, r * 0.035, C.ham, { sh: 4, seed: i })); }
    for (const [rx, ry, k = 1, rr0 = 0] of rings) ring(c, rx * r, ry * r, r * 0.27 * k, rr0, 1, { sh: 7, under: true });
  });
}
function pineapple(c, x, y, s) {
  at(c, x, y, 0, s, s, () => {
    for (const [a, l] of [[-0.75, 80], [0.75, 80], [-0.4, 110], [0.4, 110], [0, 130]]) at(c, 0, -62, a, 1, 1, () => blob(c, [[0, 14], [-20, -l * 0.4], [0, -l], [20, -l * 0.4]], C.olive, { sh: 4 }));
    ell(c, 0, 20, 68, 92, C.mustardHi, { sh: 6 });
    c.save(); c.beginPath(); c.ellipse(0, 20, 66, 90, 0, 0, TAU); c.clip(); c.strokeStyle = 'rgba(150,90,20,.55)'; c.lineWidth = 5; for (let i = -6; i < 7; i++) { c.beginPath(); c.moveTo(i * 34 - 120, -100); c.lineTo(i * 34 + 120, 140); c.moveTo(i * 34 + 120, -100); c.lineTo(i * 34 - 120, 140); c.stroke(); } c.restore();
  });
}
// Label for a made-up tin: fruit on one side, the word on the other.
let labelCanvas = null;
function initLabel() {
  const w = 2000, h = 560; labelCanvas = new OffscreenCanvas(w, h); const c = labelCanvas.getContext('2d');
  c.fillStyle = C.mustardHi; c.fillRect(0, 0, w, h); c.fillStyle = C.olive; c.fillRect(0, 0, w, 62); c.fillRect(0, h - 62, w, 62); c.fillStyle = C.paper; c.fillRect(0, 70, w, 10); c.fillRect(0, h - 80, w, 10);
  // front (centre u = 0.25)
  ell(c, 500, 262, 190, 168, C.paper, { sh: 0 }); pineapple(c, 500, 268, 1.02); text(c, 'PINEAPPLE', 500, 470, 74, { font: 'FellSC', color: C.tomato, bold: 4 });
  // back (centre u = 0.75)
  rr(c, 1500 - 300, 120, 600, 320, 24, C.paper, { sh: 0 }); text(c, 'Hawaiian', 1500, 292, 122, { color: C.tomato, bold: 5 });
  text(c, 'PINEAPPLE RINGS', 1500, 375, 40, { font: 'FellSC', color: C.ink, bold: 2 });
  for (const x of [1000, 0, 2000]) for (const [y, r] of [[170, 26], [280, 44], [390, 26]]) poly(c, [[x, y - r], [x + r, y], [x, y + r], [x - r, y]], y === 280 ? C.tomato : C.olive, { sh: 0 });
  c.fillStyle = grainPat; c.fillRect(0, 0, w, h);
}
function can(c, x, y, R, h, rot, sh = 18) { // x,y = middle of base
  const e = R * 0.2, top = y - h;
  const body = new Path2D(); body.moveTo(x - R, top); body.ellipse(x, top, R, e, 0, Math.PI, TAU, false); body.lineTo(x + R, y); body.ellipse(x, y, R, e, 0, 0, Math.PI, false); body.closePath();
  paint(c, body, '#b9b4a6', { sh });
  c.save(); c.clip(body); const n = 3, m = h * 0.07;
  for (let sx = -R; sx < R; sx += n) { const q = clamp((sx + n / 2) / R, -1, 1), th = Math.asin(q) + rot; const u = (((th / TAU + 0.25) % 1) + 1) % 1, dy = e * Math.sqrt(1 - q * q); const du = Math.min(40, (n / (R * Math.sqrt(1.0001 - q * q))) / TAU * 2000); c.drawImage(labelCanvas, clamp(u * 2000, 0, 1999 - 1), 0, Math.max(1, Math.min(du, 1999 - u * 2000)), 560, x + sx, top + m + dy, n + 1, h - 2 * m); }
  const g = c.createLinearGradient(x - R, 0, x + R, 0); g.addColorStop(0, 'rgba(50,25,5,.5)'); g.addColorStop(0.2, 'rgba(50,25,5,.08)'); g.addColorStop(0.36, 'rgba(255,255,240,.32)'); g.addColorStop(0.5, 'rgba(255,255,240,0)'); g.addColorStop(1, 'rgba(50,25,5,.5)'); c.fillStyle = g; c.fillRect(x - R, top - e, 2 * R, h + 2 * e); c.restore();
  ell(c, x, top, R, e, '#d8d3c4', { sh: 0 }); ell(c, x, top + 2, R * 0.86, e * 0.82, '#a9a393', { sh: 0 }); ell(c, x, top + 5, R * 0.8, e * 0.74, '#c9c3b2', { sh: 0 });
}
// The logo's bitten pin; (x, y) is the tip. 58-unit artwork.
const PIN = new Path2D('M31.3 61 C25.5 52 11 41 11 26 A20 20 0 0 1 23.41 7.5 A13 13 0 0 0 41.24 11.1 A13 13 0 0 0 50.99 26.45 A20 20 0 0 1 51 26 C51 41 36.5 52 31.3 61Z');
function pin(c, x, y, s, { rot = 0, sx = 1, sy = 1, sh = 14, crumbs = 1 } = {}) {
  at(c, x, y, rot, s * sx, s * sy, () => { c.translate(-31.3, -61);
    c.save(); if (sh) { c.shadowColor = 'rgba(40,22,8,.42)'; c.shadowBlur = sh * 1.4; c.shadowOffsetX = sh * 0.5; c.shadowOffsetY = sh; } c.fillStyle = C.tomato; c.fill(PIN); c.restore();
    c.save(); c.clip(PIN); c.scale(1 / s, 1 / s); c.fillStyle = grainPat; c.fillRect(0, 0, 80 * s, 80 * s); c.restore();
    c.fillStyle = C.paper; c.beginPath(); c.arc(30.6, 26.3, 6.4, 0, TAU); c.fill();
    if (crumbs) { c.fillStyle = C.tomato; for (const [a, b, r] of [[55.6, 11.8, 2.2], [58, 19.6, 1.5], [51.4, 5.6, 1.2]]) { c.beginPath(); c.arc(lerp(44, a, crumbs), lerp(16, b, crumbs), r, 0, TAU); c.fill(); } }
  });
}

/* ---------- people ---------- */
// Head centred on (0,0), radius ~150. st: look [x,y] -1..1, eo eye opening, brow lift, tilt (+ worried, - cross), mouth {w,o,c}
function head(c, k, st) {
  const { look = [0, 0], eo = 1, brow = 0, tilt = 0, mouth = { w: 60, o: 0, c: 0.5 }, cheek = 0.3, pupil = 1 } = st;
  const lx = look[0], ly = look[1], fx = lx * 14, fy = ly * 10;
  k.back && k.back(c, st);
  ell(c, -146 + fx * -0.4, 10, 30, 38, k.skinDk, { sh: 5, seed: 2 }); ell(c, 146 + fx * -0.4, 10, 30, 38, k.skinDk, { sh: 5, seed: 3 });
  ell(c, 0, 0, 150, 154, k.skin, { sh: 10, seed: 4, amp: 2.4 });
  c.save(); c.globalAlpha = cheek; c.fillStyle = C.tomatoHi; for (const s of [-1, 1]) { c.beginPath(); c.ellipse(s * 92 + fx, 52 + fy, 30, 22, 0, 0, TAU); c.fill(); } c.restore();
  k.mid && k.mid(c, st);
  for (const s of [-1, 1]) {
    const ex = s * 54 + fx, ey = -18 + fy;
    if (eo > 0.12) {
      ell(c, ex, ey, 37 * Math.min(1.12, 0.92 + 0.08 * eo), 44 * eo, C.white, { sh: 4, seed: s + 5, amp: 1 });
      c.save(); c.beginPath(); c.ellipse(ex, ey, 36, 43 * eo, 0, 0, TAU); c.clip(); c.fillStyle = C.ink; c.beginPath(); c.arc(ex + lx * 17, ey + ly * 20 * Math.min(1, eo), 17 * pupil, 0, TAU); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(ex + lx * 17 - 6, ey + ly * 20 * Math.min(1, eo) - 6, 5.5, 0, TAU); c.fill(); c.restore();
    } else { c.strokeStyle = C.ink; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.arc(ex, ey - 10, 30, 0.35, Math.PI - 0.35); c.stroke(); }
    const by = -84 - brow * 26 + fy - (eo > 1 ? (eo - 1) * 40 : 0) + (st.browSkew ? s * st.browSkew * 16 : 0);
    strip(c, curve([ex - 36, by - s * tilt * 20], [ex, by - 12], [ex + 36, by + s * tilt * 20]), k.brow || k.hair, 17, { sh: 4 });
  }
  if (k.glasses) { c.strokeStyle = k.glasses; c.lineWidth = 9; for (const s of [-1, 1]) { c.beginPath(); c.ellipse(s * 54 + fx, -18 + fy, 48, 50, 0, 0, TAU); c.stroke(); } c.beginPath(); c.moveTo(-8 + fx, -24 + fy); c.lineTo(8 + fx, -24 + fy); c.stroke(); }
  const mx = fx * 1.2, my = 82 + fy, mw = mouth.w, cv = mouth.c * 26, op = mouth.o * 60;
  if (op > 4) {
    const p = new Path2D(); p.moveTo(mx - mw, my - cv * 0.4); p.quadraticCurveTo(mx, my - cv * 0.4 + cv * 0.5 - (cv < 0 ? op * 0.5 : 0), mx + mw, my - cv * 0.4); p.bezierCurveTo(mx + mw * 0.9, my + op + Math.max(0, cv), mx - mw * 0.9, my + op + Math.max(0, cv), mx - mw, my - cv * 0.4); p.closePath();
    c.fillStyle = '#6b2018'; c.fill(p); c.save(); c.clip(p); c.fillStyle = C.white; if (mouth.c > 0.2) c.fillRect(mx - mw, my - cv - 10, mw * 2, 22 + op * 0.12); c.fillStyle = C.tomatoHi; c.beginPath(); c.ellipse(mx, my + op + 8, mw * 0.55, op * 0.42, 0, 0, TAU); c.fill(); c.restore();
  } else { c.strokeStyle = C.ink; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); if (mouth.wavy) { for (let i = 0; i <= 24; i++) { const q = i / 24; c.lineTo(mx - mw + q * 2 * mw, my + Math.sin(q * TAU * 2) * 7); } } else { c.moveTo(mx - mw, my - cv * 0.4); c.quadraticCurveTo(mx, my + cv, mx + mw, my - cv * 0.4); } c.stroke(); }
  ell(c, fx * 1.8, 26 + fy * 1.5, 27, 23, k.nose || k.skinDk, { sh: 5, seed: 9 });
  k.front && k.front(c, st);
}
const hand = (c, x, y, k, flip = 1, r = 40) => { ell(c, x - flip * r * 0.55, y - r * 0.5, r * 0.36, r * 0.6, k.skin, { sh: 4, seed: 7 }); ell(c, x, y, r, r * 0.92, k.skin, { sh: 7, seed: 8 }); };
function arm(c, sh, hd, color, k, { w = 74, bend = 60, flip = 1, r = 42 } = {}) {
  const mx = (sh[0] + hd[0]) / 2, my = (sh[1] + hd[1]) / 2, d = Math.hypot(hd[0] - sh[0], hd[1] - sh[1]) || 1, nx = -(hd[1] - sh[1]) / d, ny = (hd[0] - sh[0]) / d;
  strip(c, curve(sh, [mx + nx * bend, my + ny * bend], hd), color, w); hand(c, hd[0], hd[1], k, flip, r);
}
const COOK = {
  skin: C.skin, skinDk: '#d99a6e', hair: C.hair,
  back: (c) => { for (const [x, y, r] of [[-128, -50, 46], [128, -50, 46], [-138, -4, 34], [138, -4, 34], [-84, -112, 50], [84, -112, 50]]) ell(c, x, y, r, r, C.hair, { sh: 4, seed: r }); },
  front: (c) => {
    for (const [x, y, r] of [[-104, -104, 34], [-58, -124, 32], [0, -132, 30], [56, -126, 32], [104, -104, 34]]) ell(c, x, y, r, r * 0.8, C.hair, { sh: 3, seed: x });
    poly(c, [[-124, -128], [-92, -222], [104, -232], [126, -132], [60, -146], [0, -150], [-64, -144]], C.white, { sh: 8, seed: 2 });
    poly(c, [[-122, -134], [-112, -164], [118, -168], [125, -138], [60, -152], [0, -156], [-64, -150]], C.tomato, { sh: 0, seed: 3 });
  },
};
// Cook: origin at the neck. Hands are targets in local space; `held` draws props between body and hands.
function cook(c, x, y, s, st = {}) {
  at(c, x, y, st.rot || 0, s * (st.sx || 1), s * (st.sy || 1), () => {
    const l = st.l || [-190, 300], r = st.r || [190, 300];
    blob(c, [[-60, -10], [-170, 40], [-215, 160], [-225, 560], [-230, 1500], [230, 1500], [225, 560], [215, 160], [170, 40], [60, -10]], C.teal, { sh: 14 });
    rr(c, -44, -40, 88, 70, 26, '#d99a6e', { sh: 0 });
    poly(c, [[-70, -6], [0, 62], [-78, 70], [-112, 16]], C.paper2, { sh: 4 }); poly(c, [[70, -6], [0, 62], [78, 70], [112, 16]], C.paper2, { sh: 4 });
    poly(c, [[-112, 120], [112, 120], [200, 1500], [-200, 1500]], C.white, { sh: 7 }); poly(c, [[-112, 120], [112, 120], [116, 158], [-116, 158]], C.tomato, { sh: 0 });
    if (st.lei) for (let i = 0; i < 13; i++) { const a = Math.PI * (0.02 + (i / 12) * 0.96), px = Math.cos(a) * 150, py = 6 + Math.sin(a) * 150, col = [C.tomatoHi, C.mustardHi, C.white, C.plum][i % 4]; for (let q = 0; q < 5; q++) ell(c, px + Math.cos(q * 1.257 + i) * 17, py + Math.sin(q * 1.257 + i) * 17, 15, 15, col, { sh: 2, edge: 0, seed: q }); ell(c, px, py, 9, 9, C.mustard, { sh: 0, edge: 0 }); }
    at(c, 0, -148 + (st.hy || 0), st.hr || 0, 1, 1, () => { head(c, COOK, st); if (st.sweat) { const q = (st.sweat * 0.8) % 1; for (const [dx, o] of [[-128, 0], [120, 0.45]]) { const u = (q + o) % 1; at(c, dx, -70 + u * 120, 0, 1, 1, () => blob(c, [[0, -26], [15, 6], [0, 20], [-15, 6]], '#9fd3dd', { sh: 3 })); } } });
    st.held && st.held(c);
    if (!st.noArms) { arm(c, [-172, 96], l, C.teal, COOK, { bend: st.bl ?? 70, flip: -1 }); arm(c, [172, 96], r, C.teal, COOK, { bend: -(st.br ?? 70), flip: 1 }); }
    st.over && st.over(c);
  });
}
const FOLK = {
  ada: { skin: '#f3cda8', skinDk: '#e0ab80', hair: '#a4502c', glasses: C.plum, coat: C.mustard,
    back: (c) => blob(c, [[-170, 80], [-178, -60], [-120, -210], [0, -270], [120, -210], [178, -60], [170, 80], [0, 40]], '#a4502c', { sh: 8 }),
    front: (c) => { blob(c, [[-152, -30], [-130, -120], [0, -170], [130, -120], [152, -30], [100, -92], [10, -112], [-90, -92]], '#a4502c', { sh: 5 }); strip(c, curve([-140, -112], [0, -190], [140, -112]), C.tomatoHi, 20, { sh: 3 }); } },
  sol: { skin: '#a9714b', skinDk: '#8f5b39', hair: '#e2dccd', brow: '#e2dccd', coat: C.plum,
    back: (c) => { for (const s of [-1, 1]) ell(c, s * 140, -40, 40, 62, '#e2dccd', { sh: 4 }); },
    front: (c, st) => { const fx = (st.look ? st.look[0] : 0) * 16, fy = (st.look ? st.look[1] : 0) * 10; blob(c, [[-72 + fx, 66 + fy], [-30 + fx, 40 + fy], [0 + fx, 50 + fy], [30 + fx, 40 + fy], [72 + fx, 66 + fy], [20 + fx, 72 + fy], [-20 + fx, 72 + fy]], '#e2dccd', { sh: 4 }); } },
  pip: { skin: '#dfa67c', skinDk: '#c98a5e', hair: '#2f2320', coat: C.tomato,
    back: (c) => { for (const s of [-1, 1]) ell(c, s * 128, -40, 38, 56, '#2f2320', { sh: 4 }); },
    front: (c) => { blob(c, [[-154, -74], [-120, -176], [0, -212], [120, -176], [154, -74], [0, -108]], C.olive, { sh: 7 }); blob(c, [[-150, -84], [0, -126], [150, -84], [168, -50], [0, -84], [-168, -50]], '#56632d', { sh: 6 }); ell(c, 0, -210, 14, 11, '#56632d', { sh: 3 }); } },
};
function folk(c, k, x, y, s, st = {}) {
  at(c, x, y, st.rot || 0, s, s, () => {
    blob(c, [[-60, -10], [-150, 40], [-190, 160], [-195, 460], [195, 460], [190, 160], [150, 40], [60, -10]], k.coat, { sh: 14 });
    rr(c, -40, -40, 80, 64, 24, k.skinDk, { sh: 0 });
    if (k === FOLK.ada) for (let i = 0; i < 9; i++) { const a = Math.PI * (0.1 + i * 0.1); ell(c, Math.cos(a) * 80, 8 + Math.sin(a) * 52, 12, 12, C.white, { sh: 2, seed: i }); }
    if (k === FOLK.sol) { poly(c, [[-60, 0], [0, 120], [60, 0], [30, 0], [0, 30], [-30, 0]], C.paper, { sh: 3 }); poly(c, [[-16, 34], [16, 34], [22, 150], [0, 176], [-22, 150]], C.mustard, { sh: 3 }); }
    if (k === FOLK.pip) { c.save(); for (const yy of [110, 170, 230, 290]) rr(c, -186, yy, 372, 24, 4, C.paper2, { sh: 0, edge: 0 }); c.restore(); }
    at(c, 0, -148 + (st.hy || 0), st.hr || 0, 1, 1, () => head(c, k, st));
    st.held && st.held(c);
    if (st.l) arm(c, [-150, 100], st.l, k.coat, k, { flip: -1, bend: 50 }); if (st.r) arm(c, [150, 100], st.r, k.coat, k, { bend: -50 });
    st.over && st.over(c);
  });
}
function fork(c, x, y, s, rot) { at(c, x, y, rot, s, s, () => { const m = '#d9d4c6'; strip(c, seg([0, 0], [0, -170]), m, 20, { sh: 6 }); strip(c, curve([-34, -210], [0, -150], [34, -210]), m, 17, { sh: 5 }); for (const d of [-34, 0, 34]) strip(c, seg([d, -205], [d, -275]), m, 13, { sh: 5 }); }); }
