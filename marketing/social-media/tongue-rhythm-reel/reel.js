// The reel: a road of food sliding towards a tongue. Everything is a pure function of time.
const V = 3.3, HIT = 1196, K = HIT - HZ, LX = { L: -268, O: 0, R: 268 }, LC = { L: '#2f7f86', O: '#d59a22', R: '#c24330' }, LN = { L: 'LEFT', O: 'OUT', R: 'RIGHT' };
const px = (X, z) => 540 + X / z, py = (z) => HZ + K / z, [G1, G2, G3] = S.gates;
const scroll = (t) => (t < S.steal ? t : S.steal + (1 - Math.exp(-(t - S.steal) * 2.6)) / 2.6) * V; // the road coasts to a stop
const zAt = (te, t) => 1 + te * V - scroll(t);
const worldAt = (t) => (t < G1 ? 0 : t < G2 ? 1 : t < G3 ? 2 : 3);
const beatAt = (t) => (t < G1 ? (t - S.t1) / S.b1 : t < G2 ? (t - S.t2) / S.u2 / 2 : t < G3 ? (t - S.t3) / S.b3 : t < S.beat4(16) ? (t - S.t4) / 0.38 : 16 + (t - S.beat4(16)) / 0.325);
const cv = document.getElementById('cv'), ctx = cv.getContext('2d');

function groundAndSky(c, w, t) {
  c.drawImage(w.back, 0, 0); const s = scroll(t), B = 0.55, y0 = HZ;
  c.fillStyle = w.ground[0]; c.fillRect(0, y0, W, H - y0); c.fillStyle = w.ground[1];
  for (let k = Math.ceil((s + 0.4) / B); k * B < s + 14; k++) if (k % 2) { const a = py(k * B - s), b = py(Math.max(0.3, k * B - B - s)); c.fillRect(0, a, W, b - a); }
  c.fillStyle = grainPat; c.fillRect(0, y0, W, H - y0);
  const h = c.createLinearGradient(0, HZ, 0, HZ + 120); h.addColorStop(0, w.night ? 'rgba(127,99,150,.9)' : 'rgba(255,240,210,.75)'); h.addColorStop(1, 'rgba(255,240,210,0)'); c.fillStyle = h; c.fillRect(0, HZ, W, 120);
}
function road(c, w, t, glow) {
  const far = 13, near = 0.42, quad = (x0, x1, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(px(x0, far), py(far)); c.lineTo(px(x1, far), py(far)); c.lineTo(px(x1, near), py(near)); c.lineTo(px(x0, near), py(near)); c.closePath(); c.fill(); };
  quad(-430, 430, C.paper2); quad(-408, 408, w.road);
  for (const k of 'LOR') if (glow[k] > 0.01) { c.globalAlpha = glow[k] * 0.55; quad(LX[k] - 132, LX[k] + 132, LC[k]); c.globalAlpha = 1; }
  for (const x of [-136, 132]) quad(x, x + 4, 'rgba(255,246,225,.45)');
  c.save(); c.beginPath(); c.moveTo(px(-408, far), py(far)); c.lineTo(px(408, far), py(far)); c.lineTo(px(408, near), py(near)); c.lineTo(px(-408, near), py(near)); c.clip(); c.fillStyle = grainPat; c.fillRect(0, HZ, W, H); c.restore();
}
// Roadside things: placed by distance, so each belongs to the world you will be in when it passes.
const props = []; { let i = 0; for (let d = -2; d < (S.steal + 5) * V; d += 1.15, i++) { const side = i % 2 ? 1 : -1, tm = d / V, w = WORLDS[worldAt(tm)], near = S.gates.some((g) => Math.abs(g * V - d) < 0.9); if (near) continue; props.push({ d, side, w: worldAt(tm), n: w.props[(i >> 1) % 4], x: side * (700 + 90 * hash(i, 4)) }); }
  for (const tm of [5.2, 16.2, 25.4, 36]) props.push({ d: tm * V, side: 1, w: worldAt(tm), n: 'post', x: 590 }); props.sort((a, b) => b.d - a.d); }
function scenery(c, t, pick) { const s = scroll(t); for (const p of props) { const z = 1 + p.d - s; if (z > 12 || z < 0.42 || !pick(p)) continue; c.globalAlpha = clamp((12 - z) / 2); put(c, p.n, px(p.x, z), py(z) + 8, 1.02 / z, p.n === 'post' ? 1 : p.side); } c.globalAlpha = 1; }

function gatePath(z) { const p = new Path2D(), r = 480 / z, x = 540, y = py(z), h = 560 / z; p.moveTo(x - r, y); p.lineTo(x - r, y - h); p.arc(x, y - h, r, Math.PI, 0); p.lineTo(x + r, y); return p; }
function gateFrame(c, z, w) { const p = gatePath(z); c.save(); c.lineCap = 'butt'; c.shadowColor = 'rgba(40,22,8,.5)'; c.shadowBlur = 18 / z; c.strokeStyle = C.paper; c.lineWidth = 78 / z; c.stroke(p); c.shadowColor = 'transparent'; c.strokeStyle = w.col; c.lineWidth = 54 / z; c.stroke(p); c.strokeStyle = 'rgba(255,248,226,.9)'; c.lineWidth = 5 / z; c.setLineDash([26 / z, 18 / z]); c.stroke(p); c.restore();
  at(c, 540, py(z) - 1030 / z, 0, 1 / z, 1 / z, () => { rr(c, -230, -66, 460, 132, 12, C.paper, { sh: 8 }); text(c, w.name, 0, 36, 104, { color: w.col, bold: 2 }); }); }

function tile(c, p, t) {
  const z = zAt(p.t, t); if (z > 11) return; const s = 1 / z, x = px(LX[p.lane], z), col = LC[p.lane];
  c.globalAlpha = clamp((11 - z) / 1.6);
  if (p.hold) { const z2 = zAt(p.end, t); if (z2 < 1) { c.globalAlpha = 1; return; } const a = Math.max(z, 1), e = Math.min(z2, 11), X = LX[p.lane], q = (w, f) => { c.fillStyle = f; c.beginPath(); c.moveTo(px(X - w, a), py(a)); c.lineTo(px(X + w, a), py(a)); c.lineTo(px(X + w, e), py(e)); c.lineTo(px(X - w, e), py(e)); c.closePath(); c.fill(); };
    q(112, col); q(92, '#f6e3b0'); c.lineCap = 'round'; for (const k of [-68, -41, -14, 14, 41, 68]) { c.strokeStyle = k % 3 ? 'rgba(190,130,50,.75)' : 'rgba(214,160,80,.8)'; c.beginPath(); for (let i = 0; i <= 40; i++) { const zz = lerp(a, e, i / 40), xx = px(X + k + 11 * Math.sin((zz + scroll(t)) * 9 + k), zz); i ? c.lineTo(xx, py(zz)) : c.moveTo(xx, py(zz)); } c.lineWidth = 9 / Math.sqrt(a * e); c.stroke(); }
    const zl = Math.max(a + 0.02, Math.min(z + 0.12, e)); if (z > 0.98 || z2 > 1.25) at(c, px(X, zl), py(zl) - 14 / zl, 0, 1 / zl, 0.72 / zl, () => { rr(c, -116, -48, 232, 96, 12, col, { sh: 6 }); text(c, 'HOLD', 0, 27, 78, { color: C.white, bold: 3 }); }); c.globalAlpha = 1; return; }
  if (t >= p.t) { c.globalAlpha = 1; return; }
  const y = py(z);
  at(c, x, y, 0, s, s, () => {
    c.fillStyle = 'rgba(30,16,8,.35)'; c.fillRect(-116, 8, 240, 20); c.fillStyle = col; c.beginPath(); c.moveTo(-98, -92); c.lineTo(98, -92); c.lineTo(118, 0); c.lineTo(-118, 0); c.closePath(); c.fill(); c.fillStyle = 'rgba(255,255,255,.16)'; c.fill();
    const o = SPR[p.food], k = 0.92; c.drawImage(o, (-o.width * k) / 2, -44 - o.height * k, o.width * k, o.height * k);
    c.fillStyle = col; c.beginPath(); c.roundRect(-118, -62, 236, 76, 10); c.fill(); c.strokeStyle = 'rgba(255,250,232,.55)'; c.lineWidth = 3; c.stroke(); text(c, LN[p.lane], 0, 0, 72, { color: C.white, bold: 3.5 }); });
  c.globalAlpha = 1;
}

/* ---------- tongue choreography ---------- */
const REST = [540, 1400], TIP = { L: [px(LX.L, 1) + 14, 1216], R: [px(LX.R, 1) - 14, 1216], O: [540, 1196] };
function tongue(t) {
  const T = S.taps; let i = -1; while (i + 1 < T.length && T[i + 1].t <= t) i++;
  const a = T[i], b = T[i + 1], out = 0.13; let p = REST; if (i < 0 && t < 0.55) return [540 + Math.cos(t * 17) * 190, 1262]; // waggles straight away, as the demonstration
  if (a) { const back = a.end + 0.07; if (t <= back) return TIP[a.lane]; p = TIP[a.lane]; const gap = b ? b.t - back : 1, u = clamp((t - back) / 0.16); const r = gap > 0.34 ? REST : [lerp(TIP[a.lane][0], TIP[b.lane][0], 0.5), 1320]; p = [lerp(p[0], r[0], ease.io(u)), lerp(p[1], r[1], ease.io(u))]; }
  if (b && t > b.t - out) { const u = ease.out3(clamp((t - b.t + out) / (out - 0.015))), q = TIP[b.lane]; p = [lerp(p[0], q[0], u), lerp(p[1], q[1], u) - Math.sin(u * Math.PI) * 14]; }
  if (t > S.steal) { const u = tw(t, S.steal + 0.35, S.steal + 1.1); return [540, lerp(1196, 1452, u)]; }
  return p;
}

/* ---------- seagull ---------- */
const GULL = [[3.4, 985, 800, 0.34, 0], [G1 + 1.2, 980, 850, 0.48, 1], [G2 + 1, 965, 900, 0.62, 2], [G3 + 0.8, 950, 950, 0.78, 3], [S.beat4(14), 925, 985, 0.98, 3]];
function seagull(c, t) {
  const t0 = S.steal;
  if (t > t0 - 0.5) { const A = [925, 985], M = [585, 1220], E = [700, 900]; let x, y, s; if (t < t0) { const u = ease.in(clamp((t - t0 + 0.5) / 0.5)); x = lerp(A[0], M[0] + 150, u); y = lerp(A[1], M[1] + 120, u) - Math.sin(u * Math.PI) * 150; s = lerp(0.98, 1.08, u); } else { const u = ease.out3(clamp((t - t0) / 0.9)); x = lerp(M[0] + 150, E[0], u); y = lerp(M[1] + 120, E[1] + 18 * Math.sin(t * 5), u); s = lerp(1.08, 1.35, u); }
    gull(c, x, y, s, t, { fly: 1, hat: 3, mouth: t < t0 ? 1.4 : 0.3, look: t > t0 + 0.9 ? 0 : -1 }); if (t >= t0 - 0.02) at(c, x - 176 * s, y - 182 * s, 0.35 + 0.08 * Math.sin(t * 9), 1, 1, () => put(c, 'gelato', 0, 96, 0.95)); return; }
  let g = null, i = 0; for (; i < GULL.length && t >= GULL[i][0]; i++) g = GULL[i]; if (!g) return; const u = clamp((t - g[0]) / 0.45), hop = Math.abs(Math.sin(beatAt(t) * Math.PI)) * 12 * g[3];
  const away = S.gates.find((q) => q > g[0] && t > q - 0.5 && t < GULL[i]?.[0]), dx = away ? 420 * ease.in(clamp((t - away + 0.5) / 0.5)) : 0; gull(c, g[1] + (1 - ease.back(u)) * 260 + dx, g[2] - hop, g[3], t, { hat: g[4] });
}

/* ---------- frame ---------- */
const FUN = { L: ['SLURP!', 'YUM!'], R: ['LICK!', 'MMM!'], O: ['BLEH!', 'AHHH!'] };
function frame(c, t) {
  const wi = worldAt(t), w = WORLDS[wi], gi = S.gates.findIndex((g) => g >= t), gz = gi >= 0 ? zAt(S.gates[gi], t) : 99, hasGate = gz < 10, nx = WORLDS[wi + 1];
  const glow = { L: 0, O: 0, R: 0 }; for (const p of S.taps) if (t >= p.t && p !== S.taps.at(-1)) glow[p.lane] = Math.max(glow[p.lane], t < p.end ? 1 : Math.exp(-(t - p.end) * 7));
  c.setTransform(1, 0, 0, 1, 0, 0); groundAndSky(c, w, t);
  if (hasGate) { c.save(); c.clip(gatePath(gz)); groundAndSky(c, nx, t); scenery(c, t, (p) => p.w === wi + 1); c.restore(); }
  road(c, w, t, glow); scenery(c, t, (p) => p.w === wi && (!hasGate || p.d < S.gates[gi] * V));
  // landing pads
  for (const k of 'LOR') { at(c, px(LX[k], 1), HIT, 0, 1, 1, () => { c.beginPath(); c.moveTo(-102, -84); c.lineTo(102, -84); c.lineTo(126, 20); c.lineTo(-126, 20); c.closePath(); c.globalAlpha = 0.28 + 0.6 * glow[k]; c.fillStyle = LC[k]; c.fill(); c.globalAlpha = 0.9; c.strokeStyle = C.white; c.lineWidth = 4 + 6 * glow[k]; c.stroke(); c.globalAlpha = 1; }); }
  let drawn = !hasGate; const vis = S.taps.filter((p) => zAt(p.t, t) < 11 && t < p.end + 0.01).reverse(); for (const p of vis) { if (!drawn && zAt(p.t, t) < gz) { gateFrame(c, gz, nx); drawn = true; } tile(c, p, t); } if (!drawn) gateFrame(c, gz, nx);

  seagullBehind(c, t);
  const sg = S.signs.filter((q) => t >= q[0]).at(-1); mascot(c, 158, 1066, t, beatAt(t), { text: sg[1], ad: sg[2], u: sg[0] ? ease.back(clamp((t - sg[0]) / 0.3)) : 1 }, t > S.steal);

  const heat = clamp(tw(t, G1 + 2, G1 + 7) - tw(t, G2 - 0.2, G2 + 1)), [tx, ty] = tongue(t), after = t > S.steal;
  face(c, tx, ty, { heat, open: after ? lerp(1, 0.5, tw(t, S.steal + 0.35, S.steal + 1.1)) : 1, sad: after ? tw(t, S.steal + 0.4, S.steal + 1) : 0, t });
  if (heat > 0.5) for (let i = 0; i < 6; i++) { const u = (t * 0.9 + i / 6) % 1, x = (i % 2 ? 905 : 175) + 40 * Math.sin(u * 6 + i); c.globalAlpha = 0.5 * Math.sin(u * Math.PI) * heat; c.fillStyle = '#fff6e6'; c.beginPath(); c.arc(x, 1440 - u * 260, 20 + u * 38, 0, 7); c.fill(); c.globalAlpha = 1; }
  // licks: crumbs, a shrinking bite of food and a word
  S.taps.forEach((p, i) => { const d = t - p.t; if (d < 0 || i === S.taps.length - 1) return; const [x, y] = TIP[p.lane];
    if (p.hold && t < p.end) for (let k = 0; k < 7; k++) { const u = (t * 3 + k / 7) % 1, a = k * 0.9 + 3.3; c.globalAlpha = 1 - u; c.fillStyle = '#f6e3b0'; c.beginPath(); c.arc(x + Math.cos(a) * u * 130, y - 30 - Math.abs(Math.sin(a)) * u * 110, 9, 0, 7); c.fill(); c.globalAlpha = 1; }
    if (!p.hold && d < 0.42) { const u = d / 0.42; if (d < 0.14) { const o = SPR[p.food], k = 0.92 * (1 + d * 2); c.globalAlpha = 1 - d / 0.14; c.drawImage(o, x - (o.width * k) / 2, y - 40 - o.height * k, o.width * k, o.height * k); } for (let k = 0; k < 9; k++) { const a = Math.PI + (k + 0.5) / 9 * Math.PI, r = 60 + 150 * ease.out(u); c.globalAlpha = 1 - u; c.fillStyle = [C.mustardHi, C.white, LC[p.lane]][k % 3]; c.beginPath(); c.arc(x + Math.cos(a) * r, y - 30 + Math.sin(a) * r * 0.8 + u * u * 90, 11 * (1 - u * 0.5), 0, 7); c.fill(); } c.globalAlpha = 1; }
    if ((p.hold || i % 4 === 2) && d < 0.6) { const wd = p.hold ? 'HOOOLD…' : FUN[p.lane][(i >> 2) % 2], k = ease.back(clamp(d / 0.16)); c.globalAlpha = clamp((0.6 - d) / 0.2); at(c, lerp(x, 560, 0.55), 960 - d * 50, (x - 540) * 0.0004, k, k, () => { text(c, wd, 0, 0, 96, { color: C.ink, bold: 22 }); text(c, wd, 0, 0, 96, { color: C.white, bold: 3 }); }); c.globalAlpha = 1; } });
  seagull2(c, t);

  // headline, combo and progress, clear of Instagram's top bar
  const n = S.taps.filter((p, i) => t >= p.t && i < S.taps.length - 1).length, last = S.taps[n - 1], bump = last ? Math.exp(-(t - last.t) * 12) : 0, k = after ? pop(t, S.steal + 0.9) : 1;
  if (!after) { rr(c, 90, 210, 900, 120, 10, C.paper, { sh: 10, seed: 3, amp: 3 }); text(c, 'Tap with your TONGUE 👅', 540, 293, 70, { bold: 1.6 }); c.fillStyle = 'rgba(40,26,18,.5)'; c.fillRect(130, 346, 690, 12); c.fillStyle = C.mustardHi; c.fillRect(130, 346, 690 * clamp(t / S.steal), 12); at(c, 898, 372, 0, 1 + bump * 0.3, 1 + bump * 0.3, () => { text(c, `${n}x`, 0, 0, 62, { color: C.ink, bold: 15 }); text(c, `${n}x`, 0, 0, 62, { color: C.mustardHi, bold: 2 }); }); }
  else { const q = tw(t, S.steal, S.steal + 0.15); if (t < S.steal + 0.95) at(c, 540, 300, -0.04, ease.back(q), ease.back(q), () => { text(c, 'STOLEN!', 0, 0, 150, { color: C.ink, bold: 30 }); text(c, 'STOLEN!', 0, 0, 150, { color: '#ff7a5c', bold: 4 }); }); at(c, 540, 330, 0, k, k, () => { rr(c, -440, -124, 880, 236, 12, C.paper, { sh: 12, seed: 4, amp: 3 }); text(c, 'Who won?', 0, -36, 92, { bold: 2 }); text(c, 'Your tongue 👅 or the seagull?', 0, 62, 62, { color: C.tomato, bold: 1.4 }); }); }
  const fl = t >= S.steal ? Math.exp(-(t - S.steal) * 14) * 0.5 : 0; if (fl > 0.01) { c.fillStyle = `rgba(255,248,230,${fl})`; c.fillRect(0, 0, W, H); }
  c.drawImage(postCanvas, 0, 0);
}
const seagullBehind = (c, t) => { if (t <= S.steal - 0.5) seagull(c, t); }, seagull2 = (c, t) => { if (t > S.steal - 0.5) seagull(c, t); };

window.BOOT = (async () => { try {
  const f = (n, file, o) => new FontFace(n, `url(/public/fonts/${file})`, o).load().then((q) => document.fonts.add(q));
  await Promise.all([f('Fell', 'im-fell-english-400-latin.woff2'), f('Fell', 'im-fell-english-400-italic-latin.woff2', { style: 'italic' })]);
  initTextures(ctx); makeFood(); makeScenery(); makeBackdrops(); frame(ctx, 0);
} catch (e) { window.ERR = e.stack; } })();
window.renderAt = async (t, type = 'image/jpeg') => { frame(ctx, t); return cv.toDataURL(type, 0.95).split(',')[1]; };
