// Raining tacos: tacos come down the table, the cat grabs them with his tongue and eats them, all cut to the song. Everything is a pure function of time.
// The loop is a whole number of road patterns long (floor stripes 1.1, lane dashes 0.9, stains 1.8), so the last frame meets the first.
const V = 158.4 / S.LOOP, HIT = 1090, K = HIT - HZ, LX = { L: -268, O: 0, R: 268, X: 0 }, LC = { L: '#2f6690', O: '#d99a18', R: '#d23c2e', X: '#b3261e' }, LN = { L: 'LEFT', O: 'OUT', R: 'RIGHT', X: "DON'T!" };
const px = (X, z) => 540 + X / z, py = (z) => HZ + K / z, END = S.end;
const scroll = (t) => t * V, zAt = (te, t) => 1 + te * V - scroll(t);
const worldAt = (t) => S.gates.filter((g) => t >= g).length, beatAt = (t) => (t + S.A0 - 48.14) / S.B, cv = document.getElementById('cv'), ctx = cv.getContext('2d');
function groundAndSky(c, w, t) {
  c.drawImage(w.back, 0, 0); const s = scroll(t), Q = 0.55; c.fillStyle = w.ground[0]; c.fillRect(0, HZ, W, H - HZ); c.fillStyle = w.ground[1];
  for (let k = Math.ceil((s + 0.4) / Q); k * Q < s + 12; k++) { const a = py(k * Q - s), z2 = Math.max(0.3, k * Q - Q - s), b = py(z2), z1 = k * Q - s; if (!w.tiles) { if (k % 2) c.fillRect(0, a, W, b - a); continue; } for (let x = -9; x < 9; x++) if ((x + k) & 1) { c.beginPath(); c.moveTo(px(x * 250, z1), a); c.lineTo(px(x * 250 + 250, z1), a); c.lineTo(px(x * 250 + 250, z2), b); c.lineTo(px(x * 250, z2), b); c.closePath(); c.fill(); } }
  c.fillStyle = INK; c.fillRect(0, HZ - 3, W, 6);
}
function road(c, w, t, g) {
  const far = 13, near = 0.34, quad = (a, b, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(px(a, far), py(far)); c.lineTo(px(b, far), py(far)); c.lineTo(px(b, near), py(near)); c.lineTo(px(a, near), py(near)); c.closePath(); c.fill(); };
  quad(-452, 452, INK); quad(-446, 446, '#d8cfbd'); quad(-420, 420, INK); quad(-414, 414, w.road); for (const k of 'LOR') if (g[k] > 0.01) { c.globalAlpha = g[k] * 0.6; quad(LX[k] - 132, LX[k] + 132, LC[k]); c.globalAlpha = 1; }
  const s = scroll(t); c.fillStyle = w.line; if (w.solid) { quad(-7, 7, w.line); quad(-414, -394, w.line); quad(394, 414, w.line); } else for (const x of [-138, 130]) for (let k = Math.floor(s / 0.9); k * 0.9 < s + 12; k++) { const z1 = Math.max(0.42, 1 + k * 0.9 - s), z2 = Math.max(0.42, z1 + 0.5); if (z2 <= z1) continue; c.beginPath(); c.moveTo(px(x, z1), py(z1)); c.lineTo(px(x + 8, z1), py(z1)); c.lineTo(px(x + 8, z2), py(z2)); c.lineTo(px(x, z2), py(z2)); c.fill(); }
  if (!w.solid) for (let m = Math.floor(s / 1.8); m * 1.8 < s + 9; m++) { const k = m % 88, z = 1 + m * 1.8 - s + hash(k) * 0.8; if (z < 0.5) continue; c.fillStyle = 'rgba(20,16,14,.28)'; c.beginPath(); c.ellipse(px(-330 + 660 * hash(k, 2), z), py(z), (40 + 50 * hash(k, 3)) / z, 13 / z, 0, 0, 7); c.fill(); }
}
TOWNS[S.gates.length] = TOWNS[0]; // round again
const NEXT = S.taps.filter((p) => p.t < 4).map((p) => ({ ...p, t: p.t + S.LOOP, end: p.end + S.LOOP }));
const props = []; { let i = 0; for (let d = 0; d < S.LOOP * V; d += 1.25, i++) { const tm = d / V, side = i % 2 ? 1 : -1; if (d < 0.9 || S.gates.some((g) => Math.abs(g * V - d) < 0.9)) continue; const w = worldAt(tm); props.push({ d, side, w, n: TOWNS[w].props[(i + (side > 0 ? 3 : 0) >> 1) % TOWNS[w].props.length], x: side * (790 + 70 * hash(i, 4)) }); } for (const tm of []) props.push({ d: tm * V, side: 1, w: worldAt(tm), n: 'npost', x: 640 }); for (const p of props.filter((q) => q.d < 16)) props.push({ ...p, d: p.d + S.LOOP * V, w: S.gates.length }); props.sort((a, b) => b.d - a.d); }
function scenery(c, t, pick) { const s = scroll(t); for (const p of props) { const z = 1 + p.d - s; if (z > 12 || z < 0.42 || !pick(p)) continue; c.globalAlpha = clamp((12 - z) / 2); put(c, p.n, px(p.x, z), py(z) + 8, 1.05 / z); } c.globalAlpha = 1; }
// Worlds change under an overhead road sign on a steel bridge.
function gatePath(z) { const p = new Path2D(), w = 500 / z, y = py(z); p.rect(540 - w, y - 850 / z, 2 * w, 850 / z); return p; }
function gateFrame(c, z, w) { at(c, 540, py(z), 0, 1 / z, 1 / z, () => { for (const k of [-1, 1]) { rr(c, k * 530 - 32, -1010, 64, 1010, 3, '#3d4a3f', { sh: 8 }); for (let y = -900; y < -40; y += 120) strip(c, seg([k * 530 - 22, y], [k * 530 + 22, y + 60]), '#2b352d', 7, { sh: 0 }); } rr(c, -590, -1010, 1180, 158, 3, '#3d4a3f', { sh: 8 }); for (let x = -560; x < 560; x += 80) strip(c, seg([x, -1000], [x + 40, -862], [x + 80, -1000]), '#2b352d', 7, { sh: 0 }); rr(c, -350, -1040, 700, 218, 16, CITY.green, { sh: 9 }); c.strokeStyle = CITY.cream; c.lineWidth = 8; c.beginPath(); c.roundRect(-334, -1024, 668, 186, 12); c.stroke(); if (w.sub) { // a bigger welcome, in the colours of the flag
    rr(c, -470, -1120, 940, 300, 16, CITY.green, { sh: 9 }); c.fillStyle = '#f6ecd6'; c.fillRect(-160, -1116, 320, 292); c.fillStyle = CITY.red; c.fillRect(160, -1116, 306, 292); c.strokeStyle = INK; c.lineWidth = 8; c.strokeRect(-470, -1120, 940, 300); at(c, 0, -966, 0, 1, 1, () => shout(c, w.name, 176, '#f6ecd6')); rr(c, -440, -922, 880, 86, 6, '#17121f', { sh: 6 }); sign(c, w.sub, 0, -857, 66, { color: CITY.yellow }); } else sign(c, w.name, 0, -898, 98); }); }
// Where a trail is at time u, in lanes (-1 left, 0 out, 1 right).
const laneAt = (p, u) => { const k = p.keys; if (u <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (u <= k[i][0]) { const q = (u - k[i - 1][0]) / (k[i][0] - k[i - 1][0]); return lerp(k[i - 1][1], k[i][1], q * q * (3 - 2 * q)); } return k.at(-1)[1]; };
const GOO = { salsa: ['#c9281d', '#ef6a55'], cheese: ['#f2a81d', '#ffd766'], guac: ['#6f9a35', '#a9cf63'], cream: ['#fbf6ea', '#ffffff'] };
// A barrier across the whole track: shut eyes, hazard stripes and plain words, so nobody misses it.
function barrier(c, z, t) { at(c, 540, py(z), 0, 1 / z, 1 / z, () => {
  for (const k of [-1, 1]) rr(c, k * 380 - 15, -150, 30, 170, 3, '#8a8f94', { sh: 6 }); rr(c, -424, -330, 848, 250, 8, '#17121f', { sh: 9 });
  c.save(); c.beginPath(); c.rect(-418, -118, 836, 34); c.rect(-418, -326, 836, 34); c.clip(); c.fillStyle = CITY.yellow; c.fillRect(-424, -330, 848, 250); c.fillStyle = INK; for (let x = -480; x < 480; x += 70) { c.beginPath(); c.moveTo(x, -80); c.lineTo(x + 35, -80); c.lineTo(x + 285, -330); c.lineTo(x + 250, -330); c.fill(); } c.restore();
  sign(c, 'CLOSE YOUR EYES', 0, -166, 92, { color: CITY.yellow }); const b = 1 + 0.08 * Math.sin(t * 14); for (const k of [-1, 1]) at(c, k * 74, -374, 0, b, b, () => { strip(c, curve([-48, -14], [0, 34], [48, -14]), '#fffaf0', 15, { sh: 6 }); for (const q of [-26, 0, 26]) strip(c, seg([q, 10 - Math.abs(q) * 0.3], [q * 1.3, 32]), '#fffaf0', 9, { sh: 5 }); }); }); }
function trail(c, p, t) {
  const z0 = zAt(p.t, t), z9 = zAt(p.end, t); if (z9 < 1) { c.globalAlpha = 1; return; } const a = Math.max(z0, 1), e = Math.min(z9, 11), n = Math.max(6, Math.ceil((e - a) * 9)), X = (z) => 268 * laneAt(p, t + (z - 1) / V), [col, hi] = GOO[p.trail];
  const band = (w, f, off = 0) => { c.fillStyle = f; c.beginPath(); for (let i = 0; i <= n; i++) { const z = lerp(a, e, i / n); c[i ? 'lineTo' : 'moveTo'](px(X(z) + off - w, z), py(z)); } for (let i = n; i >= 0; i--) { const z = lerp(a, e, i / n); c.lineTo(px(X(z) + off + w, z), py(z)); } c.closePath(); c.fill(); };
  c.globalAlpha = clamp((11 - a) / 1.6);
  if (p.blind) { // the dark stretch of road you cross with your eyes shut
    c.fillStyle = 'rgba(12,8,20,.86)'; c.beginPath(); c.moveTo(px(-414, a), py(a)); c.lineTo(px(414, a), py(a)); c.lineTo(px(414, e), py(e)); c.lineTo(px(-414, e), py(e)); c.fill(); }
  band(72, INK); band(63, col); band(9, hi, -36);
  // arrows along the trail point to where it is going
  const s = scroll(t); for (let k = Math.ceil((s + a - 1) / 0.62); k * 0.62 < s + e - 1; k++) { const z = 1 + k * 0.62 - s; if (z < a || z > e - 0.1) continue; const dx = X(Math.min(e, z + 0.2)) - X(z), sh = p.slide && Math.abs(dx) > 4 ? Math.sign(dx) : 0; at(c, px(X(z) + 8, z), py(z), 0, 1 / z, 0.55 / z, () => { c.strokeStyle = p.trail === 'cream' ? '#c9281d' : CITY.cream; c.lineWidth = 15; c.lineCap = c.lineJoin = 'round'; c.beginPath(); if (sh) { c.moveTo(-sh * 16, -32); c.lineTo(sh * 20, 0); c.lineTo(-sh * 16, 32); } else { c.moveTo(-26, 12); c.lineTo(0, -18); c.lineTo(26, 12); } c.stroke(); }); }
  if (z9 < 11) put(c, p.food, px(X(z9), z9), py(z9) + 10 / z9, 0.95 / z9); // the prize at the end
  if (p.blind) { if (t < p.t + 0.12) barrier(c, Math.max(1, z0), t); } else if (t < p.t + 0.25) { const z = Math.max(1, z0), w = p.slide ? 'SLIDE' : 'HOLD'; at(c, px(X(z), z), py(z), 0, 1 / z, 1 / z, () => { c.fillStyle = LC[p.lane]; c.beginPath(); c.roundRect(-126, -62, 252, 78, 6); c.fill(); c.strokeStyle = INK; c.lineWidth = 6; c.stroke(); text(c, w, 0, 2, 66, { font: 'Sign', color: CITY.cream }); }); }
  c.globalAlpha = 1;
}
function tile(c, p, t) {
  const z = zAt(p.t, t); if (z > 11) return; const s = 1 / z, col = LC[p.lane]; c.globalAlpha = clamp((11 - z) / 1.6);
  if (p.hold) return trail(c, p, t);
  if (t >= p.t) { c.globalAlpha = 1; return; }
  at(c, px(LX[p.lane], z), py(z), 0, s, s, () => { c.fillStyle = 'rgba(0,0,0,.4)'; c.fillRect(-116, 8, 240, 20); c.fillStyle = col; c.beginPath(); c.moveTo(-98, -92); c.lineTo(98, -92); c.lineTo(118, 0); c.lineTo(-118, 0); c.closePath(); c.fill(); c.fillStyle = 'rgba(255,255,255,.18)'; c.fill(); const o = SPR[p.food], k = 0.95; c.drawImage(o, (-o.width * k) / 2, (p.nope ? -84 : -44) - o.height * k, o.width * k, o.height * k);
    if (p.nope) { const oc = Array.from({ length: 8 }, (_, k) => [Math.cos((k + 0.5) * Math.PI / 4) * 118, -30 + Math.sin((k + 0.5) * Math.PI / 4) * 78]); poly(c, oc, CITY.red, { sh: 7 }); poly(c, oc.map(([x, y]) => [x * 0.9, -30 + (y + 30) * 0.88]), CITY.red, { sh: 0, edge: 0 }); c.strokeStyle = CITY.cream; c.lineWidth = 5; c.beginPath(); oc.forEach(([x, y], k) => c[k ? 'lineTo' : 'moveTo'](x * 0.9, -30 + (y + 30) * 0.88)); c.closePath(); c.stroke(); }
    else { c.fillStyle = col; c.beginPath(); c.roundRect(-120, -62, 240, 78, 6); c.fill(); c.strokeStyle = INK; c.lineWidth = 6; c.stroke(); } text(c, LN[p.lane], 0, p.nope ? -8 : 2, p.nope ? 62 : 66, { font: 'Sign', color: CITY.cream }); }); c.globalAlpha = 1;
}
/* tongue: shoots out, sticks to the food, pulls it in, then he chews. DON'T signs keep his mouth shut. */
const tipAt = (x) => [540 + 254 * x, HIT + 20 * Math.abs(x)], TIP = { L: tipAt(-1), R: tipAt(1), O: tipAt(0) }, IN = [540, MOUTH[1] + 20];
// Nothing to eat? Then the tongue hangs out and wags.
const wag = (t) => [540 + 205 * Math.sin(t * WAG), MOUTH[1] + 290 - 70 * Math.pow(Math.sin(t * WAG), 2)];
function act(t) {
  const T = S.taps; let i = -1; while (i + 1 < T.length && T[i + 1].t <= t) i++; const a = T[i], b = T[i + 1], go = 0.15, back = 0.2, W = wag(t), A = { tip: W, out: 1, wag: 1, chew: 0, open: 0.6, food: null, foodK: 1, nope: 0, zoom: 0 };
  if (i < 0) { // the opening riff: wag, one enormous lick round his own face, wag
    const u = t / S.B, m = clamp((u - 1.7) / 2), th = Math.PI / 2 + 2 * Math.PI * ease.io(m); if (m > 0 && m < 1) { A.tip = [540 + 330 * Math.cos(th), 1415 + 400 * Math.sin(th)]; A.wag = 0; } }
  if (a && !a.nope) { const e = a.end + 0.05, from = a.hold ? tipAt(laneAt(a, Math.min(t, a.end))) : TIP[a.lane]; if (t <= e) return { ...A, wag: 0, tip: from, food: a.hold && t < a.end ? null : a.food, foodK: 0.9, zoom: a.hold ? clamp((t - a.t) / 0.3) : 0 };
    const u = clamp((t - e) / back); if (u < 1) { const v = ease.in(u); return { ...A, wag: 0, tip: [lerp(from[0], IN[0], v), lerp(from[1], IN[1], v)], food: a.food, foodK: lerp(0.9, 0.42, v), zoom: a.hold ? 1 - u : 0 }; }
    const q = t - e - back; if (q < 0.17) { A.out = 0; A.wag = 0; A.chew = 1; A.open = 0.06 + 0.12 * Math.abs(Math.sin(t * 15)); A.tip = IN; } else { const v = ease.out(clamp((q - 0.17) / 0.1)); A.wag = v >= 1 ? 1 : 0; A.tip = [lerp(IN[0], W[0], v), lerp(IN[1], W[1], v)]; } }
  const hush = (a?.nope && t < a.t + 0.4) || (b?.nope && t > b.t - 0.5); if (hush) { A.nope = 1; A.out = 0; A.wag = 0; A.open = 0; A.chew = 0; }
  if (b && !b.nope && t > b.t - go) { const u = ease.out3(clamp((t - b.t + go) / (go - 0.015))), q = TIP[b.lane], s = A.out ? A.tip : IN; A.tip = [lerp(s[0], q[0], u), lerp(s[1], q[1], u)]; A.out = 1; A.wag = 0; A.chew = 0; A.nope = 0; A.open = 0.6; }
  return A;
}
/* a mouse with an umbrella keeps turning up */
const MICE = [[3.5, 950, 800, 0.5], [S.gates[0] + 0.7, 945, 850, 0.64], [S.gates[1] + 0.7, 940, 880, 0.74]];
function bystander(c, t) { let g = null, i = 0; for (; i < MICE.length && t >= MICE[i][0]; i++) g = MICE[i]; if (!g) return; const u = clamp((t - g[0]) / 0.45), hop = Math.abs(Math.sin(beatAt(t) * Math.PI)) * 14 * g[3], aw = S.gates.find((q) => q > g[0] && t > q - 0.5 && t < q), dx = aw ? 420 * ease.in(clamp((t - aw + 0.5) / 0.5)) : S.gates.some((q) => q > g[0] && t >= q) ? 900 : 0; mouse(c, g[1] + (1 - ease.back(u)) * 300 + dx, g[2] - hop, g[3], t, S.taps.some((p) => p.nope && Math.abs(t - p.t) < 0.5)); }
/* it's raining tacos: every one falls a whole number of times per loop */
const DROPS = Array.from({ length: 34 }, (_, i) => ({ x: hash(i * 3.7, 11.3), v: Math.round((0.38 + 0.5 * hash(i, 2)) * S.LOOP) / S.LOOP, p: hash(i * 5.1, 4.7), s: 0.26 + 0.44 * hash(i, 4) ** 2, r: Math.round((hash(i, 5) - 0.5) * 0.9 * S.LOOP) / S.LOOP, food: ['taco', 'taco', 'taco', 'shell', 'chilli', 'cheese', 'lettuce'][i % 7] })).sort((a, b) => a.s - b.s);
function rain(c, t, amt) { DROPS.forEach((d, i) => { if (hash(i, 9) > amt) return; const u = (d.p + t * d.v) % 1, x = -60 + 1200 * d.x, y = -120 + 1320 * u; for (const k of [0, 1]) strip(c, seg([x - 20 + k * 40, y - 90 * d.s - 90], [x - 20 + k * 40, y - 90 * d.s - 30]), 'rgba(255,250,235,.45)', 5, { sh: 0 }); at(c, x, y, (d.p + t * d.r) * TAU, d.s * 1.5, d.s * 1.5, () => put(c, d.food, 0, 80, 1)); }); }
const FUN = { L: ['CRUNCH!', 'YUM!'], R: ['MLEM!', 'NOM!'], O: ['BLEP!', 'MLEM!'] };
function frame(c, t) {
  const wi = worldAt(t), w = TOWNS[wi], gi = S.gates.findIndex((g) => g >= t), gz = gi >= 0 ? zAt(S.gates[gi], t) : 99, has = gz < 10, nx = TOWNS[wi + 1], after = t >= END, g = { L: 0, O: 0, R: 0 };
  for (const p of S.taps) if (!p.nope && t >= p.t) { const k = p.hold ? 'LOR'[Math.round(laneAt(p, t)) + 1] : p.lane; g[k] = Math.max(g[k], t < p.end ? 1 : Math.exp(-(t - p.end) * 7)); }
  c.setTransform(1, 0, 0, 1, 0, 0); groundAndSky(c, w, t); if (has) { c.save(); c.clip(gatePath(gz)); groundAndSky(c, nx, t); scenery(c, t, (p) => p.w === wi + 1); c.restore(); }
  rain(c, t, w.rain); road(c, w, t, g); scenery(c, t, (p) => p.w === wi && (!has || p.d < S.gates[gi] * V));
  for (const k of 'LOR') at(c, px(LX[k], 1), HIT, 0, 1, 1, () => { const q = new Path2D('M-102-84H102L126 20H-126Z'); c.globalAlpha = 0.25 + 0.65 * g[k]; c.fillStyle = LC[k]; c.fill(q); c.globalAlpha = 1; c.strokeStyle = INK; c.lineWidth = 15; c.lineJoin = 'round'; c.stroke(q); c.strokeStyle = CITY.cream; c.lineWidth = 8; c.stroke(q); });
  let drawn = !has; for (const p of [...S.taps, ...NEXT].filter((q) => zAt(q.t, t) < 11 && t < q.end + 0.01).reverse()) { if (!drawn && zAt(p.t, t) < gz) { gateFrame(c, gz, nx); drawn = true; } tile(c, p, t); } if (!drawn) gateFrame(c, gz, nx);
  bystander(c, t);
  // "close your eyes": lights out
  const di = S.darks.findIndex(([a, b]) => t >= a && t < b + 0.6), D = S.darks[di] || [1e9, 1e9], last = di === S.darks.length - 1, dark = clamp((t - D[0]) / 0.12) * clamp((D[1] - t) / (last ? 0.001 : 0.12));
  const sg = S.signs.filter((q) => t >= q[0]).at(-1); mascot(c, 158, 946, t * SWAY, beatAt(t), { text: sg[1], ad: sg[2] === 1, plain: true, u: sg[0] ? ease.back(clamp((t - sg[0]) / 0.3)) : 1 }, /(😭|\?)/.test(sg[1]));
  const a = act(t); const near = 1 - ease.io(clamp((t - 2.6 * S.B) / (1.9 * S.B))); // he starts far too close to the camera
  c.save(); c.translate(540, 1500); c.scale(1 + 0.42 * near, 1 + 0.42 * near); c.translate(-540, -1500 - 60 * near); cat(c, a.tip[0], a.tip[1], { ...a, t, beat: beatAt(t), shut: dark > 0.5 }); c.restore();
  for (const [b, x, y, k] of [[0.15, 250, 760, -0.14], [1, 800, 690, 0.1], [2, 300, 640, -0.08], [3, 760, 760, 0.12]]) { const d = t - b * S.B; if (d > 0 && d < 0.55) { const s = ease.back(clamp(d / 0.14)); c.globalAlpha = clamp((0.55 - d) / 0.15); at(c, x, y - 40 * d, k, s, s, () => shout(c, b === 2 ? 'BLEEEH' : 'MLEM', b === 2 ? 130 : 108, [CITY.yellow, '#ff8a70', '#9cc8e0', CITY.yellow][Math.floor(b)])); c.globalAlpha = 1; } }
  S.taps.forEach((p, i) => { const d = t - p.t; if (d < 0 || d > 2.5) return; const [x] = TIP[p.lane] || TIP.O, y = HIT;
    if (p.nope) { if (d < 0.7) { const k = ease.back(clamp(d / 0.16)); c.globalAlpha = clamp((0.7 - d) / 0.2); at(c, 540, 850 - d * 40, -0.05, k, k, () => shout(c, 'NO CUCUMBERS!', 88, '#f6ecd6')); c.globalAlpha = 1; } return; }
    if (p.hold && t < p.end) { const [hx, hy] = tipAt(laneAt(p, t)); for (let k = 0; k < 8; k++) { const u = (t * 3 + k / 8) % 1, a = k * 0.8 + 3.3; c.globalAlpha = 1 - u; c.fillStyle = GOO[p.trail][k % 2]; c.beginPath(); c.arc(hx + Math.cos(a) * u * 150, hy - 30 - Math.abs(Math.sin(a)) * u * 120, 11, 0, 7); c.fill(); } c.globalAlpha = 1; }
    if (!p.hold && d < 0.42) { const u = d / 0.42; for (let k = 0; k < 10; k++) { const a = Math.PI + ((k + 0.5) / 10) * Math.PI, r = 60 + 170 * ease.out(u); c.globalAlpha = 1 - u; c.fillStyle = ['#f2c230', '#d98a32', LC[p.lane]][k % 3]; c.beginPath(); c.arc(x + Math.cos(a) * r, y - 30 + Math.sin(a) * r * 0.8 + u * u * 100, 13 * (1 - u * 0.5), 0, 7); c.fill(); } c.globalAlpha = 1; }
    if ((p.hold || i % 4 === 2) && d < 0.6) { const k = ease.back(clamp(d / 0.16)); c.globalAlpha = clamp((0.6 - d) / 0.2); at(c, lerp(x, 560, 0.55), 850 - d * 50, (x - 540) * 0.0004, k, k, () => shout(c, p.hold ? (p.slide ? 'SLIIIDE!' : 'HOOOLD…') : FUN[p.lane][(i >> 2) % 2], 88, { L: '#9cc8e0', O: '#f2b81f', R: '#ff8a70' }[p.lane])); c.globalAlpha = 1; } });
  if (dark > 0) { c.fillStyle = `rgba(14,10,16,${(last ? 0.93 : 0.8) * dark})`; c.fillRect(0, 0, W, H); c.globalAlpha = dark; at(c, 540, MOUTH[1] + Math.abs(Math.sin(beatAt(t) * Math.PI)) * 10, 0.045 * Math.sin(beatAt(t) * Math.PI), 1.62, 1.62, () => { if (!(last && t > D[0] + 1)) for (const k of [-1, 1]) strip(c, curve([k * 58, -115], [k * 104, -155], [k * 146, -133]), '#f2e27a', 9, { sh: 0 }); }); if (last && t > D[0] + 1) { const s = 1; for (const k of [-1, 1]) at(c, 540 + k * 162, 1348, 0, s, s * (0.35 + 0.65 * clamp((t - D[0] - 1) / 0.8)), () => { ell(c, 0, 0, 52, 52, '#f2e27a', { sh: 0, edge: 0, grain: false }); ell(c, 0, 0, 30, 34, '#0e0a10', { sh: 0, edge: 0, grain: false }); }); } if (last && t > D[0] + 1) at(c, 540, 830, 0, 1, 1, () => text(c, 'keep them closed' + '.'.repeat(1 + (Math.floor((t - D[0]) * 3) % 3)), -330, 0, 84, { font: 'Mark', color: '#f6ecd6', align: 'left' })); else { at(c, 540, 800, -0.03, 1, 1, () => shout(c, 'CLOSE YOUR EYES', 104, '#f6ecd6')); at(c, 540, 930, -0.03, 1, 1, () => shout(c, last ? 'no peeking…' : 'and HOLD…', 84, CITY.yellow)); } c.globalAlpha = 1; }
  { const d = t - S.gates[0]; if (d > 0 && d < 1.5) { const k = ease.back(clamp(d / 0.2)); c.globalAlpha = clamp((1.5 - d) / 0.25); at(c, 540, 640, -0.04, k, k, () => { const L = [...'MEXICO!'], w = [-318, -206, -112, -22, 62, 176, 290], col = ['#3fae6b', '#3fae6b', '#f6ecd6', '#f6ecd6', '#f6ecd6', '#ef5a48', '#ef5a48']; L.forEach((q, i) => at(c, w[i], -14 * Math.abs(Math.sin(t * 9 + i * 0.7)), 0, 1, 1, () => shout(c, q, 178, col[i]))); rr(c, -372, 44, 744, 92, 8, '#17121f', { sh: 8 }); sign(c, 'BIRTHPLACE OF THE TACO', 0, 110, 58, { color: CITY.yellow }); }); c.globalAlpha = 1; } }
  { const d = t - D[1]; if (d > 0 && d < 0.6 && !last) { const k = ease.back(clamp(d / 0.16)); c.globalAlpha = clamp((0.6 - d) / 0.2); at(c, 540, 850 - d * 40, -0.03, k, k, () => shout(c, 'OPEN!', 130, CITY.yellow)); c.globalAlpha = 1; } }
  const hit = S.taps.filter((p) => !p.nope && t >= p.t), n = hit.length, bump = n ? Math.exp(-(t - hit[n - 1].t) * 12) : 0;
  const board = (w, y, h, col) => { rr(c, 540 - w / 2, y, w, h, 14, col, { sh: 9, amp: 0.6 }); c.strokeStyle = CITY.cream; c.lineWidth = 6; c.beginPath(); c.roundRect(540 - w / 2 + 13, y + 13, w - 26, h - 26, 8); c.stroke(); };
  // Everything starts below y = 270, clear of Instagram's back arrow and top bar.
  { board(880, 270, 130, CITY.green); sign(c, 'Move your TONGUE 👅', 540, 360, 70); { c.fillStyle = INK; c.fillRect(124, 412, 700, 20); c.fillStyle = CITY.cream; c.fillRect(128, 416, 692, 12); c.fillStyle = CITY.red; c.fillRect(128, 416, 692 * clamp(t / END), 12); at(c, 906, 456, -0.04, 1 + bump * 0.25, 1 + bump * 0.25, () => shout(c, `${n}x`, 58, CITY.yellow)); } }
  // newsprint grain that jumps about eight times a second, like a hand-printed film
  const gk = Math.floor(t * 8); c.save(); c.globalAlpha = 0.38; c.translate(-hash(gk, 1) * 512, -hash(gk, 2) * 512); c.fillStyle = grainPat; c.fillRect(0, 0, W + 512, H + 512); c.restore();
}
window.BOOT = (async () => { try {
  const f = (n, file, o) => new FontFace(n, `url(/public/fonts/${file})`, o).load().then((q) => document.fonts.add(q));
  const g = (n, file) => new FontFace(n, `url(../tongue-drive-thru-reel/assets/${file})`).load().then((q) => document.fonts.add(q));
  await Promise.all([g('Fell', 'permanent-marker-latin-400-normal.woff2'), g('Sign', 'overpass-latin-900-normal.woff2'), g('Mark', 'permanent-marker-latin-400-normal.woff2'), f('Cour', 'courier-prime-700-latin.woff2')]);
  initTextures(ctx); makeFood(); makeScenery(); makeMenu(); makeStreet(); makeTacos(); makeTowns(); frame(ctx, 0);
} catch (e) { window.ERR = e.stack; } })();
window.renderAt = async (t, type = 'image/jpeg') => { frame(ctx, t); return cv.toDataURL(type, 0.95).split(',')[1]; };
