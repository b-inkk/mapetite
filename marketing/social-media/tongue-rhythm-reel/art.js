// Paper cut-outs for the tongue reel. Each sprite is drawn once, bottom centre at (w/2, h), then only copied.
const SPR = {};
const sprite = (name, w, h, fn) => { const o = new OffscreenCanvas(w, h), c = o.getContext('2d'); c.translate(w / 2, h); fn(c); SPR[name] = o; };
const put = (c, name, x, y, s, flip = 1) => { const o = SPR[name]; c.save(); c.translate(x, y); c.scale(s * flip, s); c.drawImage(o, -o.width / 2, -o.height); c.restore(); };
const dots = (c, n, seed, fn) => { for (let i = 0; i < n; i++) fn(hash(i, seed), hash(i, seed, 2), hash(i, seed, 3), i); };

function makeFood() {
  sprite('gelato', 210, 280, (c) => {
    poly(c, [[-48, -140], [48, -140], [0, -12]], '#d9a05a', { sh: 6 });
    c.strokeStyle = 'rgba(130,80,30,.5)'; c.lineWidth = 4; for (const k of [-1, 1]) for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(k * (40 - i * 26), -134); c.lineTo(k * (-6 - i * 9) + 0, -50 - i * 28); c.stroke(); }
    ell(c, 0, -158, 62, 48, '#f2a7b4', { sh: 6 }); ell(c, -8, -204, 48, 42, '#f8ead0', { sh: 5 }); ell(c, 10, -240, 32, 28, '#a9d6b8', { sh: 4 }); ell(c, 18, -264, 11, 11, C.tomato, { sh: 2 });
  });
  sprite('pizza', 230, 250, (c) => { c.save(); c.translate(0, -16);
    poly(c, [[-88, -196], [88, -196], [0, 0]], C.cheese, { sh: 6 }); blob(c, [[-98, -214], [0, -234], [98, -214], [94, -184], [0, -202], [-94, -184]], C.crust, { sh: 4 });
    for (const [x, y] of [[-34, -158], [36, -150], [2, -102]]) ell(c, x, y, 21, 20, C.tomato, { sh: 2 }); for (const [x, y] of [[4, -164], [-16, -116], [18, -64]]) ell(c, x, y, 11, 7, C.olive, { sh: 1, edge: 0 }); c.restore(); });
  sprite('taco', 260, 200, (c) => { ell(c, 0, -74, 100, 84, '#f0c25e', { sh: 6 });
    dots(c, 12, 4, (a, b, d, i) => ell(c, -80 + i * 14.5, -118 - 26 * Math.sin((i / 11) * Math.PI) + a * 12, 18, 15, [C.olive, C.tomato, '#8a5230', '#f8f1e2'][i % 4], { sh: 2, edge: 0 }));
    piece(c, [...ellPts(0, -50, 112, 92, Math.PI, TAU), [112, -28], [-112, -28]], '#e8ae45', { sh: 5 }); dots(c, 9, 8, (a, b) => ell(c, -76 + a * 152, -48 - b * 48, 6, 4, 'rgba(150,90,20,.45)', { sh: 0, edge: 0, grain: false })); });
  sprite('chilli', 200, 260, (c) => { blob(c, [[-36, -206], [36, -206], [44, -130], [16, -48], [-30, -10], [-14, -70], [-40, -140]], '#cf2f20', { sh: 6 }); strip(c, curve([-16, -186], [-22, -120], [-2, -64]), 'rgba(255,190,160,.7)', 9, { sh: 0 }); blob(c, [[-42, -210], [0, -228], [42, -210], [20, -190], [0, -200], [-20, -190]], C.olive, { sh: 3 }); strip(c, curve([0, -214], [0, -240], [20, -250]), C.olive, 12, { sh: 2 }); });
  sprite('dango', 160, 280, (c) => { strip(c, seg([0, -8], [0, -268]), '#c79a5c', 10, { sh: 3 }); ell(c, 0, -84, 44, 40, '#a9c47a', { sh: 5 }); ell(c, 0, -156, 44, 40, '#fbf3e2', { sh: 5 }); ell(c, 0, -226, 44, 40, '#f3a9bb', { sh: 5 }); });
  sprite('onigiri', 230, 230, (c) => { blob(c, [[0, -206], [44, -168], [96, -62], [78, -16], [0, -8], [-78, -16], [-96, -62], [-44, -168]], '#fdf8ec', { sh: 7 }); dots(c, 26, 6, (a, b) => ell(c, -62 + a * 124, -30 - b * 120 * (1 - Math.abs(a - 0.5)), 7, 4, 'rgba(190,175,150,.35)', { sh: 0, edge: 0, grain: false })); rr(c, -40, -78, 80, 74, 6, '#2f3d35', { sh: 3 }); for (const k of [-1, 1]) { ell(c, k * 22, -104, 6, 8, C.ink, { sh: 0, edge: 0, grain: false }); ell(c, k * 42, -92, 10, 6, '#f3a9bb', { sh: 0, edge: 0, grain: false }); } strip(c, curve([-9, -96], [0, -88], [9, -96]), C.ink, 4, { sh: 0 }); });
  sprite('macaron', 230, 190, (c) => { rr(c, -84, -74, 168, 52, 26, '#e88fa6', { sh: 6 }); rr(c, -76, -94, 152, 26, 12, '#fff6e6', { sh: 2 }); piece(c, [...ellPts(0, -92, 88, 72, Math.PI, TAU), [88, -84], [-88, -84]], '#f2a3b7', { sh: 4 }); strip(c, curve([-54, -120], [-30, -150], [6, -152]), 'rgba(255,240,245,.7)', 10, { sh: 0 }); });
  sprite('croissant', 260, 190, (c) => { const k = [[-92, -44, 34, 30, 0.5], [92, -44, 34, 30, -0.5], [-60, -84, 44, 38, 0.3], [60, -84, 44, 38, -0.3], [0, -104, 52, 48, 0]]; for (const [x, y, a, b, r] of k) at(c, x, y, r, 1, 1, () => { ell(c, 0, 0, a, b, '#d9913f', { sh: 5 }); strip(c, curve([-a * 0.5, -b * 0.3], [0, -b * 0.8], [a * 0.5, -b * 0.3]), 'rgba(255,220,150,.6)', 7, { sh: 0 }); }); });
}

function makeScenery() {
  const house = (name, wall, roof, shutter, laundry) => sprite(name, 420, 680, (c) => { rr(c, -165, -560, 330, 560, 4, wall, { sh: 10 }); poly(c, [[-195, -552], [195, -552], [150, -640], [-150, -640]], roof, { sh: 6 }); for (const y of [-490, -330]) for (const x of [-90, 90]) { rr(c, x - 34, y, 68, 96, 30, '#5b4a3d', { sh: 1 }); rr(c, x - 64, y, 28, 96, 3, shutter, { sh: 2 }); rr(c, x + 36, y, 28, 96, 3, shutter, { sh: 2 }); } rr(c, -48, -170, 96, 170, 40, shutter, { sh: 3 }); if (laundry) { strip(c, curve([-150, -366], [0, -340], [150, -366]), C.ink, 4, { sh: 0 }); [C.white, C.tomato, C.mint, C.mustardHi].forEach((q, i) => rr(c, -124 + i * 64, -354, 46, 54, 3, q, { sh: 2 })); } });
  house('nap1', '#efb56a', C.tomato, C.teal, true); house('nap2', '#e79a8c', '#9c5136', C.olive, true); house('mex1', '#e46f4e', '#7a3f6b', C.teal, false); house('mex2', '#49a39b', '#d99a2b', '#c8442f', false);
  const tree = (name, trunk, leaf, leaf2, fruit) => sprite(name, 380, 560, (c) => { strip(c, curve([0, 0], [16, -150], [-6, -300]), trunk, 34); ell(c, -70, -340, 100, 90, leaf, { sh: 8 }); ell(c, 74, -350, 104, 96, leaf2, { sh: 8 }); ell(c, 0, -440, 120, 98, leaf, { sh: 8 }); dots(c, 15, 5, (a, b) => ell(c, -130 + a * 260, -290 - b * 220, 15, 17, fruit, { sh: 2 })); });
  tree('lemon', '#80603f', '#71864a', '#87995a', '#f5d347'); tree('sakura', '#5a4038', '#f0a5b9', '#f7c3cf', '#fbe3e8'); tree('paristree', '#6a5040', '#7c8f4f', '#93a562', '#e2c667');
  sprite('cactus', 340, 560, (c) => { strip(c, seg([0, 0], [0, -470]), '#5f8b56', 96); strip(c, new Path2D('M0-180H-112V-330'), '#5f8b56', 62); strip(c, new Path2D('M0-130H110V-270'), '#6b9a60', 58); dots(c, 20, 9, (a, b) => { const x = -30 + a * 60, y = -40 - b * 440; strip(c, seg([x - 7, y], [x, y - 9], [x + 7, y]), '#e6edc4', 4, { sh: 0 }); }); ell(c, 6, -512, 30, 20, '#ef7fa0', { sh: 4 }); });
  sprite('lantern', 240, 620, (c) => { strip(c, seg([0, 0], [0, -600], [70, -600]), '#4b3428', 18); c.fillStyle = 'rgba(255,190,90,.25)'; c.beginPath(); c.arc(56, -480, 62, 0, 7); c.fill(); ell(c, 56, -480, 56, 76, '#e04a35', { sh: 6 }); for (const y of [-530, -505, -480, -455, -430]) strip(c, curve([10, y], [56, y + 10], [102, y]), 'rgba(90,20,10,.4)', 4, { sh: 0 }); rr(c, 26, -566, 60, 16, 4, '#3a2c22', { sh: 2 }); rr(c, 26, -412, 60, 16, 4, '#3a2c22', { sh: 2 }); });
  sprite('torii', 460, 560, (c) => { strip(c, seg([-130, 0], [-112, -440]), '#cf3f2b', 44); strip(c, seg([130, 0], [112, -440]), '#cf3f2b', 44); rr(c, -170, -380, 340, 34, 4, '#cf3f2b'); blob(c, [[-220, -490], [0, -460], [220, -490], [200, -430], [0, -420], [-200, -430]], '#b53423', { sh: 8 }); });
  sprite('cafe', 480, 560, (c) => { rr(c, -200, -520, 400, 520, 4, '#e8dcc2', { sh: 10 }); rr(c, -160, -230, 210, 190, 4, '#75999b', { sh: 2 }); rr(c, 76, -240, 84, 240, 4, C.teal, { sh: 2 }); for (let i = 0; i < 8; i++) poly(c, [[-200 + i * 50, -330], [-150 + i * 50, -330], [-162 + i * 54, -236], [-216 + i * 54, -236]], i % 2 ? C.white : C.tomato, { sh: 3 }); for (const x of [-120, 0, 120]) rr(c, x - 30, -470, 60, 96, 4, '#75999b', { sh: 2 }); });
  sprite('lamp', 160, 600, (c) => { strip(c, seg([0, 0], [0, -470]), '#3a4440', 20); rr(c, -30, -20, 60, 20, 4, '#3a4440'); c.fillStyle = 'rgba(255,225,140,.3)'; c.beginPath(); c.arc(0, -520, 74, 0, 7); c.fill(); rr(c, -28, -566, 56, 84, 12, '#ffe9a6', { sh: 4 }); poly(c, [[-38, -562], [38, -562], [0, -596]], '#3a4440', { sh: 2 }); });
  // The one advert: a small roadside signpost.
  sprite('post', 360, 430, (c) => { strip(c, seg([0, 0], [0, -400]), '#80603f', 22); poly(c, [[-150, -380], [110, -380], [158, -330], [110, -280], [-150, -280]], C.paper, { sh: 6 }); text(c, 'mapetite.fun', -6, -316, 46, { bold: 1 }); });
}

/* ---------- worlds ---------- */
const HZ = 610;
const WORLDS = [
  { name: 'NAPLES', col: '#4f8a86', sky: ['#9fd3dc', '#f8e5bd'], ground: ['#d8c38f', '#cfb87f'], road: '#5d4a3f', props: ['nap1', 'lemon', 'nap2', 'lemon'] },
  { name: 'MEXICO', col: '#d8612f', sky: ['#f2a24a', '#fbdc96'], ground: ['#dd9f5c', '#d3924c'], road: '#5c3f38', props: ['mex1', 'cactus', 'mex2', 'cactus'] },
  { name: 'OSAKA', col: '#b0507c', sky: ['#2c3561', '#7f6396'], ground: ['#586a5f', '#4f6157'], road: '#33303f', props: ['sakura', 'lantern', 'torii', 'lantern'], night: 1 },
  { name: 'PARIS', col: '#3f6fa8', sky: ['#7fb4dc', '#f6d5cf'], ground: ['#a8b777', '#9dad6b'], road: '#51525a', props: ['cafe', 'lamp', 'paristree', 'lamp'] },
];
function makeBackdrops() {
  WORLDS.forEach((w, i) => { const o = new OffscreenCanvas(W, HZ + 6), c = o.getContext('2d'), g = c.createLinearGradient(0, 0, 0, HZ); g.addColorStop(0, w.sky[0]); g.addColorStop(1, w.sky[1]); c.fillStyle = g; c.fillRect(0, 0, W, HZ + 6); c.fillStyle = grainPat; c.fillRect(0, 0, W, HZ + 6);
    const cloud = (x, y, s) => blob(c, [[x - 90 * s, y], [x - 50 * s, y - 38 * s], [x, y - 52 * s], [x + 56 * s, y - 34 * s], [x + 96 * s, y], [x, y + 12 * s]], C.white, { sh: 5 });
    if (i === 0) { ell(c, 890, 150, 66, 66, C.mustardHi, { sh: 4 }); cloud(190, 130, 1.1); cloud(660, 90, 0.8); blob(c, [[200, 620], [420, 500], [520, 424], [566, 436], [610, 420], [720, 510], [960, 620]], '#8a8fa3', { sh: 8 }); blob(c, [[520, 424], [566, 438], [610, 420], [640, 450], [580, 470], [500, 452]], '#b4684f', { sh: 0 }); ell(c, 566, 392, 34, 24, '#e9dfcf', { sh: 2 }); ell(c, 592, 356, 26, 20, '#f3eadb', { sh: 2 }); c.fillStyle = '#5fa3ad'; c.fillRect(0, 578, W, 40); }
    if (i === 1) { ell(c, 540, 470, 150, 150, '#f6d15e', { sh: 4 }); poly(c, [[-40, 620], [180, 470], [330, 540], [470, 620]], '#a85a4c'); poly(c, [[620, 620], [840, 440], [1120, 620]], '#94504b'); for (let r = 0; r < 2; r++) { const y = 60 + r * 76; strip(c, curve([-20, y], [540, y + 76], [1100, y]), C.ink, 3, { sh: 0 }); for (let k = 0; k < 13; k++) { const u = (k + 0.5) / 13, x = -20 + 1120 * u, yy = y + 152 * u * (1 - u); rr(c, x - 32, yy, 64, 52, 3, [C.tomato, C.teal, C.mustardHi, '#d76a95', C.white][(k + r * 2) % 5], { sh: 2 }); } } }
    if (i === 2) { ell(c, 840, 170, 74, 74, '#fdf2cf', { sh: 0 }); dots(c, 46, 3, (a, b, d) => { c.fillStyle = 'rgba(255,246,215,.85)'; c.beginPath(); c.arc(a * W, b * 440, 1.5 + d * 3, 0, 7); c.fill(); }); poly(c, [[-60, 620], [300, 430], [660, 620]], '#454a73'); for (const [x, y, s] of [[640, 620, 1.1], [640, 540, 0.85], [640, 470, 0.6]]) { rr(c, x - 84 * s, y - 62 * s, 168 * s, 64 * s, 2, '#e9dfcf', { sh: 3 }); blob(c, [[x - 130 * s, y - 56 * s], [x - 70 * s, y - 92 * s], [x + 70 * s, y - 92 * s], [x + 130 * s, y - 56 * s]], '#3f6b63', { sh: 4 }); } }
    if (i === 3) { cloud(220, 120, 1.2); cloud(860, 170, 0.9); for (let k = 0; k < 12; k++) { const h = 60 + 60 * hash(k, 8); rr(c, k * 96 - 30, 620 - h, 100, h, 2, ['#cdbfae', '#bdb0a6', '#d8cbb6'][k % 3], { sh: 3 }); poly(c, [[k * 96 - 36, 622 - h], [k * 96 + 76, 622 - h], [k * 96 + 56, 592 - h], [k * 96 - 16, 592 - h]], '#76829a', { sh: 2 }); }
      const e = (y) => 8 + 112 * Math.pow((y - 96) / 520, 2.3), L = [], R = []; for (let y = 96; y <= 620; y += 20) { L.push([560 - e(y), y]); R.unshift([560 + e(y), y]); } piece(c, [...L, ...R], '#7b6254', { sh: 7 }); c.strokeStyle = 'rgba(255,240,215,.35)'; c.lineWidth = 3; for (let y = 200; y < 600; y += 34) { c.beginPath(); c.moveTo(560 - e(y), y); c.lineTo(560 + e(y + 34), y + 34); c.moveTo(560 + e(y), y); c.lineTo(560 - e(y + 34), y + 34); c.stroke(); } rr(c, 500, 310, 120, 20, 3, '#6b5348', { sh: 3 }); rr(c, 480, 450, 160, 22, 3, '#6b5348', { sh: 3 }); }
    w.back = o; });
}

/* ---------- characters ---------- */
const BITTEN = new Path2D('M31.3 61C25.5 52 11 41 11 26A20 20 0 0 1 23.41 7.5A13 13 0 0 0 41.24 11.1A13 13 0 0 0 50.99 26.45A20 20 0 0 1 51 26C51 41 36.5 52 31.3 61Z');
// The sign holder is the game's own bitten pin.
function mascot(c, x, y, t, beat, sign, shock) {
  const bob = Math.abs(Math.sin(beat * Math.PI)) * 16;
  at(c, x, y, Math.sin(beat * Math.PI) * 0.05, 1, 1, () => {
    for (const k of [-1, 1]) { strip(c, seg([k * 20, -44 - bob], [k * 24, -8]), C.ink, 9, { sh: 0 }); ell(c, k * 30, -6, 20, 11, C.tomato, { sh: 2 }); }
    c.translate(0, -bob); const u = sign.u;
    for (const k of [-1, 1]) strip(c, curve([k * 50, -120], [k * 96, -150], [k * 84, -222]), C.ink, 9, { sh: 0 });
    c.save(); c.translate(-31.3 * 3.1, -61 * 3.1 - 24); c.scale(3.1, 3.1); c.shadowColor = 'rgba(40,22,8,.4)'; c.shadowBlur = 14; c.shadowOffsetY = 8; c.fillStyle = C.tomato; c.fill(BITTEN); c.shadowColor = 'transparent'; c.fillStyle = grainPat; c.fill(BITTEN); c.restore();
    for (const k of [-1, 1]) { ell(c, k * 23 - 2, -142, 16, shock ? 20 : 17, C.white, { sh: 0, edge: 0, grain: false }); ell(c, k * 23 + 2, -140, 7, 8, C.ink, { sh: 0, edge: 0, grain: false }); }
    if (shock) ell(c, 0, -98, 13, 17, '#5d1f14', { sh: 0, edge: 0 }); else strip(c, curve([-18, -108], [0, -90], [18, -108]), '#5d1f14', 6, { sh: 0 });
    at(c, 0, -268, 0.03 * Math.sin(t * 3), 1, Math.max(0.02, u), () => { rr(c, -134, -66, 268, 132, 6, sign.ad ? C.paper : '#d8ab6e', { sh: 7 }); const ls = sign.text.split('\n'), z = sign.ad ? 42 : Math.min(54, 410 / Math.max(...ls.map((l) => l.length))); c.font = '100px "Fell"'; const fit = Math.min(z, 23200 / Math.max(...ls.map((l) => c.measureText(l).width))); ls.forEach((l, i) => text(c, l, 0, (ls.length === 1 ? 14 : -10 + i * 50), fit, { bold: 1.5 })); if (!sign.ad && !sign.plain) text(c, 'mapetite', 122, 56, 19, { align: 'right', color: C.ink2, style: 'italic' }); });
  });
}
function gull(c, x, y, s, t, { fly = 0, hat = -1, mouth = 0, look = -1 } = {}) {
  at(c, x, y, fly ? 0.12 * Math.sin(t * 9) : 0.03 * Math.sin(t * 2.4), s, s, () => {
    if (!fly) for (const k of [-24, 22]) { strip(c, seg([k, -60], [k, -6]), '#e58a2c', 10, { sh: 0 }); strip(c, seg([k - 24, -4], [k, -12], [k + 12, -4]), '#e58a2c', 9, { sh: 0 }); }
    if (fly) { const a = Math.sin(t * 18); for (const [k, q] of [[1, '#8a949e'], [-1, '#9aa4ae']]) at(c, 26 + k * 10, -170, a * 0.28 * k + (k < 0 ? 0.42 : 0.15), 1, 1, () => blob(c, [[-46, 20], [-34, -120], [40, -250], [150, -320], [128, -200], [96, -90], [60, 24]], q, { sh: 7 })); }
    blob(c, [[92, -150], [150, -130], [140, -108], [80, -94]], '#58606a', { sh: 3 });
    ell(c, 0, -130, 112, 82, '#fbf7ee', { sh: 9 }); ell(c, -62, -226, 62, 60, '#fbf7ee', { sh: 4 });
    ell(c, -40, -180, 54, 56, '#fbf7ee', { sh: 0, edge: 0 });
    if (!fly) blob(c, [[-26, -168], [60, -176], [136, -136], [70, -96], [-10, -106]], '#9aa4ae', { sh: 4 });
    blob(c, [[-108, -236], [-178, -216], [-186, -198 - mouth * 6], [-112, -206 - mouth * 4]], '#f0a02f', { sh: 3 }); if (mouth) blob(c, [[-106, -204], [-168, -186 + mouth * 20], [-104, -190 + mouth * 8]], '#e08a22', { sh: 2 });
    ell(c, -78, -240, 19, 21, '#fff', { sh: 1, edge: 0 }); ell(c, -78 + look * 9, -237, 9, 11, '#20170f', { sh: 0, edge: 0, grain: false }); strip(c, seg([-104, -268], [-56, -254]), '#3a2c22', 8, { sh: 0 });
    if (hat === 1) { ell(c, -58, -276, 122, 24, C.mustard, { sh: 5 }); ell(c, -58, -304, 52, 42, C.mustardHi, { sh: 3 }); strip(c, curve([-108, -288], [-58, -274], [-8, -288]), C.tomato, 10, { sh: 0 }); }
    if (hat === 2) { strip(c, curve([-118, -262], [-62, -290], [-8, -254]), '#fbf3e2', 17, { sh: 3 }); ell(c, -64, -276, 10, 10, '#cf2f20', { sh: 0, edge: 0 }); }
    if (hat === 3) { blob(c, [[-122, -272], [-90, -318], [-26, -318], [0, -268], [-60, -262]], '#a5332b', { sh: 4 }); strip(c, seg([-58, -316], [-54, -332]), '#a5332b', 9, { sh: 0 }); strip(c, curve([-112, -192], [-96, -182], [-84, -196]), C.ink, 7, { sh: 0 }); }
  });
}
// Mouth: lips, teeth and a tongue that reaches to (tx, ty). heat 0..1 reddens the face.
function face(c, tx, ty, { heat = 0, open = 1, sad = 0, t = 0 } = {}) {
  const mix = (a, b) => `rgb(${[0, 1, 2].map((i) => Math.round(lerp(a[i], b[i], heat)))})`, skin = mix([240, 184, 92], [226, 92, 62]), lip = mix([201, 72, 62], [170, 32, 28]);
  blob(c, [[-120, 1990], [-90, 1560], [120, 1390], [540, 1326], [960, 1390], [1170, 1560], [1200, 1990]], skin, { sh: 22, edge: 0.5 });
  for (const x of [150, 930]) ell(c, x, 1560, 84, 58, heat > 0.3 ? 'rgba(160,20,10,.35)' : 'rgba(226,100,80,.35)', { sh: 0, edge: 0, grain: false });
  const cx = 540, cy = 1528, rx = 262, ry = 112 * open + 22;
  blob(c, [[cx - rx - 46, cy - 8 + sad * 40], [cx - 150, cy - ry - 42], [cx - 46, cy - ry - 34], [cx, cy - ry - 22], [cx + 46, cy - ry - 34], [cx + 150, cy - ry - 42], [cx + rx + 46, cy - 8 + sad * 40], [cx + 150, cy + ry + 44], [cx, cy + ry + 58], [cx - 150, cy + ry + 44]], lip, { sh: 9, edge: 0.4 });
  strip(c, curve([cx - 110, cy + ry + 30], [cx, cy + ry + 46], [cx + 110, cy + ry + 30]), 'rgba(255,220,205,.4)', 12, { sh: 0 });
  const hole = toPath(ellPts(cx, cy, rx, ry), 3, 3); c.fillStyle = '#4a1417'; c.fill(hole); c.save(); c.clip(hole);
  for (let i = -3; i < 4; i++) rr(c, cx + i * 74 - 35, cy - ry - 26, 70, 72 - Math.abs(i) * 5, 14, '#fff8ea', { sh: 3 }); c.restore();
  // tongue: a tapered ribbon from the floor of the mouth to its tip
  const bx = cx, by = cy + ry - 8, dx = tx - bx, n = 20, L = [], R = [], mid = [];
  for (let i = 0; i <= n; i++) { const u = i / n, px = bx + dx * (u * u * 0.55 + u * 0.45), py = lerp(by, ty, u), a = Math.atan2(ty - by, dx * (0.45 + 1.1 * u)), w = u < 0.8 ? lerp(104, 84, u) : 88 * Math.sqrt(Math.max(0, 1 - Math.pow((u - 0.8) / 0.2, 2) * 0.96)); L.push([px + Math.sin(a) * w, py - Math.cos(a) * w]); R.unshift([px - Math.sin(a) * w, py + Math.cos(a) * w]); if (u < 0.84) mid.push([px, py]); }
  c.save(); const body = new Path2D(); body.rect(0, 0, W, cy); body.addPath(hole); c.clip(body); piece(c, [...L, ...R], heat > 0.3 ? '#e2474f' : '#ef7f8c', { sh: 10, edge: 0.45, amp: 1 }); strip(c, seg(...mid), 'rgba(170,40,60,.42)', 9, { sh: 0 });
  strip(c, seg(...mid.slice(8).map(([x, y]) => [x - 46, y - 2])), 'rgba(255,225,228,.5)', 13, { sh: 0 }); c.restore();
}
