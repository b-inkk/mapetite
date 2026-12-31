// Draws the frame at time t. Characters move on twos (15 poses a second) like cut-out stop motion; the camera is smooth.
const EV = S.ev, SC = S.scenes;
const smile = (o = 0, w = 58, c = 0.9) => ({ w, o, c }), flat = { w: 42, o: 0, c: 0 }, frown = (o = 0, w = 50) => ({ w, o, c: -0.8 });
const blink = (t, seed, eo = 1) => { const q = ((t + seed * 0.77) % 2.6); return q < 0.1 ? 0 : eo; };
const jit = (t, seed, a = 0.012) => (hash(Math.floor(t * 7.5), seed) - 0.5) * a;
const cam = (c, x, y, z, rot, fn) => { c.save(); c.translate(W / 2, 800); c.rotate(rot || 0); c.scale(z, z); c.translate(-x, -y); fn(); c.restore(); };
const bg = (c, col) => { c.fillStyle = col; c.fillRect(-600, -600, W + 1200, H + 1200); c.fillStyle = grainPat; c.fillRect(-600, -600, W + 1200, H + 1200); };
const rays = (c, x, y, n, col, spin = 0) => { c.save(); c.translate(x, y); c.rotate(spin); c.fillStyle = col; for (let i = 0; i < n; i++) { c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 1900, (i / n) * TAU, ((i + 0.5) / n) * TAU); c.fill(); } c.restore(); };

/* ---------- sets ---------- */
function kitchenWall(c, t, { board = false, lamp = true } = {}) {
  bg(c, C.mint);
  c.strokeStyle = 'rgba(63,116,115,.22)'; c.lineWidth = 3; for (let y = 520; y < 1140; y += 62) { c.beginPath(); c.moveTo(-300, y); c.lineTo(1380, y); c.stroke(); for (let x = -300 + ((y / 62) % 2 | 0) * 62; x < 1380; x += 124) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 62); c.stroke(); } }
  rr(c, -320, 500, 1720, 26, 4, C.teal, { sh: 6 });
  // shelf
  rr(c, -320, 392, 1720, 30, 4, '#9a6a42', { sh: 14 });
  const jars = [[-40, 84, C.tomatoHi], [70, 104, C.mustardHi], [180, 76, C.olive], [880, 104, C.plum], [990, 80, C.mustardHi], [1096, 96, C.tomatoHi]];
  for (const [x, h, col] of jars) { rr(c, x - 38, 392 - h, 76, h, 14, col, { sh: 7, seed: x }); rr(c, x - 32, 392 - h - 20, 64, 26, 6, C.ink2, { sh: 4, seed: x + 1 }); rr(c, x - 28, 392 - h * 0.66, 56, h * 0.36, 4, C.paper, { sh: 0, seed: x + 2 }); }
}
function counter(c, y = 1110) {
  rr(c, -320, y + 40, 1720, 1200, 4, C.tomato, { sh: 18 });
  for (let x = -260; x < 1360; x += 170) rr(c, x, y + 96, 118, 800, 16, '#a23d28', { sh: 0, seed: x });
  rr(c, -320, y, 1720, 62, 8, C.paper2, { sh: 14, seed: 4 }); rr(c, -320, y + 50, 1720, 14, 2, C.mustard, { sh: 0 });
}
const kitchen = (c, t, z, x, mid, front) => cam(c, x ?? 540, 800, z, 0, () => { kitchenWall(c, t); mid && mid(); counter(c); front && front(); });

/* ---------- scenes ---------- */
function sHook(c, t, p) {
  const z = 1.03 + tw(t, 0, 2, 0, 0.05, ease.lin) + tw(t, 2, 2.25, 0, -0.08, ease.out3) + tw(t, 2.75, 4.5, 0, 0.12, ease.io) + 0.012 * kick(t, 1, 6, 6);
  cam(c, 540, 800, z, 0, () => {
    const scared = p >= 2; bg(c, scared ? C.mint : C.mustardHi);
    rays(c, 540, 640, 14, scared ? 'rgba(122,74,99,.28)' : 'rgba(255,246,214,.5)', t * 0.06);
    const fallY = p < 0.3 ? 400 + Math.sin(p * 9) * 6 : (() => { const u = clamp((p - 0.3) / 0.68); return 400 - 700 * u + 1300 * u * u; })();
    const landed = p >= EV.hookPlop;
    const mouth = hold(p, [[0, 0], [1, 1], [2.1, 2], [2.8, 3]], 0.01);
    cook(c, 540, 690 + (landed && p < 1.2 ? 8 : 0), 1.3, {
      look: hold(p, [[0, [0.95, -0.5]], [0.5, [0.6, -0.9]], [0.7, [0.3, -0.1]], [0.85, [0, 1]], [1.5, [0, 0.15]], [2.15, [-0.9, 0.2]], [2.5, [0.9, 0.2]], [2.9, [-0.7, 0.3]], [3.3, [0.7, 0.4]], [3.8, [0, 0.6]]]),
      eo: blink(p, 0.9, scared ? 1.22 : 1.08), pupil: scared ? 0.72 : 1.1, brow: scared ? 0.9 : hold(p, [[0, 1], [1, 0.6]]), tilt: scared ? 1 : -0.1,
      mouth: mouth === 0 ? smile(0.75, 62) : mouth === 1 ? smile(0.5, 74) : mouth === 2 ? { w: 26, o: 0.5, c: 0 } : { w: 54, o: 0, c: -0.4, wavy: true }, sweat: scared ? p - 2 : 0,
      hr: jit(p, 1) + (scared ? kick(p, 2.1, 5, 4) * 0.05 : 0.04), l: scared ? [-120, 190] : [-262, 210], r: hold(p, [[0, [252, -110]], [0.3, [270, -170]], [0.55, [262, -60]], [1.4, [262, 200]], [2.1, [120, 190]]], 0.14), bl: scared ? 120 : 70, br: scared ? 120 : 50,
    });
    // counter, giant pizza
    rr(c, -320, 1110, 1720, 1200, 4, scared ? C.teal : C.tomato, { sh: 16 }); rr(c, -320, 1096, 1720, 40, 6, C.paper2, { sh: 10 });
    const sq = landed ? 1 + 0.1 * kick(p, 1, 4, 6) : 1;
    pizza(c, 540, 1040, 330 * (2 - sq), 0.34 * sq, { thick: 26, rings: landed ? [[0, -0.02, 1.28]] : [] });
    if (landed) splat(c, 540, 1030, p - 1, 1.1); else ring(c, p < 0.3 ? 868 : lerp(868, 540, clamp((p - 0.3) / 0.68)), fallY, 142, -0.2 + p * 1.6, lerp(0.95, 0.34, clamp((p - 0.35) / 0.65)), { under: true, sh: 16 });
    if (p >= 2) { // the crowd, seen from behind, and their forks
      const up = (i) => tw(t, 2 + i * 0.05, 2.35 + i * 0.05, 560, 0, ease.back), sh = Math.sin(t * TAU * 2);
      [[90, 1.2], [330, 1.35], [765, 1.3], [1000, 1.2]].forEach(([x, s], i) => fork(c, x + (i % 2 ? 1 : -1) * 14 * sh, 1260 + up(i), s * 1.05, (i < 2 ? -0.1 : 0.1) + 0.07 * sh * (i % 2 ? 1 : -1)));
      const sg = up(2) ; at(c, 240, 1180 + sg, -0.09 + 0.05 * sh, 1, 1, () => { rr(c, -9, -330, 18, 420, 4, '#9a6a42', { sh: 6 }); rr(c, -105, -520, 210, 200, 10, C.paper, { sh: 12 }); pineapple(c, 0, -412, 0.62); strip(c, seg([-72, -492], [72, -348]), C.tomato, 17, { sh: 3 }); strip(c, seg([72, -492], [-72, -348]), C.tomato, 17, { sh: 3 }); });
      at(c, 838, 1180 + sg, 0.08 - 0.05 * sh, 1, 1, () => { rr(c, -9, -330, 18, 420, 4, '#9a6a42', { sh: 6 }); rr(c, -112, -490, 224, 170, 10, C.paper, { sh: 12 }); text(c, 'WHY?', 0, -380, 74, { color: C.tomato, bold: 5, font: 'FellSC' }); });
      [[-10, C.plum, '#3b2a26'], [235, C.mustard, '#a4502c'], [510, C.olive, '#2f2320'], [770, C.tomato, '#6b4a36'], [1050, C.plum, '#c9b896']].forEach(([x, coat, hair], i) => { const y = 1330 + up(i) + 10 * Math.abs(Math.sin(t * TAU + i)); blob(c, [[x - 160, y + 420], [x - 150, y + 170], [x, y + 90], [x + 150, y + 170], [x + 160, y + 420]], coat, { sh: 12 }); ell(c, x, y, 104, 112, hair, { sh: 12, seed: i }); });
    }
  });
}
function splat(c, x, y, dt, s) { if (dt < 0 || dt > 0.6) return; for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU + hash(i) * 0.4, v = 300 + hash(i, 2) * 260, r = (10 + hash(i, 4) * 13) * (1 - dt / 0.6); ell(c, x + Math.cos(a) * v * dt * s, y + (Math.sin(a) * v * 0.6 - 420) * dt * s + 1500 * dt * dt * s, r * s, r * s, i % 3 ? C.sauce : C.pine, { sh: 3, seed: i, amp: 1 }); } }

function sStreet(c, t, p) {
  cam(c, 540, 800, 1 + tw(t, 6, 7.5, 0, 0.16, ease.in), 0, () => {
    bg(c, C.sky); rays(c, 820, 420, 16, 'rgba(255,250,225,.5)', t * 0.05); ell(c, 820, 420, 96, 96, C.mustardHi, { sh: 12 });
    const cl = (x, y, s) => at(c, x, y, 0, s, s, () => { for (const [a, b, r] of [[-70, 10, 44], [0, -14, 62], [72, 8, 48], [0, 22, 60]]) ell(c, a, b, r * 1.2, r * 0.8, C.white, { sh: 6, edge: 0, seed: r }); });
    cl(240 + p * 12, 330, 1); cl(620 + p * 8, 270, 0.7);
    blob(c, [[-300, 1500], [-200, 860], [120, 760], [480, 850], [560, 1500]], C.olive, { sh: 12 }); blob(c, [[500, 1500], [620, 850], [900, 740], [1260, 830], [1400, 1500]], '#839349', { sh: 12 });
    // pop-up numerals
    '1962'.split('').forEach((d, i) => { const a = EV.numerals[i], dn = tw(p, 5.4 + i * 0.04, 5.65 + i * 0.04, 0, 720, ease.in3), s = pop(p, a, 0.3); if (s > 0 && dn < 715) at(c, 195 + i * 230, 1080 + dn, jit(p, i, 0.02), 1, s, () => { text(c, d, 8, 12, 470, { color: 'rgba(40,22,8,.35)', bold: 30 }); text(c, d, 0, 0, 470, { color: C.paper, bold: 34 }); text(c, d, 0, 0, 470, { color: [C.tomato, C.teal, C.tomato, C.teal][i], bold: 8 }); }); });
    // diner folds up out of the road
    const u = p < EV.dinerUp ? 0 : ease.back(clamp((p - EV.dinerUp) / 0.42));
    if (u > 0) at(c, 470, 1120, 0, 1, u, () => {
      rr(c, 372, -690, 34, 690, 6, C.ink2, { sh: 10 }); at(c, 262, -720, jit(p, 5, 0.02), 0.94, 0.94, () => { rr(c, -215, -105, 430, 190, 34, C.tomato, { sh: 16 }); rr(c, -195, -86, 390, 152, 26, C.paper, { sh: 0 }); text(c, 'DINER', 0, 34, 106, { font: 'FellSC', color: C.tomato, bold: 7 }); for (let i = 0; i < 12; i++) { const on = (i + Math.floor(t * 4)) % 2; ell(c, -190 + i * 34.5, -112, 11, 11, on ? C.mustardHi : C.mustard, { sh: 3, seed: i }); ell(c, -190 + i * 34.5, 92, 11, 11, on ? C.mustard : C.mustardHi, { sh: 3, seed: i }); } });
      rr(c, -440, -470, 850, 470, 60, C.paper2, { sh: 20 }); rr(c, -440, -400, 850, 44, 6, C.tomato, { sh: 5 }); rr(c, -440, -120, 850, 120, 8, C.teal, { sh: 5 });
      rr(c, -390, -330, 540, 196, 22, '#7fb0aa', { sh: 0 }); c.save(); c.beginPath(); c.roundRect(-388, -328, 536, 192, 20); c.clip(); c.fillStyle = '#f6dfa0'; c.fillRect(-400, -340, 560, 220);
      cook(c, -120 + Math.sin(p * 5) * 3, -168, 0.5, { look: [0.3, 0.2], eo: blink(p, 0.2), brow: 0.4, mouth: smile(0.45), hr: 0.05 * Math.sin(p * 6), r: [250 + 26 * Math.sin(p * 13), -170], l: [-190, 200], br: 30 }); c.restore();
      c.strokeStyle = C.ink2; c.lineWidth = 12; c.beginPath(); c.roundRect(-390, -330, 540, 196, 22); c.stroke();
      rr(c, 205, -330, 150, 330, 14, C.tomato, { sh: 8 }); rr(c, 228, -306, 104, 160, 10, '#f6dfa0', { sh: 0 }); ell(c, 330, -110, 11, 11, C.mustardHi, { sh: 3 });
      for (let i = 0; i < 9; i++) poly(c, [[-410 + i * 64, -372], [-346 + i * 64, -372], [-342 + i * 64, -312], [-414 + i * 64, -312]], i % 2 ? C.white : C.tomatoHi, { sh: 5, seed: i });
    });
    rr(c, -320, 1110, 1720, 900, 4, '#6f665c', { sh: 14 }); rr(c, -320, 1100, 1720, 44, 4, C.rule, { sh: 5 }); for (let i = 0; i < 8; i++) rr(c, -200 + i * 220, 1500, 120, 16, 4, C.paper, { sh: 0 });
    const cx = tw(t, EV.car, 6.6, -420, 1560, ease.lin); at(c, cx, 1190 + Math.abs(Math.sin(p * 14)) * 5, 0, 1.15, 1.15, () => { blob(c, [[-230, 20], [-240, -50], [-130, -72], [-80, -140], [70, -140], [130, -72], [250, -52], [250, 20]], C.mustardHi, { sh: 16 }); blob(c, [[-96, -74], [-62, -124], [-8, -126], [-8, -74]], '#cfe6e2', { sh: 0 }); blob(c, [[12, -74], [12, -126], [56, -124], [96, -74]], '#cfe6e2', { sh: 0 }); rr(c, -236, -30, 484, 16, 6, C.paper, { sh: 0 }); for (const x of [-140, 150]) { ell(c, x, 22, 48, 48, C.ink, { sh: 8 }); ell(c, x, 22, 24, 24, C.paper, { sh: 0 }); } });
  });
}

function sCook(c, t, p) {
  if (p >= 11) return sWok(c, t, p);
  const f = pop(p, EV.flag + 0.1), z = pop(p, EV.pizza), w = pop(p, EV.wok);
  kitchen(c, t, 1.02 + tw(t, 7.5, 11, 0, 0.07, ease.lin), 540, () => {
    const happy = Math.sin(p * TAU * 1) * 0.04;
    cook(c, 540, 690 - 10 * Math.abs(Math.sin(p * TAU)), 1.24, {
      look: hold(p, [[7.5, [-0.2, 0]], [8, [-0.8, -0.4]], [8.75, [-0.7, 0.8]], [9.4, [0, 0]], [10, [0.9, 0.3]]]), eo: blink(p, 0.3, 1.04), brow: hold(p, [[7.5, 0.3], [7.75, 1], [8.75, 0.5], [10, 1]]), mouth: hold(p, [[7.5, 0], [8.75, 1]], 0.01) ? smile(0.35, 66) : smile(0.6, 60), hr: happy,
      l: hold(p, [[7.5, [-246, -40]], [8.75, [-262, 230]]], 0.18), r: hold(p, [[7.5, [200, 260]], [10, [262, 170 + 26 * Math.sin(p * TAU * 2)]]], 0.16), bl: 60, br: 70,
      held: (c) => { if (p < 8.8 && f) at(c, -246, -40, -0.08 + 0.05 * Math.sin(p * 9), 1, f, () => { rr(c, -7, -300, 14, 350, 5, '#9a6a42', { sh: 5 }); at(c, 2, -306, 0, -1, 1, () => greek(c, 0, 0, 162, 110, p)); }); },
    });
  }, () => {
    if (z) at(c, 232, 1070, 0, z, z, () => pizza(c, 0, 0, 200, 0.34, { thick: 18, rot: 0.4 }));
    if (w) at(c, 836, 1040 + 14 * Math.sin(p * TAU * 2), 0.05 * Math.sin(p * TAU * 2), w, w, () => { wok(c, 0.62); });
    if (w) for (let i = 0; i < 6; i++) { const u = ((p * 1 + i / 6) % 1); at(c, 836 + (i - 2.5) * 34, 1000 - 4 * 250 * u * (1 - u), u * 7 + i, 1, 1, () => bit(c, i, 0.7)); }
  });
}
function greek(c, x, y, w, h, t) { at(c, x, y, 0, 1, 1, () => { rr(c, 0, 0, w, h, 4, C.white, { sh: 10 }); c.fillStyle = '#3f7fae'; for (let i = 0; i < 9; i += 2) c.fillRect(2, (i * h) / 9 + (i ? 0 : 2), w - 4, h / 9 - (i === 8 ? 2 : 0)); c.fillRect(2, 2, (h * 5) / 9, (h * 5) / 9); c.fillStyle = C.white; c.fillRect((h * 2) / 9, 2, h / 9, (h * 5) / 9); c.fillRect(2, (h * 2) / 9, (h * 5) / 9, h / 9); c.fillStyle = grainPat; c.fillRect(0, 0, w, h); }); }
function wok(c, s) { at(c, 0, 0, 0, s, s, () => { rr(c, 200, -58, 250, 40, 18, '#9a6a42', { sh: 9 }); blob(c, [[-270, -40], [0, -62], [270, -40], [180, 90], [0, 130], [-180, 90]], '#4b4540', { sh: 16 }); ell(c, 0, -40, 268, 50, '#2f2a27', { sh: 0 }); ell(c, 0, -30, 220, 36, '#d9662a', { sh: 0 }); }); }
function bit(c, i, s) { at(c, 0, 0, 0, s, s, () => { const k = i % 4; if (k === 0) ell(c, 0, 0, 44, 38, '#d9772b', { sh: 6, seed: i }); else if (k === 1) blob(c, [[-40, -20], [0, -34], [40, -16], [30, 26], [-30, 30]], '#7d9a3a', { sh: 6 }); else if (k === 2) blob(c, [[-38, 16], [-10, -34], [38, -10], [18, 30]], C.tomatoHi, { sh: 6 }); else { ell(c, 0, 0, 36, 36, '#f08a35', { sh: 6, seed: i }); ell(c, 0, 0, 15, 15, '#f6b063', { sh: 0 }); } }); }
function sWok(c, t, p) {
  cam(c, 540, 800, 1.06 + tw(t, 11, 12.5, 0, 0.06, ease.lin), -0.02, () => {
    bg(c, C.tomato); rays(c, 540, 1000, 16, 'rgba(233,185,73,.4)', t * 0.12);
    const tossU = (a) => clamp((p - a) / 0.68), lift = 26 * Math.sin(p * TAU * 1.33);
    cook(c, 540, 530, 1.12, { look: [0.5 * Math.sin(p * 7), -0.5 + 0.7 * Math.cos(p * 8)], eo: 1.1, brow: 1, mouth: smile(0.8, 66), hr: 0.05 * Math.sin(p * 8), l: [-320, 480], r: [330, 470 + lift], bl: 40, br: 40 });
    rr(c, -320, 1215, 1720, 1200, 6, C.desk, { sh: 14 }); rr(c, -320, 1205, 1720, 34, 6, C.ink2, { sh: 8 });
    for (let i = 0; i < 7; i++) { const fx = 540 + (i - 3) * 78, hh = 130 + 46 * Math.sin(p * 17 + i * 2); blob(c, [[fx - 46, 1220], [fx - 40, 1160], [fx, 1220 - hh], [fx + 40, 1160], [fx + 46, 1220]], i % 2 ? C.mustardHi : '#ef8a2e', { sh: 5, seed: i }); }
    at(c, 540, 985 + lift, 0.04 * Math.sin(p * 8), 1.35, 1.35, () => wok(c, 1));
    for (let i = 0; i < 14; i++) { const a = EV.toss[1] + (i % 2) * 0.68 - (i % 3) * 0.05, u = tossU(a - 0.2), v = u <= 0 || u >= 1 ? ((p * 1.35 + i * 0.13) % 1) : u; at(c, 540 + (hash(i, 3) - 0.5) * 640 * (0.55 + v * 0.55), 940 - 4 * (190 + 150 * hash(i, 5) + (Math.abs(hash(i, 3) - 0.5) > 0.36 ? 260 : 0)) * v * (1 - v), v * 8 + i, 1, 1, () => bit(c, i, 1.15)); }
  });
}

function sLook(c, t, p) {
  const which = hold(p, [[12.5, 0], [14, 1], [15.5, 0], [15.75, 1], [16, 0], [16.25, 1]], 0.09); // 0 pizza, 1 can
  cam(c, 540 + (which - 0.5) * 36, 800, 1.0 + tw(t, 15.4, 16.5, 0, 0.16, ease.in), 0, () => {
    bg(c, C.mustardHi); rays(c, 540, 560, 14, 'rgba(255,246,214,.38)', t * 0.04);
    const idea = p >= 15.5;
    cook(c, 540, 810, 1.95, { noArms: true, look: [lerp(-0.95, 0.95, which), 0.85], hr: lerp(-0.07, 0.07, which) + jit(p, 1), eo: idea ? 1.12 : blink(p, 1.15, 1), brow: idea ? tw(p, 15.5, 16.3, 0.3, 1.2) : 0.1, browSkew: p >= 14 && !idea ? 0.7 : 0, mouth: idea ? smile(0, lerp(40, 82, tw(p, 15.5, 16.4)), 1.2) : p < 14 ? { w: 40, o: 0, c: 0.2 } : { w: 26, o: 0, c: 0 } });
    pizza(c, 235, 1050, 290 * (1 + 0.04 * (1 - which)), 0.4, { thick: 26, rot: 0.3 });
    const cu = p < 13.9 ? 0 : ease.back(clamp((p - 13.9) / 0.32)); at(c, 842, 1165, 0, 1 + 0.04 * which, (1 + 0.04 * which) * Math.max(cu, 0.001), () => { if (cu) can(c, 0, 0, 158, 400, 0.05); });
  });
}
function sPlop(c, t, p) {
  const land = p >= EV.plop, k = land ? kick(p, EV.plop, 5, 6) : 0;
  cam(c, 540, 800, 1.0 + tw(t, 16.5, 17.2, 0, 0.05, ease.lin) + 0.05 * Math.abs(k), 0, () => {
    bg(c, C.mint); for (let i = -2; i < 9; i++) for (let j = -3; j < 14; j++) if ((i + j) & 1) { c.fillStyle = 'rgba(248,241,226,.75)'; c.fillRect(i * 180 - 60, j * 180 - 100, 180, 180); }
    const rings = land ? [[0.02, -0.02, 1.12 * (1 + 0.14 * k), 0.4]] : []; [[-0.48, -0.24], [0.42, -0.42], [0.2, 0.5]].forEach(([a, b], i) => { if (p >= EV.more[i]) rings.push([a, b, 1 + 0.35 * kick(p, EV.more[i], 5, 8), i]); });
    ell(c, 540, 720, 460, 460, C.paper, { sh: 22 }); pizza(c, 540, 720, 420 * (1 - 0.035 * k), 1, { rings, wob: 0.05 * k, sh: 10, rot: 0 });
    if (!land) { const u = p < EV.release ? 0 : ease.in(clamp((p - EV.release) / (EV.plop - EV.release))), s = lerp(1.95, 1.12, u); c.save(); c.globalAlpha = 0.25 + 0.2 * u; ell(c, 540 + 60 * (1 - u), 720 + 90 * (1 - u), 113 * s, 113 * s, C.ink, { sh: 0, edge: 0, grain: false }); c.restore(); ring(c, 548, 712 - (1 - u) * 60, 113 * s, 0.4 - (1 - u) * 0.8, 1, { under: true, sh: 20 }); }
    const hx = tw(t, 16.9, 17.15, 0, 420, ease.in3); if (hx < 415) { strip(c, curve([1150 + hx, 180 - hx], [900 + hx, 380 - hx], [690 + hx, 560 - hx]), C.teal, 130, { sh: 18 }); ell(c, 690 + hx, 560 - hx, 74, 68, C.skin, { sh: 14 }); for (const [a, b] of [[-62, 34], [-24, 66], [-70, -14]]) ell(c, 690 + a + hx, 560 + b - hx, 30, 34, C.skin, { sh: 7, seed: a }); }
    splat(c, 545, 715, p - EV.plop, 1.6); EV.more.forEach((a, i) => splat(c, [338, 716, 624][i], [619, 543, 930][i], p - a, 0.7));
  });
  if (land) { const s = pop(p, EV.plop, 0.26), o = p > 18.3 ? 1 - ease.in(clamp((p - 18.3) / 0.2)) : 1; at(c, 500, 1370, -0.05 + 0.04 * k, s * o, s * o, () => { 'PLOP!'.split('').forEach((ch, i) => { const x = [-270, -140, 5, 150, 262][i], y = [10, -14, 8, -10, 6][i]; text(c, ch, x + 7, y + 12, 260, { font: 'FellSC', color: 'rgba(40,22,8,.4)', bold: 44 }); text(c, ch, x, y, 260, { font: 'FellSC', color: C.white, bold: 42 }); }); 'PLOP!'.split('').forEach((ch, i) => text(c, ch, [-270, -140, 5, 150, 262][i], [10, -14, 8, -10, 6][i], 260, { font: 'FellSC', color: C.tomato, bold: 10 })); }); }
}

const booth = (c, t) => { bg(c, '#dfc58a'); for (let i = -2; i < 9; i++) { c.fillStyle = 'rgba(180,71,47,.13)'; c.fillRect(i * 150, -400, 75, 2000); } rr(c, 60, 250, 960, 330, 20, C.paper, { sh: 14 }); rr(c, 84, 274, 912, 282, 12, C.sky, { sh: 0 }); blob(c, [[84, 556], [84, 470], [300, 420], [560, 480], [800, 420], [996, 470], [996, 556]], C.olive, { sh: 0 }); for (const x of [380, 690]) rr(c, x, 262, 18, 306, 4, C.paper, { sh: 4 }); rr(c, -320, 680, 1720, 700, 60, C.teal, { sh: 16 }); };
function sStare(c, t, p) {
  const s = p >= EV.snap;
  cam(c, 540, 790, 1.0 + (s ? 0.05 : 0) + tw(t, 19, 20, 0, 0.09, ease.lin), 0, () => {
    booth(c, t); const L = (a) => (s ? [0, -0.15] : a), big = s ? 1.25 : 0.9;
    folk(c, FOLK.ada, 215, 800, 1.02, { look: L([0.6, 0.7]), hr: s ? 0 : 0.12, eo: s && p > 19.72 && p < 19.82 ? 0 : big, pupil: s ? 0.7 : 1, brow: s ? 1 : 0, tilt: 0.2, mouth: s ? { w: 20, o: 0.35, c: 0 } : smile(0, 34, 0.7) });
    folk(c, FOLK.pip, 865, 810, 1.02, { look: L([-0.6, 0.7]), hr: s ? 0 : -0.12, eo: s && p > 19.72 && p < 19.82 ? 0 : big, pupil: s ? 0.7 : 1, brow: s ? 1 : 0, tilt: 0.5, mouth: s ? { w: 44, o: 1.15, c: 0 } : smile(0.25, 40) });
    folk(c, FOLK.sol, 540, 750, 1.08, { look: L([-0.2, 0.9]), eo: s && p > 19.72 && p < 19.82 ? 0 : s ? 1.05 : 0.7, pupil: s ? 0.75 : 1, brow: s ? 0.2 : 0, browSkew: s ? 0.9 : 0, tilt: s ? -0.6 : 0, mouth: { w: 26, o: 0, c: s ? -0.6 : 0.2 } });
    counter(c); for (const [x, k] of [[215, 0], [540, 1], [865, 2]]) { ell(c, x, 1108, 118, 30, C.white, { sh: 9 }); if (k === 1) ell(c, x, 1098, 60, 22, C.mustard, { sh: 4 }); else slice(c, x - 6, 1098, 0.62, false); }
    // forks: up, then one drops
    for (const [x, d] of [[345, 0], [728, 1]]) { const u = d && p > EV.fork - 0.22 ? clamp((p - EV.fork + 0.22) / 0.22) : 0; if (u < 1) { at(c, x, 1010 + u * u * 95, d ? u * 1.5 : 0, 0.52, 0.52, () => fork(c, 0, 60, 1, 0.12)); if (!u) hand(c, x, 1012, d ? FOLK.pip : FOLK.ada, d ? 1 : -1, 36); } else at(c, x - 40, 1112, 0, 0.52, 0.52, () => fork(c, 0, 0, 1, 1.5 + 0.1 * kick(p, EV.fork, 6, 8))); }
    if (p > EV.fork) hand(c, 728, 1012, FOLK.pip, 1, 36);
  });
}
function slice(c, x, y, s, fruit = true) { at(c, x, y, 0, s, s, () => { poly(c, [[-150, -30], [120, -62], [130, 10], [40, 34]], '#a86a30', { sh: 9 }); poly(c, [[-150, -40], [112, -84], [92, 12]], C.cheese, { sh: 0 }); blob(c, [[104, -90], [140, -60], [130, 0], [90, 18], [88, -30]], C.crust, { sh: 5 }); rr(c, 10, -46, 40, 24, 6, C.ham, { sh: 3 }); if (fruit) ring(c, -6, -44, 48, 0, 0.5, { under: true, sh: 5 }); else rr(c, -56, -40, 40, 22, 6, C.ham, { sh: 3 }); }); }
function sProud(c, t, p) {
  const doubt = p >= 20.75;
  kitchen(c, t, 1.0 + tw(t, 20, 22, 0, 0.22, ease.lin), 540, () => {
    cook(c, 540, 720, 1.32, { look: hold(p, [[20, [0, 0]], [20.9, [-0.9, 0.1]], [21.25, [0.9, 0.1]], [21.6, [0, 0.1]]]), eo: p > 21.6 && p < 21.7 ? 0 : 1.12, pupil: doubt ? 0.85 : 1.05, brow: 1, tilt: doubt ? 0.8 : 0, mouth: doubt ? { w: lerp(84, 66, tw(p, 20.75, 21.6)), o: 0, c: lerp(1.2, 0.35, tw(p, 20.75, 21.4)) } : smile(0.75, 80), hr: 0.02 * Math.sin(p * 5), sweat: p >= EV.sweat ? p - EV.sweat + 0.01 : 0,
      l: [-250, 260], r: [250, 260], bl: 40, br: 40, held: (c) => pizza(c, 0, 250 + (doubt ? 14 : 6 * Math.sin(p * 9)), 262, 0.36, { thick: 22, rings: [[0.02, -0.02, 1.12], [-0.48, -0.24], [0.42, -0.42], [0.2, 0.5]] }) });
    if (p > 20.2 && p < 21.9) for (let i = 0; i < 3; i++) { const a = p * 5 + i * 2.1; at(c, 540 + Math.cos(a) * 235, 330 + Math.sin(a) * 40, 0, 1, 1, () => (i ? star(c, 0, 0, 34, C.mustardHi) : ring(c, 0, 0, 34, a, 1, { sh: 5 }))); }
  });
}
const star = (c, x, y, r, col) => { const q = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5; q.push([x + Math.cos(a) * r * (i % 2 ? 0.45 : 1), y + Math.sin(a) * r * (i % 2 ? 0.45 : 1)]); } poly(c, q, col, { sh: 6 }); };
function sPlate(c, t, p) {
  const px = p < 22.5 ? tw(p, 22.0, 22.25, -260, 215, ease.out3) : p < 23 ? tw(p, 22.5, 22.72, 215, 540, ease.out3) : p < 23.5 ? tw(p, 23, 23.22, 540, 865, ease.out3) : tw(p, 23.5, 23.85, 865, -420, ease.in);
  cam(c, 540, 790, 1.06, 0, () => {
    booth(c, t); const near = (x) => clamp(1 - Math.abs(px - x) / 230), lk = (x) => [clamp((px - x) / 300, -1, 1), 0.9];
    const f = (k, x, y, s, a, m, m2) => { const n = near(x), push = p >= a && p < a + 0.24; folk(c, k, x, y - 16 * n, s, { look: lk(x), eo: 1 + 0.15 * n, brow: 0.7 * n, tilt: 0.2 - 0.9 * n, browSkew: 0.4 * n, mouth: n > 0.4 ? m : m2, hr: -0.12 * n, rot: -0.05 * n, over: push ? (c) => { const q = Math.sin(((p - a) / 0.24) * Math.PI); arm(c, [150, 110], [150 + 80 * q, 260], k.coat, k, { bend: -30 }); } : null }); };
    f(FOLK.ada, 215, 800, 1.02, 22.5, { w: 34, o: 0, c: -1.1 }, flat); f(FOLK.pip, 865, 810, 1.02, 23.5, { w: 40, o: 0.7, c: -0.6 }, flat); f(FOLK.sol, 540, 750, 1.08, 23, { w: 40, o: 0, c: -1.2 }, { w: 26, o: 0, c: -0.3 });
    counter(c); ell(c, px, 1110, 165, 40, C.white, { sh: 14 }); slice(c, px, 1098, 0.92);
  });
}
function sMenu(c, t, p) {
  cam(c, 540, 800, 1.0 + tw(t, 24, 27, 0, 0.08, ease.lin), 0, () => {
    kitchenWall(c, t); const q = p >= EV.think;
    rr(c, 70, 250, 800, 700, 18, '#9a6a42', { sh: 22 }); rr(c, 98, 278, 744, 644, 8, '#33423c', { sh: 0 });
    text(c, 'Menu', 440, 386, 110, { color: C.paper, bold: 3 }); c.strokeStyle = 'rgba(248,241,226,.6)'; c.lineWidth = 4; c.beginPath(); c.moveTo(210, 416); c.lineTo(670, 416); c.stroke();
    text(c, 'Pizza', 150, 520, 92, { color: C.paper2, align: 'left', bold: 1.5 }); text(c, 'Sweet & sour', 150, 632, 92, { color: C.paper2, align: 'left', bold: 1.5 });
    const k = kick(p, EV.nails[0], 6, 9) + kick(p, EV.nails[1], 6, 9), dn = tw(p, 24, 24.2, -700, 0, ease.out3);
    at(c, 410, 780 + dn, -0.03 + 0.05 * k + (p < 24.5 ? 0.06 : 0), 1, 1, () => { rr(c, -300, -80, 600, 160, 6, C.white, { sh: 16 }); ring(c, -232, 0, 50, 0.3, 1, { under: true, sh: 5 });
      const pulse = q ? 1 + 0.05 * Math.sin((p - 25.5) * TAU * 2) : 1; at(c, -25, 34, 0, pulse, pulse, () => { c.fillStyle = q ? C.tomato : C.ink; for (let i = 0; i < 8; i++) c.fillRect(-138 + i * 34, 0, 26, 7); if (q) text(c, '?', -4, -8, 120, { color: C.tomato, bold: 4 }); }); text(c, 'pizza', 186, 26, 92, { bold: 2 });
      EV.nails.forEach((a, i) => { if (p >= a) ell(c, i ? 278 : -278, -58, 13, 13, C.tomato, { sh: 5 }); }); });
    cook(c, 850, 1070, 0.98, { rot: 0.03, look: hold(p, [[24, [-0.9, -0.5]], [25.5, [-0.7, -0.6]], [26, [0.1, -0.95]], [26.5, [-0.7, -0.6]]]), eo: blink(p, 0.5, 1.05), brow: q ? 0.8 : 0.4, browSkew: q ? -0.8 : 0, tilt: 0, hr: q ? 0.1 + 0.02 * Math.sin(p * 9) : -0.04, mouth: q ? { w: 28, o: 0, c: -0.3 } : smile(0.3, 60),
      l: q ? hold(p, [[25.5, [-150, 0]]]) : hold(p, [[24, [-215, -270]], [24.2, [-240, -290]], [24.35, [-190, -330]], [24.48, [-240, -290]], [24.8, [-240, 160]]], 0.08), r: q ? [168 + 10 * Math.sin(p * 22), -262] : [190, 300], bl: q ? 120 : 40, br: q ? -70 : 70,
      over: (c) => { if (!q && p < 24.8) { const h = p >= 24.2 && p < 24.3 || p >= 24.44; at(c, -235, -300, h ? -0.7 : -0.1, 1, 1, () => { rr(c, -10, -130, 20, 170, 6, '#9a6a42', { sh: 5 }); rr(c, -52, -170, 104, 52, 10, C.ink2, { sh: 7 }); }); } } });
    counter(c, 1190);
  });
}
function sCan(c, t, p) {
  const rot = p < EV.turn0 ? 0 : p < EV.turn1 ? Math.PI * ease.io((p - EV.turn0) / (EV.turn1 - EV.turn0)) : Math.PI, g = p >= EV.gasp;
  cam(c, 540, 800, 1.0 + tw(t, 27, 29.3, 0, 0.1, ease.lin) + tw(t, 29.5, 30, 0, 0.12, ease.in), 0, () => {
    bg(c, C.teal); rays(c, 540, 700, 18, 'rgba(168,208,197,.28)', t * 0.08);
    const rd = p >= 28.5; cook(c, 540, 575, 1.45, { noArms: true, look: rd && !g ? [hold(p, [[28.5, -0.7], [28.8, 0.1], [29.1, 0.7], [29.3, -0.5]], 0.2), 0.9] : [0, 0.95], eo: g ? 1.3 : rd ? 0.66 : 1, pupil: g ? 0.75 : 1, brow: g ? 1.3 : rd ? -0.5 : 0.3, browSkew: rd && !g ? 0.6 : 0, mouth: smile(0) });
    can(c, 540, 1140, 330, 610, rot, 30); const turn = Math.sin(rot) * 30;
    for (const s of [-1, 1]) { strip(c, curve([540 + s * 560, 1240], [540 + s * 500, 1000], [540 + s * 366, 810 + s * turn]), C.teal === '' ? '' : '#356564', 120, { sh: 14 }); for (let i = 0; i < 4; i++) ell(c, 540 + s * (330 - i * 4), 735 + i * 54 + s * turn, 46, 29, C.skin, { sh: 7, seed: i }); ell(c, 540 + s * 376, 815 + s * turn, 54, 112, C.skin, { sh: 9 }); }
  });
}
function palm(c, x, y, s, sway) { at(c, x, y, 0, s, s, () => { strip(c, curve([0, 0], [-50, -260], [30, -520]), '#9a6a42', 46, { sh: 12 }); for (let i = 1; i < 8; i++) { const u = i / 8; c.strokeStyle = 'rgba(58,44,34,.35)'; c.lineWidth = 6; const bx = 2 * u * (1 - u) * -50 + u * u * 30, by = 2 * u * (1 - u) * -260 + u * u * -520; c.beginPath(); c.moveTo(bx - 22, by); c.lineTo(bx + 22, by + 6); c.stroke(); } at(c, 30, -520, sway, 1, 1, () => { for (const a of [-2.9, -2.3, -1.7, -1.1, -0.5, 0.1, 3.4]) at(c, 0, 0, a, 1, 1, () => blob(c, [[0, -14], [130, -58], [270, -10], [330, 60], [200, 30], [90, 26], [0, 14]], a % 0.4 > 0 ? C.olive : '#7f9043', { sh: 9 })); ell(c, -16, 20, 26, 26, '#7a5230', { sh: 5 }); ell(c, 24, 26, 26, 26, '#7a5230', { sh: 5 }); }); }); }
function sBeach(c, t, p) {
  const flop = p >= SC.flop, f = p < EV.fall ? 0 : clamp((p - EV.fall) / 0.45), fd = ease.in(f) * 1500, wob = p >= 32 && p < EV.fall ? Math.sin((p - 32) * 40) * 0.02 : 0;
  cam(c, 540, 800, 1.02 + (flop ? 0 : tw(t, 30, 32, 0, 0.05, ease.lin)) + 0.02 * kick(t, EV.fall + 0.42, 7, 6), 0, () => {
    kitchenWall(c, t);
    if (f < 1) at(c, 540, 1300, wob + 0.12 * f, 1, 1, () => { c.translate(-540, -1300 + fd); rr(c, -340, -340, 1760, 1700, 4, '#8fd0d6', { sh: 20 }); rays2(c, t);
      ell(c, 540, 500, 300, 300, C.mustardHi, { sh: 14 }); rr(c, -340, 820, 1760, 600, 4, C.teal, { sh: 8 }); for (let j = 0; j < 3; j++) { const pts = []; for (let i = 0; i <= 30; i++) pts.push([-340 + i * 58, 850 + j * 66 + 14 * Math.sin(i * 1.3 + p * 3 + j)]); c.strokeStyle = 'rgba(248,241,226,.75)'; c.lineWidth = 8; c.beginPath(); pts.forEach((q, i) => c.lineTo(...q)); c.stroke(); }
      blob(c, [[-340, 1400], [-340, 1060], [100, 1010], [560, 1050], [1000, 1000], [1420, 1050], [1420, 1400]], '#efd79b', { sh: 8 }); });
    for (const [x, s, d] of [[80, 1.25, 0], [1000, 1.2, 1]]) { const up = pop(p, 30 + d * 0.12, 0.35), r = p < EV.fall + d * 0.12 ? 0 : ease.in(clamp((p - EV.fall - d * 0.12) / 0.4)) * 1.7; if (r < 1.69 && up) at(c, x, 1180, (d ? 1 : -1) * r + wob * 2, up, up, () => palm(c, 0, 0, s, 0.05 * Math.sin(p * 4 + d))); }
    cook(c, 540, 705, 1.25, { lei: true, look: flop ? hold(p, [[32, [-0.8, -0.3]], [32.25, [0.9, 0.2]], [32.7, [0, 0.05]]]) : [0, 0.1], eo: flop ? (p > 33 && p < 33.1 ? 0 : 1.15) : 0, pupil: flop ? 0.85 : 1, brow: flop ? 0.9 : 0.8, tilt: flop ? 0.7 : 0, mouth: flop ? { w: 46, o: 0, c: p < 32.7 ? 0 : -0.15 } : smile(0.75, 74), hr: flop ? 0 : 0.09 * Math.sin((p - 30) * TAU),
      l: flop ? hold(p, [[32, [-240, 60]], [32.75, [-215, 250]]]) : [-270 + 20 * Math.sin(p * TAU), 60 + 24 * Math.cos(p * TAU)], r: flop ? hold(p, [[32, [240, 60]], [32.75, [215, 250]]]) : [270 + 20 * Math.sin(p * TAU), 60 - 24 * Math.cos(p * TAU)], bl: 60, br: 60 });
    if (!flop) blob(c, [[-340, 1900], [-340, 1130], [200, 1090], [640, 1120], [1420, 1080], [1420, 1900]], '#e8c983', { sh: 14 }); else { const q = ease.in(f) * 900; counter(c); if (q < 890) { c.save(); c.translate(0, q); blob(c, [[-340, 1900], [-340, 1130], [200, 1090], [640, 1120], [1420, 1080], [1420, 1900]], '#e8c983', { sh: 14 }); c.restore(); } }
  });
  if (!flop) { const s = pop(p, 30.02, 0.34); at(c, 500, 1370, -0.045 + 0.012 * Math.sin(t * 5), s, s, () => { rr(c, -425, -150, 850, 230, 10, C.paper, { sh: 22, amp: 3 }); text(c, 'Hawaiian', 0, 38, 218, { color: C.tomato, bold: 8 }); }); }
}
const rays2 = (c, t) => { c.save(); c.beginPath(); c.rect(-340, -340, 1760, 1160); c.clip(); rays(c, 540, 500, 18, 'rgba(255,250,225,.5)', t * 0.1); c.restore(); };
function cross(c, x, y, r, u) { if (u <= 0) return; const s = lerp(2.2, 1, ease.out3(clamp(u / 0.14))); at(c, x, y, -0.1, s, s, () => { c.globalAlpha = clamp(u / 0.06); strip(c, seg([-r, -r], [r, r]), C.paper, r * 0.44, { sh: 14 }); strip(c, seg([r, -r], [-r, r]), C.paper, r * 0.44, { sh: 14 }); strip(c, seg([-r, -r], [r, r]), C.tomato, r * 0.3, { sh: 0 }); strip(c, seg([r, -r], [-r, r]), C.tomato, r * 0.3, { sh: 0 }); }); }
function sUsa(c, t, p) {
  // Framed tight on the lower 48 and zooming out with every country in place, so the map never points at a neighbour.
  const k = kick(t, EV.stamp, 7, 7), z = tw(t, 33.5, 34.1, 3700, 4700, ease.out3) - tw(t, 34.95, 35.5, 0, 2400, ease.in), no = p > 34.5 && p < 34.95 ? Math.sin((p - 34.5) * 42) * 16 : 0;
  c.save(); c.translate(k * 14, k * 10);
  mapView(c, lerp(-96, -60, tw(t, 34.95, 35.5, 0, 1, ease.in)), 34, z, 520, 760, { usa: (draw, P) => { const m = P(-97, 38); draw(); if (p >= EV.stamp) cross(c, m[0] + no, m[1] + 10, 200 * Math.min(1, z / 4400), t - EV.stamp); } });
  c.restore();
}
function sWorld(c, t, p) {
  const end = t >= SC.card, z = tw(t, 35.5, 36.2, 2300, 1190, ease.out3) + tw(t, 36.2, 42, 0, 60, ease.lin), lon = tw(t, 35.5, 36.2, -60, 4, ease.out3);
  const P = mapView(c, lon, 22, z, 540, 720, { sh: 5 });
  // the pin wanders, never landing: Greece, Brazil, India, southern Africa, then open ocean
  const stops = [[22, 39], [-55, -8], [79, 24], [25, -26], [-22, 12]], times = [35.6, 36.1, 36.6, 37.1, 37.6]; let q = [stops[0][0], stops[0][1]], air = 0;
  for (let i = 1; i < stops.length; i++) { const u = ease.io(clamp((t - times[i - 1] - 0.15) / 0.4)); q = [lerp(q[0], stops[i][0], u), lerp(q[1], stops[i][1], u)]; air += Math.sin(u * Math.PI) * 60; }
  const [x, y0] = P(...q), y = clamp(y0, 420, 1100), s = pop(t, 35.55, 0.35), rise = t > 38.2 ? ease.in(clamp((t - 38.2) / 0.3)) * 1500 : 0, bob = Math.sin(t * TAU * 1) * 16;
  if (s && !end) { c.save(); c.globalAlpha = 0.3; c.fillStyle = C.ink; c.beginPath(); c.ellipse(x + 10, y + 8, 54 - bob * 0.6, 17, 0, 0, TAU); c.fill(); c.restore(); pin(c, x, y - 60 - air - bob - rise, 4.6 * s, { rot: Math.sin(t * 7) * 0.05, sh: 16 }); }
  if (end) sCard(c, t, p);
}
function sCard(c, t, p) {
  c.fillStyle = `rgba(46,35,28,${0.45 * tw(t, 38.5, 38.9)})`; c.fillRect(0, 0, W, H);
  const y = tw(t, 38.5, 38.95, 1500, 0, ease.out3), k = kick(t, EV.pinDrop, 5, 7);
  at(c, 500, 810 + y, -0.012 + 0.01 * k, 1, 1, () => {
    rr(c, -420, -560, 840, 1120, 10, C.paper, { sh: 30, amp: 3 });
    c.strokeStyle = C.ink; c.lineWidth = 4; c.strokeRect(-392, -532, 784, 1064); c.lineWidth = 1.8; c.strokeRect(-381, -521, 762, 1042);
    const w = tw(t, EV.word, EV.word + 0.25, 0, 1, ease.out3); c.save(); c.globalAlpha = w; text(c, 'Mapetite', 0, 76 + (1 - w) * 24, 178, { bold: 2 }); c.restore();
    const l = tw(t, 39.4, 39.8, 0, 300, ease.out3); c.fillStyle = C.tomato; if (l > 2) { c.fillRect(-l, 156, l - 26, 4); c.fillRect(26, 156, l - 26, 4); at(c, 0, 158, Math.PI / 4, 1, 1, () => c.fillRect(-8, -8, 16, 16)); }
    c.save(); c.globalAlpha = tw(t, 39.5, 39.8); text(c, 'A new dish to find every day', 0, 236, 60, { font: 'FellI', style: 'italic' }); c.restore();
    const u = pop(t, EV.url, 0.35); if (u) at(c, 0, 350, 0, u, u, () => { rr(c, -330, -68, 660, 136, 68, C.tomato, { sh: 14 }); text(c, 'mapetite.fun', 0, 28, 98, { color: C.paper, bold: 2.5 }); });
    c.save(); c.globalAlpha = tw(t, EV.comment, EV.comment + 0.25); text(c, 'Where was he? Comment your guess.', 0, 482, 50, { font: 'FellI', style: 'italic', color: C.tomato, bold: 1 }); c.restore();
    const py = t < EV.pinDrop ? lerp(-1500, 0, ease.in(clamp((t - 38.72) / (EV.pinDrop - 38.72)))) : 0; if (t > 38.72) { if (t >= EV.pinDrop) { const r = clamp((t - EV.pinDrop) / 0.4); if (r < 1) { c.strokeStyle = `rgba(180,71,47,${0.6 * (1 - r)})`; c.lineWidth = 8; c.beginPath(); c.ellipse(0, -110, 40 + r * 220, 12 + r * 60, 0, 0, TAU); c.stroke(); } } pin(c, 0, -110 + py, 5.8, { sx: 1 + 0.16 * k, sy: 1 - 0.2 * k, crumbs: tw(t, EV.pinDrop, EV.pinDrop + 0.25, 0, 1, ease.out3), sh: t < EV.pinDrop ? 18 : 8 }); }
  });
}

/* ---------- captions: ink on a strip of cream paper ---------- */
function captions(c, t) {
  const k = S.caps.find(([a, b]) => t >= a && t < b); if (!k) return; const [a, , str] = k, lines = str.split('|'), first = a === 0;
  const s = first ? 1 : 0.82 + 0.18 * ease.back(clamp((t - a + 0.034) / 0.16));
  const F = '"Fell"'; const size0 = lines.length > 1 ? 118 : 138;
  at(c, 500, 1345, 0, s, s, () => lines.forEach((ln, i) => {
    const parts = ln.split('*'), plain = parts.join(''); let size = size0; c.font = `${size}px ${F}`; const w0 = c.measureText(plain).width; if (w0 > 790) size *= 790 / w0; c.font = `${size}px ${F}`; const w = c.measureText(plain).width;
    const y = lines.length > 1 ? (i ? 78 : -78) : 0, rot = (hash(a * 7, i) - 0.5) * 0.035;
    at(c, 0, y, rot, 1, 1, () => { rr(c, -w / 2 - 40, -size * 0.58, w + 80, size * 1.18, 5, C.paper, { sh: 15, seed: a + i, amp: 2.6 }); let x = -w / 2; parts.forEach((q, j) => { if (!q) return; c.font = `${size}px ${F}`; const qw = c.measureText(q).width; text(c, q, x, size * 0.27, size, { align: 'left', color: j % 2 ? C.tomato : C.ink, bold: size * 0.03 }); x += qw; }); });
  }));
}

/* ---------- frame ---------- */
const ORDER = [['hook', sHook], ['street', sStreet], ['cook', sCook], ['look', sLook], ['plop', sPlop], ['stare', sStare], ['proud', sProud], ['plate', sPlate], ['menu', sMenu], ['can', sCan], ['beach', sBeach], ['flop', sBeach], ['usa', sUsa], ['world', sWorld], ['card', sWorld]];
function drawFrame(c, t) {
  const p = Math.floor(t * 15 + 1e-6) / 15; let fn = sHook; for (const [n, f] of ORDER) if (t >= SC[n] - 1e-6) fn = f;
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); fn(c, t, Math.max(p, 0)); captions(c, t); c.drawImage(postCanvas, 0, 0);
}
async function boot() {
  const f = [['Fell', 'im-fell-english-400-latin'], ['FellI', 'im-fell-english-400-italic-latin'], ['FellSC', 'im-fell-english-sc-400-latin']];
  for (const [n, u] of f) { const ff = new FontFace(n, `url(/public/fonts/${u}.woff2)`, n === 'FellI' ? { style: 'italic' } : {}); await ff.load(); document.fonts.add(ff); }
  const cv = document.getElementById('cv'), c = cv.getContext('2d', { willReadFrequently: true }); initTextures(c); initLabel(); await initMap();
  window.renderAt = (t, type = 'image/jpeg', q = 0.96) => { drawFrame(c, t); return cv.toDataURL(type, q).split(',')[1]; }; window.READY = true;
}
window.BOOT = boot().catch((e) => { window.ERR = String(e.stack || e); });
