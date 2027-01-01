// The neon version: same road game, cut to the song. Everything is a pure function of time.
const V = 3.3, HIT = 1196, K = HIT - HZ, LX = { L: -268, O: 0, R: 268, X: 0 }, LC = { L: '#12a7b8', O: '#e9a514', R: '#e8337f', X: '#3f9a48' }, NC = { L: N.cyan, O: N.yellow, R: N.pink, X: N.red }, LN = { L: 'LEFT', O: 'OUT', R: 'RIGHT', X: "DON'T!" };
const px = (X, z) => 540 + X / z, py = (z) => HZ + K / z, END = S.end;
const scroll = (t) => (t < END ? t : END + (1 - Math.exp(-(t - END) * 1.8)) / 1.8) * V, zAt = (te, t) => 1 + te * V - scroll(t);
const worldAt = (t) => S.gates.filter((g) => t >= g).length, beatAt = (t) => (t + S.A0 - 48.14) / S.B, cv = document.getElementById('cv'), ctx = cv.getContext('2d');
function groundAndSky(c, w, t) {
  c.drawImage(w.back, 0, 0); const s = scroll(t), Q = 0.55; c.fillStyle = w.ground[0]; c.fillRect(0, HZ, W, H - HZ); c.fillStyle = w.ground[1];
  for (let k = Math.ceil((s + 0.4) / Q); k * Q < s + 12; k++) { const a = py(k * Q - s), z2 = Math.max(0.3, k * Q - Q - s), b = py(z2), z1 = k * Q - s; if (!w.tiles) { if (k % 2) c.fillRect(0, a, W, b - a); continue; } for (let x = -9; x < 9; x++) if ((x + k) & 1) { c.beginPath(); c.moveTo(px(x * 250, z1), a); c.lineTo(px(x * 250 + 250, z1), a); c.lineTo(px(x * 250 + 250, z2), b); c.lineTo(px(x * 250, z2), b); c.closePath(); c.fill(); } }
  const h = c.createLinearGradient(0, HZ, 0, HZ + 130); h.addColorStop(0, w.tiles ? 'rgba(245,176,76,.95)' : 'rgba(255,110,190,.55)'); h.addColorStop(1, 'rgba(255,110,190,0)'); c.fillStyle = h; c.fillRect(0, HZ, W, 130);
}
function road(c, w, t, g) {
  const far = 13, near = 0.42, quad = (a, b, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(px(a, far), py(far)); c.lineTo(px(b, far), py(far)); c.lineTo(px(b, near), py(near)); c.lineTo(px(a, near), py(near)); c.closePath(); c.fill(); };
  quad(-416, 416, w.road); for (const k of 'LOR') if (g[k] > 0.01) { c.globalAlpha = g[k] * 0.6; quad(LX[k] - 132, LX[k] + 132, LC[k]); c.globalAlpha = 1; }
  for (const x of [-136, 132]) quad(x, x + 4, 'rgba(255,240,255,.35)');
  const pulse = 0.7 + 0.5 * Math.pow(1 - (((beatAt(t) % 1) + 1) % 1), 3); for (const k of [-1, 1]) { const p = new Path2D(); p.moveTo(px(k * 418, far), py(far)); p.lineTo(px(k * 418, near), py(near)); glow(c, p, w.col, 9, pulse); }
}
const props = []; { let i = 0; for (let d = -2; d < (END + 5) * V; d += 1.25, i++) { const tm = d / V, side = i % 2 ? 1 : -1; if (S.gates.some((g) => Math.abs(g * V - d) < 0.9)) continue; const w = worldAt(tm); props.push({ d, side, w, n: PLACES[w].props[(i >> 1) % 4], x: side * (720 + 90 * hash(i, 4)) }); } for (const tm of [5.5, 15, 27, 41]) props.push({ d: tm * V, side: 1, w: worldAt(tm), n: 'npost', x: 610 }); props.sort((a, b) => b.d - a.d); }
function scenery(c, t, pick) { const s = scroll(t); for (const p of props) { const z = 1 + p.d - s; if (z > 12 || z < 0.42 || !pick(p)) continue; c.globalAlpha = clamp((12 - z) / 2); put(c, p.n, px(p.x, z), py(z) + 8, 1.05 / z); } c.globalAlpha = 1; }
function gatePath(z) { const p = new Path2D(), r = 480 / z, y = py(z), h = 560 / z; p.moveTo(540 - r, y); p.lineTo(540 - r, y - h); p.arc(540, y - h, r, Math.PI, 0); p.lineTo(540 + r, y); return p; }
function gateFrame(c, z, w) { const p = gatePath(z); c.save(); c.lineWidth = 70 / z; c.strokeStyle = '#1a1030'; c.stroke(p); c.restore(); glow(c, p, w.col, 20 / z, 1.6); at(c, 540, py(z) - 1030 / z, 0, 1 / z, 1 / z, () => { rr(c, -300, -74, 600, 142, 18, '#1a1030', { sh: 8 }); neonText(c, w.name, 0, 32, 92, w.col, { dark: false }); }); }
function tile(c, p, t) {
  const z = zAt(p.t, t); if (z > 11) return; const s = 1 / z, col = LC[p.lane]; c.globalAlpha = clamp((11 - z) / 1.6);
  if (p.hold) { const z2 = zAt(p.end, t); if (z2 >= 1) { const a = Math.max(z, 1), e = Math.min(z2, 11), q = (w, f, a1 = a, e1 = e) => { c.fillStyle = f; c.beginPath(); c.moveTo(px(-w, a1), py(a1)); c.lineTo(px(w, a1), py(a1)); c.lineTo(px(w, e1), py(e1)); c.lineTo(px(-w, e1), py(e1)); c.closePath(); c.fill(); }; q(112, col); q(66, '#fff7ff'); for (let k = Math.floor(scroll(t) / 0.5); k < (scroll(t) + 12) / 0.5; k++) { const u = Math.max(a, 1 + k * 0.5 - scroll(t) + (p.t % 0.5)), v = Math.min(e, u + 0.25); if (k % 1 === 0 && v > u) q(66, N.pink, u, v); } const zl = Math.max(a + 0.02, Math.min(z + 0.12, e)); if (t < p.t) put(c, 'soda', px(0, z), py(z) - 20 / z, 0.95 / z); at(c, px(0, zl), py(zl) - 10 / zl, 0, 1 / zl, 0.8 / zl, () => { rr(c, -118, -48, 236, 96, 12, col, { sh: 6 }); text(c, 'HOLD', 0, 27, 76, { font: 'PTB', color: C.white }); }); } c.globalAlpha = 1; return; }
  if (t >= p.t) { c.globalAlpha = 1; return; }
  at(c, px(LX[p.lane], z), py(z), 0, s, s, () => { c.fillStyle = 'rgba(0,0,0,.4)'; c.fillRect(-116, 8, 240, 20); c.fillStyle = col; c.beginPath(); c.moveTo(-98, -92); c.lineTo(98, -92); c.lineTo(118, 0); c.lineTo(-118, 0); c.closePath(); c.fill(); c.fillStyle = 'rgba(255,255,255,.18)'; c.fill(); const o = SPR[p.food], k = 0.95; c.drawImage(o, (-o.width * k) / 2, -44 - o.height * k, o.width * k, o.height * k);
    if (p.nope) { c.save(); c.translate(0, -150); glow(c, new Path2D('M-84-84L84 84M84-84L-84 84'), N.red, 17); c.restore(); }
    c.fillStyle = p.nope ? '#c21f26' : col; c.beginPath(); c.roundRect(-120, -62, 240, 78, 12); c.fill(); c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 4; c.stroke(); text(c, LN[p.lane], 0, 1, p.nope ? 58 : 66, { font: 'PTB', color: C.white }); }); c.globalAlpha = 1;
}
/* tongue: DON'T tiles send it back into the mouth */
const REST = [540, 1410], TIP = { L: [286, 1216], R: [794, 1216], O: [540, 1196], X: [540, 1470] };
function tongue(t) {
  const T = S.taps; let i = -1; while (i + 1 < T.length && T[i + 1].t <= t) i++; const a = T[i], b = T[i + 1]; let p = REST;
  if (i < 0 && t < 0.55) return [540 + Math.cos(t * 17) * 190, 1262];
  if (a) { const back = a.end + (a.nope ? 0.3 : 0.07); if (t <= back) return TIP[a.lane]; const gap = b ? b.t - back : 1, u = ease.io(clamp((t - back) / 0.16)), r = gap > 0.34 ? REST : [lerp(TIP[a.lane][0], TIP[b.lane][0], 0.5), 1320]; p = [lerp(TIP[a.lane][0], r[0], u), lerp(TIP[a.lane][1], r[1], u)]; }
  const out = b?.nope ? 0.4 : 0.13; if (b && t > b.t - out) { const u = ease.out3(clamp((t - b.t + out) / (out - 0.015))), q = TIP[b.lane]; p = [lerp(p[0], q[0], u), lerp(p[1], q[1], u)]; }
  if (t > S.total[1][0]) { const u = ease.back(clamp((t - S.total[1][0]) / 0.35)); return [540 + 16 * Math.sin(t * 5), lerp(1410, 1236, u)]; } return p;
}
/* the seagull is the cashier: first a stranger at the kerb, then behind the till */
const GULL = [[4, 975, 810, 0.36], [S.gates[0] + 1, 965, 870, 0.52], [S.gates[1] + 0.9, 955, 930, 0.72], [S.at(84), 930, 980, 0.95]];
const talking = (t) => t > END + 0.35 && t < S.card - 0.1 ? 0.6 + 0.6 * Math.sin(t * 24) : 0;
function bird(c, x, y, s, t, o = {}) { gull(c, x, y, s, t, { hat: -1, ...o }); headset(c, x, y, s); }
function seagull(c, t) { if (t >= END) return; let g = null, i = 0; for (; i < GULL.length && t >= GULL[i][0]; i++) g = GULL[i]; if (!g) return; const u = clamp((t - g[0]) / 0.45), hop = Math.abs(Math.sin(beatAt(t) * Math.PI)) * 14 * g[3], aw = S.gates.find((q) => q > g[0] && t > q - 0.5 && t < q), dx = aw ? 420 * ease.in(clamp((t - aw + 0.5) / 0.5)) : S.gates.some((q) => q > g[0] && t >= q) ? 900 : 0; bird(c, g[1] + (1 - ease.back(u)) * 260 + dx, g[2] - hop, g[3], t); }
function till(c, t) {
  const u = ease.back(clamp((t - END - 0.15) / 0.45)), y = (1 - u) * 900; c.save(); c.translate(0, y);
  rr(c, 292, 470, 690, 640, 22, '#2b1d52', { sh: 18 }); glow(c, new Path2D('M312 490H962V1090H312Z'), N.lime, 10); rr(c, 336, 560, 602, 420, 10, '#ffe2a0', { sh: 2 });
  c.save(); c.beginPath(); c.rect(336, 440, 602, 540); c.clip(); bird(c, 690, 1078 - Math.abs(Math.sin(beatAt(t) * Math.PI)) * 8, 1.5, t, { mouth: talking(t), look: t > S.total[4][0] ? 0 : -1 }); c.restore();
  rr(c, 318, 968, 640, 54, 8, '#4a3486', { sh: 6 }); neonText(c, 'PAY HERE', 637, 540, 54, N.lime, { dark: false });
  const v = S.total.filter((q) => t >= q[0]).at(-1); if (v) { const k = ease.back(clamp((t - v[0]) / 0.18)), s = `$${v[1].toLocaleString('en-US')}`; rr(c, 322, 1030, 632, 128, 12, '#0d0a1c', { sh: 10 }); at(c, 638, 1122, 0, lerp(0.8, 1, k), lerp(0.8, 1, k), () => neonText(c, s, 0, 0, 104, v[1] > 1 ? N.red : N.lime, { dark: false })); }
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
  if (!after) for (const k of 'LOR') at(c, px(LX[k], 1), HIT, 0, 1, 1, () => { const q = new Path2D('M-102-84H102L126 20H-126Z'); c.globalAlpha = 0.22 + 0.6 * g[k]; c.fillStyle = LC[k]; c.fill(q); c.globalAlpha = 1; glow(c, q, NC[k], 5 + 5 * g[k], 0.5 + g[k]); });
  let drawn = !has; for (const p of S.taps.filter((q) => zAt(q.t, t) < 11 && t < q.end + 0.01).reverse()) { if (!drawn && zAt(p.t, t) < gz) { gateFrame(c, gz, nx); drawn = true; } tile(c, p, t); } if (!drawn) gateFrame(c, gz, nx);
  seagull(c, t); if (after) till(c, t);
  const sg = S.signs.filter((q) => t >= q[0]).at(-1); if (!after || t < S.total[0][0]) { mascot(c, 158, 1066, t, beatAt(t), { text: sg[1], ad: sg[2], u: sg[0] ? ease.back(clamp((t - sg[0]) / 0.3)) : 1 }, after); }
  const [tx, ty] = tongue(t); monster(c, tx, ty, { open: after ? lerp(0.35, 1.05, ease.back(clamp((t - S.total[1][0]) / 0.35))) : 1, droop: t > S.total[1][0] ? 1 : 0, t, beat: beatAt(t) });
  S.taps.forEach((p, i) => { const d = t - p.t; if (d < 0 || d > 2.5) return; const [x] = TIP[p.lane], y = 1196;
    if (p.nope) { if (d < 0.7) { const k = ease.back(clamp(d / 0.16)); c.globalAlpha = clamp((0.7 - d) / 0.2); at(c, 540, 960 - d * 40, -0.05, k, k, () => neonText(c, { greens: 'NO GREENS!', wings: 'NO WINGS!', grease: 'TOO GREASY!' }[p.food], 0, 0, 92, N.lime)); c.globalAlpha = 1; } return; }
    if (p.hold && t < p.end) for (let k = 0; k < 7; k++) { const u = (t * 3 + k / 7) % 1, a = k * 0.9 + 3.3; c.globalAlpha = 1 - u; c.fillStyle = N.cyan; c.beginPath(); c.arc(x + Math.cos(a) * u * 150, y - 30 - Math.abs(Math.sin(a)) * u * 120, 11, 0, 7); c.fill(); c.globalAlpha = 1; }
    if (!p.hold && d < 0.42) { const u = d / 0.42; if (d < 0.14) { const o = SPR[p.food], k = 0.95 * (1 + d * 2); c.globalAlpha = 1 - d / 0.14; c.drawImage(o, x - (o.width * k) / 2, y - 40 - o.height * k, o.width * k, o.height * k); } for (let k = 0; k < 10; k++) { const a = Math.PI + ((k + 0.5) / 10) * Math.PI, r = 60 + 170 * ease.out(u); c.globalAlpha = 1 - u; c.fillStyle = [N.yellow, '#d98a32', NC[p.lane]][k % 3]; c.beginPath(); c.arc(x + Math.cos(a) * r, y - 30 + Math.sin(a) * r * 0.8 + u * u * 100, 13 * (1 - u * 0.5), 0, 7); c.fill(); } c.globalAlpha = 1; }
    if ((p.hold || i % 4 === 2) && d < 0.6) { const k = ease.back(clamp(d / 0.16)); c.globalAlpha = clamp((0.6 - d) / 0.2); at(c, lerp(x, 560, 0.55), 960 - d * 50, (x - 540) * 0.0004, k, k, () => neonText(c, p.hold ? 'SLUUURP…' : FUN[p.lane][(i >> 2) % 2], 0, 0, 92, NC[p.lane])); c.globalAlpha = 1; } });
  const hit = S.taps.filter((p) => !p.nope && t >= p.t), n = hit.length, bump = n ? Math.exp(-(t - hit[n - 1].t) * 12) : 0;
  if (t < S.card) { rr(c, 84, 206, 912, 126, 18, '#1a1030', { sh: 10, amp: 1 }); glow(c, new Path2D('M104 222H976V316H104Z'), N.pink, 5, 0.8); text(c, 'Tap with your TONGUE 👅', 540, 292, 66, { font: 'PTB', color: N.cream }); if (!after) { c.fillStyle = 'rgba(10,4,24,.6)'; c.fillRect(130, 350, 690, 12); c.fillStyle = N.yellow; c.fillRect(130, 350, 690 * clamp(t / END), 12); at(c, 904, 382, 0, 1 + bump * 0.3, 1 + bump * 0.3, () => neonText(c, `${n}x`, 0, 0, 58, N.yellow)); } }
  else { const k = pop(t, S.card); at(c, 540, 330, 0, k, k, () => { rr(c, -460, -130, 920, 236, 20, '#1a1030', { sh: 12, amp: 1 }); glow(c, new Path2D('M-440-110H440V86H-440Z'), N.yellow, 7); text(c, "What's YOUR order?", 0, -22, 82, { font: 'PTB', color: N.cream }); text(c, '👇', 0, 62, 62, { font: 'PTB' }); }); }
  c.drawImage(postCanvas, 0, 0);
}
window.BOOT = (async () => { try {
  const f = (n, file, o) => new FontFace(n, `url(/public/fonts/${file})`, o).load().then((q) => document.fonts.add(q));
  await Promise.all([f('Fell', 'im-fell-english-400-latin.woff2'), f('Fell', 'im-fell-english-400-italic-latin.woff2', { style: 'italic' }), f('PTB', 'pt-sans-700-latin.woff2'), f('Cour', 'courier-prime-700-latin.woff2')]);
  initTextures(ctx); makeFood(); makeScenery(); makeMenu(); makePlaces(); frame(ctx, 0);
} catch (e) { window.ERR = e.stack; } })();
window.renderAt = async (t, type = 'image/jpeg') => { frame(ctx, t); return cv.toDataURL(type, 0.95).split(',')[1]; };
