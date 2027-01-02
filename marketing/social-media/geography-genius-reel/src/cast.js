// The people (and one goose). Heads come from paper.js; everything is invented, nobody is a likeness.
const curls = (c, list, col) => { for (const [x, y, r] of list) ell(c, x, y, r, r * 0.92, col, { sh: 4, seed: r + x }); };
const YOU = { skin: '#efc19a', skinDk: '#dba27a', hair: '#6a3b25', coat: C.mustard,
  back: (c) => blob(c, [[-160, 30], [-172, -70], [-110, -176], [0, -196], [110, -176], [172, -70], [160, 30], [0, 60]], '#6a3b25', { sh: 6 }),
  front: (c, st) => { blob(c, [[-154, -40], [-140, -130], [-40, -186], [70, -178], [150, -100], [154, -40], [100, -96], [40, -84], [-10, -118], [-70, -72]], '#6a3b25', { sh: 5 }); if (st.fro) curls(c, [[-150, -90, 80], [-100, -180, 86], [0, -216, 92], [100, -180, 86], [150, -90, 80]], '#6a3b25'); st.top && st.top(c); } };
const GEN = { ...YOU, glasses: C.ink };
const BULLY = { skin: '#f4b79c', skinDk: '#e0917a', hair: '#d9a441', brow: '#b97f2a', coat: C.plum,
  front: (c, st) => { poly(c, [[-150, -40], [-172, -128], [-122, -116], [-124, -206], [-66, -150], [-34, -232], [6, -156], [62, -226], [78, -146], [136, -192], [126, -112], [170, -120], [150, -40], [112, -98], [60, -122], [0, -128], [-60, -122], [-112, -98]], '#d9a441', { sh: 6 }); if (st.fro) curls(c, [[-150, -90, 84], [-104, -184, 90], [0, -224, 96], [104, -184, 90], [150, -90, 84]], '#d9a441'); } };
const CHEF = { skin: '#a8703f', skinDk: '#8d5930', hair: '#2b1d18', coat: C.white,
  back: (c) => curls(c, [[-136, -40, 40], [136, -40, 40]], '#2b1d18'),
  front: (c, st) => { const fx = (st.look ? st.look[0] : 0) * 16, fy = (st.look ? st.look[1] : 0) * 10; blob(c, [[-84 + fx, 50 + fy], [-34 + fx, 40 + fy], [0 + fx, 50 + fy], [34 + fx, 40 + fy], [84 + fx, 50 + fy], [30 + fx, 72 + fy], [0 + fx, 62 + fy], [-30 + fx, 72 + fy]], '#2b1d18', { sh: 4 });
    for (const [x, y, r] of [[-86, -238, 70], [86, -238, 70], [0, -270, 88]]) ell(c, x, y, r, r, C.white, { sh: 7, seed: r + x }); rr(c, -132, -206, 264, 106, 14, C.paper2, { sh: 7 }); } };
const DRY = { skin: '#f3cda8', skinDk: '#dfae86', hair: '#8b8378', coat: '#8a5a2b',
  back: (c) => blob(c, [[-160, 90], [-172, -60], [-100, -176], [0, -190], [100, -176], [172, -60], [160, 90], [0, 60]], '#8b8378', { sh: 6 }),
  front: (c) => { blob(c, [[-152, -40], [-120, -150], [0, -180], [120, -150], [152, -40], [60, -112], [-20, -96], [-90, -110]], '#8b8378', { sh: 5 }); for (const s of [-1, 1]) blob(c, [[s * 130, -20], [s * 158, 20], [s * 142, 96], [s * 108, 70]], '#8b8378', { sh: 3 }); } };
const PIPER = { skin: '#f6c6a8', skinDk: '#e59d80', hair: '#c4561f', coat: '#2f5d4a',
  front: (c) => { blob(c, [[-136, 30], [-60, 60], [0, 44], [60, 60], [136, 30], [120, 130], [0, 196], [-120, 130]], '#c4561f', { sh: 6 }); c.strokeStyle = C.ink; c.lineWidth = 9; c.beginPath(); c.moveTo(-30, 96); c.lineTo(30, 96); c.stroke(); ell(c, 0, -150, 186, 56, C.tomato, { sh: 9 }); tartan(c, -140, -142, 280, 50); ell(c, 0, -206, 30, 26, C.mustardHi, { sh: 5 }); } };
function tartan(c, x, y, w, h) { rr(c, x, y, w, h, 6, '#2f5d4a', { sh: 5 }); c.save(); c.beginPath(); c.rect(x + 1, y + 1, w - 2, h - 2); c.clip(); for (let i = 0; i < w; i += 44) { c.fillStyle = 'rgba(180,71,47,.75)'; c.fillRect(x + i, y, 13, h); c.fillStyle = 'rgba(233,185,73,.8)'; c.fillRect(x + i + 26, y, 4, h); } for (let j = 0; j < h; j += 44) { c.fillStyle = 'rgba(180,71,47,.55)'; c.fillRect(x, y + j, w, 13); c.fillStyle = 'rgba(233,185,73,.7)'; c.fillRect(x, y + j + 26, w, 4); } c.restore(); }
// Origin at the neck. st.legs draws a whole body, otherwise the torso runs off the bottom.
function dude(c, k, x, y, s, st = {}) {
  at(c, x, y, st.rot || 0, s * (st.flip || 1), s, () => {
    if (st.legs) { const sw = st.step || 0; for (const q of [-1, 1]) { strip(c, seg([q * 62, 300], [q * 70 + q * sw * 20, 470 + Math.max(0, q * sw) * -36]), st.kilt ? k.skin : st.legs, st.kilt ? 50 : 84, { sh: 7 }); ell(c, q * 84 + q * sw * 20, 500 + Math.max(0, q * sw) * -36, 64, 30, C.ink, { sh: 6 }); } }
    blob(c, st.legs ? [[-60, -10], [-150, 40], [-170, 170], [-150, 330], [150, 330], [170, 170], [150, 40], [60, -10]] : [[-60, -10], [-160, 40], [-200, 170], [-210, 560], [-220, 1500], [220, 1500], [210, 560], [200, 170], [160, 40], [60, -10]], k.coat, { sh: 13 });
    rr(c, -42, -44, 84, 72, 24, k.skinDk, { sh: 0 });
    if (k.coat === C.white) for (let i = 0; i < 4; i++) for (const q of [-1, 1]) ell(c, q * 38, 76 + i * 74, 13, 13, C.tomato, { sh: 3, seed: i });
    if (k === BULLY) { blob(c, [[-84, -6], [0, 70], [84, -6], [40, -30], [-40, -30]], k.skin, { sh: 0 }); rr(c, -200, 236, 400, 44, 4, C.mustard, { sh: 0, edge: 0 }); }
    if (k.coat === C.mustard) { blob(c, [[-120, 4], [0, 96], [120, 4], [70, 92], [0, 124], [-70, 92]], '#b98522', { sh: 5 }); for (const q of [-1, 1]) strip(c, seg([q * 30, 96], [q * 34, 176]), C.paper, 9, { sh: 3 }); }
    if (st.collar) for (const q of [-1, 1]) poly(c, [[q * 20, 6], [q * 176, 30], [q * 120, 150]], C.tomatoHi, { sh: 6 });
    if (st.kilt) { const g = st.kilt; at(c, 0, 262, 0, g, g, () => { c.save(); poly(c, [[-160, 0], [160, 0], [206, 170], [-206, 170]], '#2f5d4a', { sh: 9 }); c.beginPath(); c.moveTo(-160, 0); c.lineTo(160, 0); c.lineTo(206, 170); c.lineTo(-206, 170); c.closePath(); c.clip(); tartan(c, -210, 0, 420, 172); c.restore(); ell(c, 0, 76, 42, 46, C.paper, { sh: 6 }); for (const q of [-18, 0, 18]) strip(c, seg([q, 92], [q, 140]), C.ink, 7, { sh: 2 }); }); }
    at(c, 0, -148 + (st.hy || 0), st.hr || 0, 1, 1, () => head(c, k, st));
    st.held && st.held(c);
    const sl = k.coat; if (st.l) arm(c, [-156, 92], st.l, sl, k, { flip: -1, bend: st.bl ?? 50 }); if (st.r) arm(c, [156, 92], st.r, sl, k, { bend: -(st.br ?? 50) });
    st.over && st.over(c);
  });
}
function goose(c, x, y, s, { honk = 0, look = 1, wing = 0, tag = 0, tagRot = 0 } = {}) {
  at(c, x, y, 0, s * look, s, () => {
    for (const q of [-20, 34]) strip(c, seg([q, 60], [q, 116], [q + 30, 118]), '#e0822b', 14, { sh: 4 });
    blob(c, [[-190, -40], [-120, -10], [-90, 60], [30, 84], [120, 30], [110, -50], [20, -84], [-80, -66]], C.white, { sh: 11 });
    strip(c, curve([92, -20], [140, -130], [96, -230]), C.white, 62, { sh: 8 }); ell(c, 104, -250, 56, 48, C.white, { sh: 8 });
    if (honk > 0.05) { poly(c, [[146, -262], [236, -284 - honk * 22], [150, -236]], '#e0822b', { sh: 4 }); poly(c, [[146, -246], [226, -222 + honk * 26], [140, -226]], '#c96c1c', { sh: 4 }); } else poly(c, [[146, -268], [232, -244], [146, -226]], '#e0822b', { sh: 4 });
    ell(c, 118, -262, 13, 15, C.ink, { sh: 0 }); strip(c, seg([92, -288], [140, -276]), C.ink, 9, { sh: 0 });
    at(c, -20, -20, -0.2 - wing, 1, 1, () => blob(c, [[40, -30], [-40, -46], [-170, -10], [-90, 34], [20, 36]], C.paper2, { sh: 7 }));
    if (tag) at(c, 112, -150, tagRot, look * tag, tag, () => { strip(c, seg([0, 0], [0, 30]), C.ink2, 5, { sh: 2 }); rr(c, -150, 28, 300, 74, 8, C.paper, { sh: 9 }); text(c, 'mapetite.fun', 0, 80, 50, { color: C.ink2, bold: 1 }); });
  });
}
function curry(c, x, y, s, { flags = 0, steam = 0 } = {}) {
  at(c, x, y, 0, s, s, () => {
    if (steam) for (let i = 0; i < 3; i++) { const q = (steam * 0.7 + i / 3) % 1; c.save(); c.globalAlpha = 0.5 * Math.sin(q * Math.PI); strip(c, curve([-70 + i * 70, -70 - q * 130], [-40 + i * 70 + 20 * Math.sin(steam * 4 + i), -110 - q * 130], [-70 + i * 70, -150 - q * 130]), C.white, 18, { sh: 0 }); c.restore(); }
    blob(c, [[-220, -36], [0, -60], [220, -36], [150, 74], [0, 104], [-150, 74]], C.teal, { sh: 15 }); ell(c, 0, -36, 220, 54, C.paper2, { sh: 0 }); ell(c, 0, -34, 196, 44, '#e2732c', { sh: 0 });
    for (const [a, b, r] of [[-110, -38, 34], [-40, -52, 36], [36, -36, 40], [112, -46, 32], [-10, -22, 30]]) ell(c, a, b, r, r * 0.66, '#c4551f', { sh: 4, seed: r }); c.strokeStyle = 'rgba(255,246,225,.9)'; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(-140, -26); c.bezierCurveTo(-60, -70, 20, 10, 140, -34); c.stroke();
    for (const [a, b] of [[-70, -42], [70, -28], [10, -50]]) ell(c, a, b, 11, 7, C.olive, { sh: 0, edge: 0 });
    if (flags) [[-110, 'sco'], [0, 'in'], [110, 'pk']].forEach(([a, f], i) => { const g = pop(flags, i * 0.1 + 0.01, 0.25); if (g) at(c, a, -46, (i - 1) * 0.12, g, g, () => { rr(c, -4, -170, 8, 170, 2, '#9a6a42', { sh: 3 }); flag(c, f, 2, -170, 120, 78); }); });
  });
}
function flag(c, f, x, y, w, h) {
  rr(c, x, y, w, h, 3, f === 'sco' ? '#2c67a8' : f === 'pk' ? '#1f5a37' : C.white, { sh: 6 }); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
  if (f === 'sco') { c.strokeStyle = C.white; c.lineWidth = h * 0.2; c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y + h); c.moveTo(x + w, y); c.lineTo(x, y + h); c.stroke(); }
  if (f === 'in') { c.fillStyle = '#e88a2a'; c.fillRect(x, y, w, h / 3); c.fillStyle = '#2f7d3c'; c.fillRect(x, y + (h * 2) / 3, w, h / 3); c.strokeStyle = '#27408b'; c.lineWidth = h * 0.03; c.beginPath(); c.arc(x + w / 2, y + h / 2, h * 0.14, 0, TAU); for (let i = 0; i < 12; i++) { c.moveTo(x + w / 2, y + h / 2); c.lineTo(x + w / 2 + Math.cos(i * TAU / 12) * h * 0.14, y + h / 2 + Math.sin(i * TAU / 12) * h * 0.14); } c.stroke(); }
  if (f === 'pk') { c.fillStyle = C.white; c.fillRect(x, y, w / 4, h); c.beginPath(); c.arc(x + w * 0.62, y + h * 0.5, h * 0.3, 0, TAU); c.fill(); c.fillStyle = '#1f5a37'; c.beginPath(); c.arc(x + w * 0.67, y + h * 0.44, h * 0.27, 0, TAU); c.fill(); c.fillStyle = C.white; c.save(); c.translate(x + w * 0.74, y + h * 0.33); c.rotate(0.3); c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = h * (i % 2 ? 0.04 : 0.1); c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.fill(); c.restore(); }
  c.restore();
}
function plane(c, x, y, s, rot, door) { at(c, x, y, rot, s, s, () => {
  poly(c, [[-430, -40], [-540, -230], [-450, -230], [-330, -70]], C.tomato, { sh: 9 }); blob(c, [[-470, -30], [-330, -100], [200, -110], [400, -60], [450, 10], [380, 70], [100, 104], [-300, 70]], C.white, { sh: 18 }); rr(c, -430, 4, 860, 24, 8, C.tomato, { sh: 0 });
  for (let i = 0; i < 6; i++) ell(c, -90 + i * 62, -44, 20, 24, '#7fb0c2', { sh: 2, seed: i }); blob(c, [[330, -62], [392, -52], [424, -14], [340, -16]], '#7fb0c2', { sh: 2 }); rr(c, -250, -76, 104, 150, 14, door ? C.ink : C.paper2, { sh: door ? 0 : 4 }); poly(c, [[-60, 40], [110, 40], [-90, 230], [-180, 230]], C.ink3, { sh: 12 }); ell(c, 40, 100, 70, 34, C.ink2, { sh: 8 }); }); }
