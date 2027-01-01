// The soundtrack, synthesised from score.js: old traditional tunes in new arrangements, no samples. node music.cjs -> out/music.wav
const path = require('path'), K = '../hawaiian-pizza-reel/audio/vendor/', S = require('./score.js'), { SR, Bus, rng, reverb } = require(K + 'audio/dsp'), I = require(K + 'audio/instruments'), MIX = require(K + 'audio/mix'), { m } = require(K + 'music');
const N = Math.round(S.DURATION * SR), bass = new Bus(N), drums = new Bus(N), keys = new Bus(N), lead = new Bus(N), sfx = new Bus(N), M = (n) => (typeof n === 'string' ? m(n) : n);
const memo = new Map(), get = (k, f) => { if (!memo.has(k)) memo.set(k, f()); return memo.get(k); };
const bs = (t, n, d = 0.3, g = 0.55) => bass.addMono(get(`b${n}${d}`, () => I.bass(M(n), d, { bright: 0.6, sub: 0.7 })), t, g);
const gt = (t, ns, d = 0.3, g = 0.2, st = 0.01) => ns.forEach((n, i) => keys.addMono(get(`g${n}${d}`, () => I.guitar(M(n), d, { bright: 0.75, seed: i + 1 })), t + i * st, g, -0.3 + i * 0.15));
const mr = (t, n, g = 0.4, p = 0.15) => lead.addMono(get(`m${n}`, () => I.marimba(M(n))), t, g, p), pz = (t, n, g = 0.4, p = -0.1) => keys.addMono(get(`p${n}`, () => I.pizz(M(n))), t, g, p);
const br = (t, n, d, g = 0.3, p = 0) => lead.addMono(get(`r${n}${d.toFixed(2)}`, () => I.brassNote(M(n), d, { bright: 1, stab: d < 0.3 })), t, g, p), box = (t, n, g = 0.3, p = 0) => lead.addMono(get(`x${n}`, () => I.musicBox(M(n))), t, g, p);
const ld = (t, n, d, g = 0.3) => lead.addMono(get(`l${n}${d.toFixed(2)}`, () => I.guitar(M(n), d, { bright: 0.95, sustain: 0.994, seed: 5 })), t, g, 0.1);
const kk = (t, g = 0.7) => drums.addMono(get('k', () => I.kick({ punch: 0.9, tail: 0.2 })), t, g), sn = (t, g = 0.3) => drums.addMono(get('s', () => I.snare({ snap: 0.8, decay: 0.1 })), t, g, 0.05), cl = (t, g = 0.3) => drums.addMono(get('c', () => I.clap()), t, g), sh = (t, g = 0.15) => drums.addMono(get('h', () => I.shaker(1)), t, g, -0.35), rim = (t, g = 0.25) => drums.addMono(get('ri', () => I.rim(1)), t, g, 0.3), gh = (t, g = 0.14) => drums.addMono(get('gh', () => I.ghungroo(1)), t, g, 0.4);
const sweep = (t, len, a, b, g = 0.4, p = 0) => sfx.addMono(I.noiseSweep(len, a, b), t, g, p);
const CH = { Am: ['A1', 'E2', ['A3', 'C4', 'E4']], Dm: ['D2', 'A1', ['A3', 'D4', 'F4']], E: ['E2', 'B1', ['G#3', 'B3', 'E4']], F: ['F2', 'C2', ['A3', 'C4', 'F4']], G: ['G1', 'D2', ['G3', 'B3', 'D4']], D: ['D2', 'A1', ['F#3', 'C4', 'D4']], C: ['C2', 'G1', ['G3', 'C4', 'E4']], G7: ['G1', 'D2', ['G3', 'B3', 'F4']], D7: ['D2', 'A1', ['A3', 'C4', 'F#4']] };

/* 1 Naples: mandolin-style tremolo tune over oompah and tambourine */
{ const b = S.b1, e = b / 3, t0 = S.t1, A = [['A5', 0, 2], ['A5', 2, 1], ['E5', 3, 2], ['E5', 5, 1], ['A5', 6, 2], ['A5', 8, 1], ['E5', 9, 2], ['E5', 11, 1], ['E5', 12, 2], ['E5', 14, 1], ['F5', 15, 2], ['F5', 17, 1], ['F5', 18, 1], ['G5', 19, 1], ['F5', 20, 1], ['F5', 21, 2], ['E5', 23, 1], ['E5', 24, 1], ['F5', 25, 1], ['E5', 26, 1], ['E5', 27, 2], ['D5', 29, 1], ['D5', 30, 1], ['E5', 31, 1], ['D5', 32, 1], ['D5', 33, 2], ['C5', 35, 1], ['C5', 36, 1], ['D5', 37, 1], ['C5', 38, 1], ['C5', 39, 2], ['B4', 41, 1], ['C5', 42, 2], ['B4', 44, 1], ['A4', 45, 3], ['A5', 48, 3]];
  for (const [n, o, d] of A) { ld(t0 + o * e, n, d * e * 1.5, 0.5); mr(t0 + o * e, M(n), 0.2); if (d > 1) for (let k = 1; k < d * 2; k++) ld(t0 + (o + k / 2) * e, n, e, 0.2); }
  ['Am', 'Am', 'Am', 'Am', 'Am', 'Am', 'Dm', 'Dm', 'Am', 'Am', 'Dm', 'Dm', 'Am', 'E', 'E', 'Am', 'Am', 'Am', 'E'].forEach((c, i) => { const t = t0 + (i - 1) * b, [r, f, v] = CH[c]; bs(t, i % 2 ? f : r, 0.25); kk(t, i % 2 ? 0.45 : 0.75); gt(t + 2 * e, v, 0.16, 0.2); gt(t + e, v, 0.12, 0.09); for (let k = 0; k < 3; k++) { sh(t + k * e, k ? 0.1 : 0.2); gh(t + k * e, k === 2 ? 0.2 : 0.1); } if (i % 2) cl(t, 0.22); }); }

/* 2 Mexico: two trumpets in thirds, strummed guitar */
{ const u = S.u2, t0 = S.t2, P = [[2.5, 'D5', .5], [3, 'D5', .5], [3.5, 'D5', .5], [4, 'G5', 1.4], [5.5, 'B5', .9], [6.5, 'D5', .5], [7, 'D5', .5], [7.5, 'D5', .5], [8, 'G5', 1.4], [9.5, 'B5', 2.2], [12.5, 'G5', .9], [13.5, 'G5', .5], [14, 'F#5', .5], [14.5, 'F#5', .5], [15, 'E5', .5], [15.5, 'E5', .5], [16, 'D5', 1.8], [18.5, 'D5', .5], [19, 'D5', .5], [19.5, 'D5', .5], [20, 'F#5', 1.4], [21.5, 'A5', .9], [22.5, 'D5', .5], [23, 'D5', .5], [23.5, 'D5', .5], [24, 'F#5', 1.4], [25.5, 'A5', 2.2], [28.5, 'D6', .9], [29.5, 'E6', .5], [30, 'D6', .5], [30.5, 'C6', .5], [31, 'B5', .5], [31.5, 'A5', .5], [32, 'B5', 1.2], [33.5, 'G5', 1.6]];
  const G = [55, 57, 59, 60, 62, 64, 66], under = (n) => { const all = []; for (let o = -12; o < 48; o += 12) G.forEach((g) => all.push(g + o)); all.sort((a, b) => a - b); return all[all.indexOf(M(n)) - 2]; };
  for (const [o, n, d] of P) { br(t0 + o * u, M(n) - 0, d * u, 0.34, -0.2); br(t0 + o * u + 0.008, under(n), d * u, 0.22, 0.3); mr(t0 + o * u, M(n), 0.16); }
  ['G', 'G', 'G', 'D', 'D', 'D', 'D', 'G'].forEach((c, i) => { const t = t0 + (4 + i * 4) * u, [r, f, v] = CH[c]; bs(t, r, 0.3); bs(t + 1.5 * u, f, 0.22); bs(t + 3 * u, r, 0.22); kk(t); kk(t + 3 * u, 0.5); sn(t + 2 * u, 0.26); gt(t + u, v, 0.18, 0.24); gt(t + 2 * u, v, 0.18, 0.17); gt(t + 3 * u, v, 0.18, 0.24); for (let k = 0; k < 8; k++) sh(t + k * u / 2, k % 2 ? 0.1 : 0.19); rim(t + 1.5 * u); rim(t + 3 * u); }); }

/* 3 Osaka: koto-like plucks and a music box, slow drum */
{ const b = S.b3, t0 = S.t3, P = [[0, 'A5'], [1, 'A5'], [2, 'B5'], [4, 'A5'], [5, 'A5'], [6, 'B5'], [8, 'A5'], [9, 'B5'], [10, 'C6'], [11, 'B5'], [12, 'A5'], [13, 'B5'], [13.5, 'A5'], [14, 'F5']];
  for (const [o, n] of P) { ld(t0 + o * b, n, 1.1, 0.5); ld(t0 + o * b, M(n) - 12, 1, 0.3); box(t0 + o * b, n, 0.22, 0.25); }
  [[0, 'A2', 'E3'], [2, 'E3', 'B3'], [4, 'A2', 'E3'], [6, 'E3', 'B3'], [8, 'A2', 'E3'], [10, 'A2', 'C4'], [12, 'F2', 'C3'], [14, 'D3', 'A3']].forEach(([o, a, c]) => { const t = t0 + o * b; bs(t, M(a) - 12, 0.9, 0.5); kk(t, 0.55); gt(t, [a, c, M(c) + 5], 1, 0.3, 0.07); gt(t + b, [c, M(c) + 5], 0.7, 0.16, 0.05); rim(t + b, 0.2); rim(t + 1.5 * b, 0.1); gh(t, 0.14); });
  for (const [o, d, ns] of [[0, 8, ['A3', 'E4']], [8, 4, ['A3', 'C4']], [12, 4, ['F3', 'A3']]]) for (const n of ns) { const p = I.padNote(M(n), d * b, { attack: 0.5, release: 0.4 }); keys.addStereo(p.L, p.R, t0 + o * b, 0.16); } }

/* 4 Paris: the Can-can, with everyone playing */
{ const Q = S.beat4, bar = ['C6:4', 'D6 F6 E6 D6', 'G6:2 G6:2', 'G6 A6 E6 F6', 'D6:2 D6:2', 'D6 F6 E6 D6', 'C6 C7 B6 A6', 'G6 F6 E6 D6', 'C6:4', 'D6 F6 E6 D6', 'G6:2 G6:2', 'G6 A6 E6 F6', 'D6:2 D6:2', 'D6 F6 E6 D6', 'C6 G6 D6 E6', 'C6:2 C6:2'];
  bar.forEach((s, i) => { let e = 0; for (const x of s.split(' ')) { const [n, l = '1'] = x.split(':'), t = Q(i * 2 + e / 2), d = (Q(i * 2 + e / 2 + +l / 2) - t) * 0.9; br(t, M(n) - 12, d, 0.34, -0.15); mr(t, M(n), 0.26); if (i > 7) br(t, M(n) - 24, d, 0.22, 0.25); e += +l; } });
  ['C', 'G7', 'C', 'G7', 'G7', 'G7', 'C', 'G7', 'C', 'G7', 'C', 'G7', 'G7', 'G7', 'G7', 'C'].forEach((c, i) => { const [r, f, v] = CH[c]; for (let k = 0; k < 2; k++) { const t = Q(i * 2 + k), h = Q(i * 2 + k + 0.5); bs(t, k ? f : r, 0.2, 0.6); kk(t, 0.8); gt(h, v, 0.14, 0.26); sn(h, 0.24); sh(t, 0.16); sh(h, 0.2); if (i > 7) { cl(h, 0.24); gh(h, 0.16); } } if (i % 8 === 0) drums.addMono(I.crash(), Q(i * 2), 0.22, 0.3); }); }

/* gates, licks, seagull */
for (const g of S.gates) { sweep(g - 0.7, 0.8, 400, 4200, 0.5); sfx.addMono(I.ting(88), g, 0.25); sfx.addMono(I.thud(70, 0.14), g, 0.6); }
S.taps.slice(0, -1).forEach((p) => { const pan = { L: -0.5, R: 0.5, O: 0 }[p.lane], pit = { L: 620, R: 820, O: 1050 }[p.lane]; sfx.addMono(get('pop' + pit, () => I.pop(pit)), p.t, 0.42, pan); if (p.hold) { const d = p.end - p.t; sfx.addMono(I.noiseSweep(d, 500, 2400, { q: 3, shape: (x) => Math.min(1, x * 8) * Math.min(1, (1 - x) * 10) * (0.6 + 0.4 * Math.sin(x * d * 75)) }), p.t, 0.34, pan); sfx.addMono(I.pop(1500), p.end, 0.4, pan); } });
const squawk = (t, g = 0.5, n = 79, p = 0.5) => { for (const [o, d, s] of [[0, 0.16, 3], [0.2, 0.13, 2], [0.36, 0.2, 4]]) sfx.addMono(I.voice(n + s, d, { syl: 'a', type: 'alto', breath: 0.55, glide: -5, seed: 7 }), t + o, g, p); };
squawk(S.signs[2][0] + 0.1, 0.24); squawk(S.signs[5][0] + 0.1, 0.34);
{ const t = S.steal; sweep(t - 0.45, 0.5, 2600, 500, 0.7, 0.3); sfx.addMono(I.scratch(0.3), t, 0.6); sfx.addMono(I.thwack(), t, 0.7); squawk(t + 0.42, 0.55, 77, 0.2); squawk(t + 1.25, 0.4, 79, 0.3);
  [['G3', 0.95], ['F#3', 1.3], ['F3', 1.65], ['E3', 2.0]].forEach(([n, o], i) => lead.addMono(I.brassNote(M(n), i === 3 ? 0.8 : 0.3, { bright: 0.7 }), t + o, 0.42)); bs(t + 2, 'C2', 0.5); kk(t + 2, 0.6); }

const wet = reverb(lead, { room: 0.5, damp: 0.45, predelay: 0.012, hp: 250, lp: 6500 }), wk = reverb(keys, { room: 0.55, damp: 0.45, predelay: 0.012, hp: 250, lp: 6000 }); wet.mixInto(lead, 0.14); wk.mixInto(keys, 0.14);
for (const b of [bass, drums, keys, lead]) MIX.gate(b, S.steal - 0.01, S.steal + 0.35);
const out = MIX.mixdown({ bass, drums, keys, lead, sfx }, { bass: 0.62, drums: 0.72, keys: 0.8, lead: 0.8, sfx: 0.85 }); MIX.highpass(out, 28); MIX.fadeOut(out, S.DURATION - 0.5, S.DURATION); console.log(MIX.master(out, 0.8, 0.7, { lufs: -14 })); MIX.writeWav(path.join(__dirname, 'out/music.wav'), out);
