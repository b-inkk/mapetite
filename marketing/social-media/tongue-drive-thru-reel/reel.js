// The city version: food comes down the street, he grabs it with his tongue and eats it, all cut to the song. Everything is a pure function of time.
const V = 3.7, HIT = 1196, K = HIT - HZ, LX = { L: -268, O: 0, R: 268, X: 0 }, LC = { L: '#2f6690', O: '#d99a18', R: '#d23c2e', X: '#b3261e' }, LN = { L: 'LEFT', O: 'OUT', R: 'RIGHT', X: "DON'T!" };
const px = (X, z) => 540 + X / z, py = (z) => HZ + K / z, END = S.end;
const scroll = (t) => (t < END ? t : END + (1 - Math.exp(-(t - END) * 1.8)) / 1.8) * V, zAt = (te, t) => 1 + te * V - scroll(t);
const worldAt = (t) => S.gates.filter((g) => t >= g).length, beatAt = (t) => (t + S.A0 - 48.14) / S.B, cv = document.getElementById('cv'), ctx = cv.getContext('2d');
function groundAndSky(c, w, t) {
  c.drawImage(w.back, 0, 0); const s = scroll(t), Q = 0.55; c.fillStyle = w.ground[0]; c.fillRect(0, HZ, W, H - HZ); c.fillStyle = w.ground[1];
  for (let k = Math.ceil((s + 0.4) / Q); k * Q < s + 12; k++) { const a = py(k * Q - s), z2 = Math.max(0.3, k * Q - Q - s), b = py(z2), z1 = k * Q - s; if (!w.tiles) { if (k % 2) c.fillRect(0, a, W, b - a); continue; } for (let x = -9; x < 9; x++) if ((x + k) & 1) { c.beginPath(); c.moveTo(px(x * 250, z1), a); c.lineTo(px(x * 250 + 250, z1), a); c.lineTo(px(x * 250 + 250, z2), b); c.lineTo(px(x * 250, z2), b); c.closePath(); c.fill(); } }
  c.fillStyle = INK; c.fillRect(0, HZ - 3, W, 6);
}
function road(c, w, t, g) {
  const far = 13, near = 0.42, quad = (a, b, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(px(a, far), py(far)); c.lineTo(px(b, far), py(far)); c.lineTo(px(b, near), py(near)); c.lineTo(px(a, near), py(near)); c.closePath(); c.fill(); };
  quad(-452, 452, INK); quad(-446, 446, '#d8cfbd'); quad(-420, 420, INK); quad(-414, 414, w.road); for (const k of 'LOR') if (g[k] > 0.01) { c.globalAlpha = g[k] * 0.6; quad(LX[k] - 132, LX[k] + 132, LC[k]); c.globalAlpha = 1; }
  const s = scroll(t); c.fillStyle = w.line; for (const x of [-138, 130]) for (let k = Math.floor(s / 0.9); k * 0.9 < s + 12; k++) { const z1 = Math.max(0.42, 1 + k * 0.9 - s), z2 = Math.max(0.42, z1 + 0.5); if (z2 <= z1) continue; c.beginPath(); c.moveTo(px(x, z1), py(z1)); c.lineTo(px(x + 8, z1), py(z1)); c.lineTo(px(x + 8, z2), py(z2)); c.lineTo(px(x, z2), py(z2)); c.fill(); }
  for (let k = Math.floor(s / 1.7); k * 1.7 < s + 9; k++) { const z = 1 + k * 1.7 - s + hash(k) * 0.8; if (z < 0.5) continue; c.fillStyle = 'rgba(20,16,14,.28)'; c.beginPath(); c.ellipse(px(-330 + 660 * hash(k, 2), z), py(z), (40 + 50 * hash(k, 3)) / z, 13 / z, 0, 0, 7); c.fill(); }
}
const props = []; { let i = 0; for (let d = -2; d < (END + 5) * V; d += 1.25, i++) { const tm = d / V, side = i % 2 ? 1 : -1; if (S.gates.some((g) => Math.abs(g * V - d) < 0.9)) continue; const w = worldAt(tm); props.push({ d, side, w, n: PLACES[w].props[(i + (side > 0 ? 3 : 0) >> 1) % PLACES[w].props.length], x: side * (790 + 70 * hash(i, 4)) }); } for (const tm of [5.5, 15, 27, 41]) props.push({ d: tm * V, side: 1, w: worldAt(tm), n: 'npost', x: 640 }); props.sort((a, b) => b.d - a.d); }
function scenery(c, t, pick) { const s = scroll(t); for (const p of props) { const z = 1 + p.d - s; if (z > 12 || z < 0.42 || !pick(p)) continue; c.globalAlpha = clamp((12 - z) / 2); put(c, p.n, px(p.x, z), py(z) + 8, 1.05 / z); } c.globalAlpha = 1; }
// Worlds change under an overhead road sign on a steel bridge.
function gatePath(z) { const p = new Path2D(), w = 500 / z, y = py(z); p.rect(540 - w, y - 850 / z, 2 * w, 850 / z); return p; }
function gateFrame(c, z, w) { at(c, 540, py(z), 0, 1 / z, 1 / z, () => { for (const k of [-1, 1]) { rr(c, k * 530 - 32, -1010, 64, 1010, 3, '#3d4a3f', { sh: 8 }); for (let y = -900; y < -40; y += 120) strip(c, seg([k * 530 - 22, y], [k * 530 + 22, y + 60]), '#2b352d', 7, { sh: 0 }); } rr(c, -590, -1010, 1180, 158, 3, '#3d4a3f', { sh: 8 }); for (let x = -560; x < 560; x += 80) strip(c, seg([x, -1000], [x + 40, -862], [x + 80, -1000]), '#2b352d', 7, { sh: 0 }); rr(c, -350, -1040, 700, 218, 16, CITY.green, { sh: 9 }); c.strokeStyle = CITY.cream; c.lineWidth = 8; c.beginPath(); c.roundRect(-334, -1024, 668, 186, 12); c.stroke(); sign(c, w.name, 0, -898, 98); }); }
function tile(c, p, t) {
  const z = zAt(p.t, t); if (z > 11) return; const s = 1 / z, col = LC[p.lane]; c.globalAlpha = clamp((11 - z) / 1.6);
  if (p.hold) { const z2 = zAt(p.end, t); if (z2 >= 1) { const a = Math.max(z, 1), e = Math.min(z2, 11), q = (w, f, a1 = a, e1 = e) => { c.fillStyle = f; c.beginPath(); c.moveTo(px(-w, a1), py(a1)); c.lineTo(px(w, a1), py(a1)); c.lineTo(px(w, e1), py(e1)); c.lineTo(px(-w, e1), py(e1)); c.closePath(); c.fill(); }; q(112, col); q(66, CITY.cream); for (let k = Math.floor(scroll(t) / 0.5); k < (scroll(t) + 12) / 0.5; k++) { const u = Math.max(a, 1 + k * 0.5 - scroll(t) + (p.t % 0.5)), v = Math.min(e, u + 0.25); if (k % 1 === 0 && v > u) q(66, CITY.red, u, v); } const zl = Math.max(a + 0.02, Math.min(z + 0.12, e)); if (t < p.t) put(c, 'soda', px(0, z), py(z) - 20 / z, 0.95 / z); at(c, px(0, zl), py(zl) - 10 / zl, 0, 1 / zl, 0.8 / zl, () => { rr(c, -118, -48, 236, 96, 12, col, { sh: 6 }); text(c, 'HOLD', 0, 27, 76, { font: 'Sign', color: CITY.cream }); }); } c.globalAlpha = 1; return; }
  if (t >= p.t) { c.globalAlpha = 1; return; }
  at(c, px(LX[p.lane], z), py(z), 0, s, s, () => { c.fillStyle = 'rgba(0,0,0,.4)'; c.fillRect(-116, 8, 240, 20); c.fillStyle = col; c.beginPath(); c.moveTo(-98, -92); c.lineTo(98, -92); c.lineTo(118, 0); c.lineTo(-118, 0); c.closePath(); c.fill(); c.fillStyle = 'rgba(255,255,255,.18)'; c.fill(); const o = SPR[p.food], k = 0.95; c.drawImage(o, (-o.width * k) / 2, (p.nope ? -84 : -44) - o.height * k, o.width * k, o.height * k);
    if (p.nope) { const oc = Array.from({ length: 8 }, (_, k) => [Math.cos((k + 0.5) * Math.PI / 4) * 118, -30 + Math.sin((k + 0.5) * Math.PI / 4) * 78]); poly(c, oc, CITY.red, { sh: 7 }); poly(c, oc.map(([x, y]) => [x * 0.9, -30 + (y + 30) * 0.88]), CITY.red, { sh: 0, edge: 0 }); c.strokeStyle = CITY.cream; c.lineWidth = 5; c.beginPath(); oc.forEach(([x, y], k) => c[k ? 'lineTo' : 'moveTo'](x * 0.9, -30 + (y + 30) * 0.88)); c.closePath(); c.stroke(); }
    else { c.fillStyle = col; c.beginPath(); c.roundRect(-120, -62, 240, 78, 6); c.fill(); c.strokeStyle = INK; c.lineWidth = 6; c.stroke(); } text(c, LN[p.lane], 0, p.nope ? -8 : 2, p.nope ? 62 : 66, { font: 'Sign', color: CITY.cream }); }); c.globalAlpha = 1;
}
/* tongue: shoots out, sticks to the food, pulls it in, then he chews. DON'T signs keep his mouth shut. */
const TIP = { L: [286, 1216], R: [794, 1216], O: [540, 1196] }, IN = [540, 1560];
function act(t) {
  const T = S.taps; let i = -1; while (i + 1 < T.length && T[i + 1].t <= t) i++; const a = T[i], b = T[i + 1], go = 0.15, back = 0.2, A = { tip: IN, out: 0, chew: 0, open: 0.25 + 0.3 * Math.abs(Math.sin(t * 9)), food: null, foodK: 1, nope: 0 };
  if (i < 0 && t < 0.6) { A.tip = [540 + Math.cos(t * 16) * 230, 1236]; A.out = 1; return A; }
  if (a && !a.nope) { const e = a.end + 0.05, from = TIP[a.lane]; if (t <= e) return { ...A, tip: from, out: 1, food: a.hold ? null : a.food, foodK: 0.8 }; const u = clamp((t - e) / back); if (u < 1) { const v = ease.in(u); return { ...A, tip: [lerp(from[0], IN[0], v), lerp(from[1], IN[1], v)], out: 1, food: a.hold ? null : a.food, foodK: lerp(0.8, 0.34, v) }; } A.chew = clamp(1 - (t - e - back - 0.35) / 0.3); A.open = 0.06 + 0.12 * Math.abs(Math.sin(t * 15)); if (A.chew <= 0) A.open = 0.25 + 0.3 * Math.abs(Math.sin(t * 9)); }
  const near = a?.nope && t < a.t + 0.45 ? 1 : b?.nope && t > b.t - 0.6 ? 1 : 0; if (near) { A.nope = 1; A.open = 0; A.chew = 0; }
  if (b && !b.nope && t > b.t - go) { const u = ease.out3(clamp((t - b.t + go) / (go - 0.015))), q = TIP[b.lane]; A.tip = [lerp(IN[0], q[0], u), lerp(IN[1], q[1], u)]; A.out = 1; A.chew = 0; A.nope = 0; }
  if (t > S.total[1][0]) { const u = ease.back(clamp((t - S.total[1][0]) / 0.35)); return { ...A, tip: [540 + 26 * Math.sin(t * 6), lerp(1560, 1772, u)], out: 1, open: 1, shock: 1 }; }
  if (t > END) { A.open = 0.05; A.chew = clamp(1 - (t - END) / 1.2); }
  return A;
}
/* the pigeon is the cashier: first a stranger at the kerb, then behind the till */
const GULL = [[4, 975, 810, 0.36], [S.gates[0] + 1, 965, 870, 0.52], [S.gates[1] + 0.9, 955, 930, 0.72], [S.at(84), 930, 980, 0.95]];
const talking = (t) => t > END + 0.35 && t < S.card - 0.1 ? 0.6 + 0.6 * Math.sin(t * 24) : 0;
function bird(c, x, y, s, t, o = {}) { pigeon(c, x, y, s, t, o); }
function seagull(c, t) { if (t >= END) return; let g = null, i = 0; for (; i < GULL.length && t >= GULL[i][0]; i++) g = GULL[i]; if (!g) return; const u = clamp((t - g[0]) / 0.45), hop = Math.abs(Math.sin(beatAt(t) * Math.PI)) * 14 * g[3], aw = S.gates.find((q) => q > g[0] && t > q - 0.5 && t < q), dx = aw ? 420 * ease.in(clamp((t - aw + 0.5) / 0.5)) : S.gates.some((q) => q > g[0] && t >= q) ? 900 : 0; bird(c, g[1] + (1 - ease.back(u)) * 260 + dx, g[2] - hop, g[3], t); }
function till(c, t) {
  const u = ease.back(clamp((t - END - 0.15) / 0.45)); c.save(); c.translate(0, (1 - u) * 900);
  rr(c, 292, 450, 690, 640, 3, CITY.brick, { sh: 9 }); bricks(c, 296, 454, 682, 632); rr(c, 330, 560, 614, 410, 3, '#f3cf74', { sh: 8 }); c.save(); c.beginPath(); c.rect(334, 430, 606, 538); c.clip(); pigeon(c, 690, 1066 - Math.abs(Math.sin(Math.floor(t * 12) / 12 * 6)) * 8, 1.45, t, { mouth: talking(t), look: t > S.total[4][0] ? 1 : -1 }); c.restore();
  rr(c, 312, 962, 650, 44, 3, '#b7a78e', { sh: 7 }); rr(c, 440, 470, 396, 78, 8, CITY.green, { sh: 7 }); sign(c, 'PAY HERE', 638, 527, 56);
  const v = S.total.filter((q) => t >= q[0]).at(-1); if (v) { const k = ease.back(clamp((t - v[0]) / 0.18)); rr(c, 318, 1022, 640, 132, 4, '#22251f', { sh: 9 }); at(c, 638, 1124, 0, lerp(0.8, 1, k), lerp(0.8, 1, k), () => sign(c, `$${v[1].toLocaleString('en-US')}`, 0, 0, 104, { color: v[1] > 1 ? '#ff6a4a' : CITY.yellow })); }
  c.restore();
  // a receipt that will not stop
  const r = tw(t, S.total[0][0], S.card, 0, 1, ease.lin); if (r > 0) { const h = 560 * r; c.save(); c.translate(52, 1010 - 0); c.beginPath(); c.rect(-10, -h - 20, 260, h + 300); c.clip(); rr(c, 0, -h, 226, h + 20, 2, '#fffdf4', { sh: 8 }); ['FRIES', 'CHICKEN', 'BISCUITS', 'NUMBER 3', 'MAC+CHEESE', 'MASH', 'GRAVY', 'LEG', 'DIET SODA', 'MORE FRIES', 'NO GREENS'].forEach((q, i) => { const yy = -h + 50 + i * 48; if (yy < 6) text(c, q, 18, yy, 27, { font: 'Cour', align: 'left' }); }); c.restore(); }
}
const FUN = { L: ['CRUNCH!', 'YUM!'], R: ['LICK!', 'MMM!'], O: ['AHHH!', 'BLEH!'] };
function frame(c, t) {
  const wi = worldAt(t), w = PLACES[wi], gi = S.gates.findIndex((g) => g >= t), gz = gi >= 0 ? zAt(S.gates[gi], t) : 99, has = gz < 10, nx = PLACES[wi + 1], after = t >= END, g = { L: 0, O: 0, R: 0 };
  for (const p of S.taps) if (!p.nope && t >= p.t) g[p.lane] = Math.max(g[p.lane], t < p.end ? 1 : Math.exp(-(t - p.end) * 7));
  c.setTransform(1, 0, 0, 1, 0, 0); groundAndSky(c, w, t); if (has) { c.save(); c.clip(gatePath(gz)); groundAndSky(c, nx, t); scenery(c, t, (p) => p.w === wi + 1); c.restore(); }
  road(c, w, t, g); scenery(c, t, (p) => p.w === wi && (!has || p.d < S.gates[gi] * V));
  if (!after) for (const k of 'LOR') at(c, px(LX[k], 1), HIT, 0, 1, 1, () => { const q = new Path2D('M-102-84H102L126 20H-126Z'); c.globalAlpha = 0.25 + 0.65 * g[k]; c.fillStyle = LC[k]; c.fill(q); c.globalAlpha = 1; c.strokeStyle = INK; c.lineWidth = 15; c.lineJoin = 'round'; c.stroke(q); c.strokeStyle = CITY.cream; c.lineWidth = 8; c.stroke(q); });
  let drawn = !has; for (const p of S.taps.filter((q) => zAt(q.t, t) < 11 && t < q.end + 0.01).reverse()) { if (!drawn && zAt(p.t, t) < gz) { gateFrame(c, gz, nx); drawn = true; } tile(c, p, t); } if (!drawn) gateFrame(c, gz, nx);
  seagull(c, t); if (after) till(c, t);
  const sg = S.signs.filter((q) => t >= q[0]).at(-1); if (!after || t < S.total[0][0]) { mascot(c, 158, 1066, t, beatAt(t), { text: sg[1], ad: sg[2], u: sg[0] ? ease.back(clamp((t - sg[0]) / 0.3)) : 1 }, after); }
  const a = act(t); guy(c, a.tip[0], a.tip[1], { ...a, t, beat: beatAt(t) }); if (a.nope) { const k = Math.sin(t * 22) * 8; strip(c, seg([478 + k, 1560], [602 + k, 1560]), '#5a2f22', 11, { sh: 0 }); }
  S.taps.forEach((p, i) => { const d = t - p.t; if (d < 0 || d > 2.5) return; const [x] = TIP[p.lane] || TIP.O, y = 1196;
    if (p.nope) { if (d < 0.7) { const k = ease.back(clamp(d / 0.16)); c.globalAlpha = clamp((0.7 - d) / 0.2); at(c, 540, 960 - d * 40, -0.05, k, k, () => shout(c, { greens: 'NO GREENS!', wings: 'NO WINGS!', grease: 'TOO GREASY!' }[p.food], 88, '#f6ecd6')); c.globalAlpha = 1; } return; }
    if (p.hold && t < p.end) for (let k = 0; k < 7; k++) { const u = (t * 3 + k / 7) % 1, a = k * 0.9 + 3.3; c.globalAlpha = 1 - u; c.fillStyle = '#5b3a24'; c.beginPath(); c.arc(x + Math.cos(a) * u * 150, y - 30 - Math.abs(Math.sin(a)) * u * 120, 11, 0, 7); c.fill(); c.globalAlpha = 1; }
    if (!p.hold && d < 0.42) { const u = d / 0.42; for (let k = 0; k < 10; k++) { const a = Math.PI + ((k + 0.5) / 10) * Math.PI, r = 60 + 170 * ease.out(u); c.globalAlpha = 1 - u; c.fillStyle = ['#f2c230', '#d98a32', LC[p.lane]][k % 3]; c.beginPath(); c.arc(x + Math.cos(a) * r, y - 30 + Math.sin(a) * r * 0.8 + u * u * 100, 13 * (1 - u * 0.5), 0, 7); c.fill(); } c.globalAlpha = 1; }
    if ((p.hold || i % 4 === 2) && d < 0.6) { const k = ease.back(clamp(d / 0.16)); c.globalAlpha = clamp((0.6 - d) / 0.2); at(c, lerp(x, 560, 0.55), 960 - d * 50, (x - 540) * 0.0004, k, k, () => shout(c, p.hold ? 'SLUUURP…' : FUN[p.lane][(i >> 2) % 2], 88, { L: '#9cc8e0', O: '#f2b81f', R: '#ff8a70' }[p.lane])); c.globalAlpha = 1; } });
  const hit = S.taps.filter((p) => !p.nope && t >= p.t), n = hit.length, bump = n ? Math.exp(-(t - hit[n - 1].t) * 12) : 0;
  const board = (w, y, h, col) => { rr(c, 540 - w / 2, y, w, h, 14, col, { sh: 9, amp: 0.6 }); c.strokeStyle = CITY.cream; c.lineWidth = 6; c.beginPath(); c.roundRect(540 - w / 2 + 13, y + 13, w - 26, h - 26, 8); c.stroke(); };
  if (t < S.card) { board(880, 206, 130, CITY.green); sign(c, 'Move your TONGUE 👅', 540, 296, 70); if (!after) { c.fillStyle = INK; c.fillRect(124, 350, 700, 20); c.fillStyle = CITY.cream; c.fillRect(128, 354, 692, 12); c.fillStyle = CITY.red; c.fillRect(128, 354, 692 * clamp(t / END), 12); at(c, 906, 392, -0.04, 1 + bump * 0.25, 1 + bump * 0.25, () => shout(c, `${n}x`, 58, CITY.yellow)); } }
  else { const k = pop(t, S.card); at(c, 540, 0, 0, 1, 1, () => 0); c.save(); c.translate(540, 310); c.scale(k, k); c.translate(-540, -310); board(920, 196, 214, CITY.green); sign(c, "What's YOUR order?", 540, 296, 78); sign(c, '👇', 540, 378, 58); c.restore(); }
  // newsprint grain that jumps about eight times a second, like a hand-printed film
  const gk = Math.floor(t * 8); c.save(); c.globalAlpha = 0.38; c.translate(-hash(gk, 1) * 512, -hash(gk, 2) * 512); c.fillStyle = grainPat; c.fillRect(0, 0, W + 512, H + 512); c.restore();
}
window.BOOT = (async () => { try {
  const f = (n, file, o) => new FontFace(n, `url(/public/fonts/${file})`, o).load().then((q) => document.fonts.add(q));
  const g = (n, file) => new FontFace(n, `url(assets/${file})`).load().then((q) => document.fonts.add(q));
  await Promise.all([g('Fell', 'permanent-marker-latin-400-normal.woff2'), g('Sign', 'overpass-latin-900-normal.woff2'), g('Mark', 'permanent-marker-latin-400-normal.woff2'), f('Cour', 'courier-prime-700-latin.woff2')]);
  initTextures(ctx); makeFood(); makeScenery(); makeMenu(); makeStreet(); makePlaces(); frame(ctx, 0);
} catch (e) { window.ERR = e.stack; } })();
window.renderAt = async (t, type = 'image/jpeg') => { frame(ctx, t); return cv.toDataURL(type, 0.95).split(',')[1]; };
