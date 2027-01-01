// The whole soundtrack, synthesised here from src/score.js: no samples, no trend audio. node audio/song.cjs -> out/music.wav
const path = require('path'), S = require('../src/score.js'), { SR, Bus, rng, reverb } = require('./vendor/audio/dsp'), I = require('./vendor/audio/instruments'), MIX = require('./vendor/audio/mix'), { m, mtof } = require('./vendor/music');
const E = S.ev, SC = S.scenes, N = Math.round(S.DURATION * SR), bass = new Bus(N), drums = new Bus(N), keys = new Bus(N), sfx = new Bus(N), TAU = Math.PI * 2;
const buf = (len, f) => { const b = new Float32Array(Math.round(len * SR)); for (let i = 0; i < b.length; i++) b[i] = f(i / SR, i); return b; };
const M = (n) => (typeof n === 'string' ? m(n) : n);

/* ---- made for this film ---- */
function plop(pitch = 1, big = 1) { let ph = 0; const r = rng(5), len = 0.42; return buf(len, (t) => {
  const f = pitch * (t < 0.05 ? 420 - 4200 * t : 210 + 1150 * Math.pow(Math.min(1, (t - 0.05) / 0.12), 1.6)); ph += (TAU * f) / SR; const a = Math.min(1, t / 0.002) * (t < 0.17 ? 1 : Math.exp(-(t - 0.17) * 34));
  return 0.8 * a * Math.sin(ph) + big * 0.55 * Math.sin(TAU * (95 - 90 * t) * t) * Math.exp(-t * 16) + 0.3 * big * r() * Math.exp(-t * 55); }); }
function steel(notes, len) { // lap-steel glide: [[t, midi], ...]
  let ph = 0; return buf(len, (t) => { let v = M(notes[0][1]); for (let i = 1; i < notes.length; i++) { const u = Math.max(0, Math.min(1, (t - notes[i][0]) / 0.16)); v += (M(notes[i][1]) - v) * u * u * (3 - 2 * u); } ph += (TAU * mtof(v + 0.16 * Math.sin(TAU * 5.6 * t) * Math.min(1, t * 2))) / SR; const env = Math.min(1, t / 0.02) * Math.exp(-t * 0.9) * Math.min(1, (len - t) / 0.12); return env * (Math.sin(ph) + 0.35 * Math.sin(2 * ph) + 0.16 * Math.sin(3 * ph)) * 0.5; }); }
const clink = (f = 2600) => buf(0.5, (t) => (Math.sin(TAU * f * t) * Math.exp(-t * 13) + 0.6 * Math.sin(TAU * f * 1.51 * t) * Math.exp(-t * 18) + 0.4 * Math.sin(TAU * f * 2.33 * t) * Math.exp(-t * 26)) * 0.4 * Math.min(1, t / 0.001));
function pinDrop() { const r = rng(9); return buf(0.7, (t) => 0.9 * Math.sin(TAU * (150 - 90 * Math.min(t, 0.3)) * t) * Math.exp(-t * 15) + 0.55 * Math.sin(TAU * 1650 * t) * Math.exp(-t * 55) + 0.3 * r() * Math.exp(-t * 110) + 0.2 * Math.sin(TAU * 3140 * t) * Math.exp(-t * 9)); }
const fall = (len, f0, f1) => { let ph = 0; return buf(len, (t) => { ph += (TAU * f0 * Math.pow(f1 / f0, t / len)) / SR; return 0.32 * Math.sin(ph + 0.5 * Math.sin(TAU * 7 * t)) * Math.min(1, t / 0.03) * Math.min(1, (len - t) / 0.02); }); };
const squeak = (up) => { let ph = 0; return buf(0.09, (t) => { ph += (TAU * (up ? 700 + 6000 * t : 1200 - 5000 * t)) / SR; return 0.3 * Math.sin(ph) * Math.sin(Math.PI * t / 0.09); }); };
const car = () => { const r = rng(4); let lp = 0, ph = 0; return buf(1.9, (t) => { const near = Math.exp(-Math.pow((t - 0.95) / 0.42, 2)); ph += (TAU * (t < 0.95 ? 98 : 86)) / SR; lp += (r() - lp) * 0.06; return near * (0.35 * Math.sign(Math.sin(ph)) * 0.35 + lp * 1.1); }); };
const sweep = (t, len, a, b, g, pan = 0, o = {}) => sfx.addMono(I.noiseSweep(len, a, b, { pink: true, q: 0.9, ...o }), t, g, pan);

/* ---- band ---- */
const pz = (t, n, g = 0.5, pan = 0) => keys.addMono(I.pizz ? I.pizz(M(n)) : I.marimba(M(n)), t, g, pan);
const bs = (t, n, d = 0.4, g = 0.55) => bass.addMono(I.bass(M(n), d, { bright: 0.6, sub: 0.7 }), t, g);
const gt = (t, ns, d = 0.35, g = 0.2, st = 0.012) => ns.forEach((n, i) => keys.addMono(I.guitar(M(n), d, { bright: 0.7, seed: i + 1 }), t + i * st, g, -0.25 + i * 0.12));
const mr = (t, n, g = 0.42, pan = 0.12) => keys.addMono(I.marimba(M(n)), t, g, pan);
const rim = (t, g = 0.3) => drums.addMono(I.rim(1), t, g, 0.15), sh = (t, g = 0.16) => drums.addMono(I.shaker(1), t, g, -0.3), kk = (t, g = 0.5) => drums.addMono(I.kick({ punch: 0.7, tail: 0.2 }), t, g), sn = (t, g = 0.24) => drums.addMono(I.snare({ snap: 0.7, decay: 0.1 }), t, g, 0.05);
const CH = { C: ['C2', 'G2', ['E4', 'G4', 'A4', 'C5']], Am: ['A1', 'E2', ['E4', 'A4', 'C5', 'E5']], F: ['F1', 'C2', ['F4', 'A4', 'C5', 'D5']], G: ['G1', 'D2', ['F4', 'G4', 'B4', 'D5']], D: ['D2', 'A1', ['F#4', 'A4', 'C5', 'D5']] };
function groove(t0, chords, { lead = [], full = true, end = Infinity } = {}) { // one chord per second (two beats)
  chords.forEach((k, i) => { const t = t0 + i, [r, f, v] = CH[k]; const on = (x, fn) => { if (x < end - 0.01) fn(x); };
    on(t, (x) => bs(x, r)); on(t + 0.5, (x) => bs(x, f, 0.35, 0.48)); on(t, (x) => kk(x)); on(t + 0.5, (x) => (full ? sn(x) : rim(x)));
    for (const o of [0.25, 0.75]) on(t + o, (x) => gt(x, v, 0.22, full ? 0.17 : 0.1)); for (let e = 0; e < 4; e++) on(t + e * 0.25, (x) => sh(x, e % 2 ? 0.17 : 0.09)); });
  for (const [o, n, g] of lead) if (t0 + o < end) mr(t0 + o, n, g || 0.42);
}

/* 0 hook: a postcard-sweet second of Hawaii, torn in half, then a tiptoe */
[0, 0.25, 0.375, 0.5, 0.75].forEach((o, i) => gt(o, ['G4', 'C5', 'E5', 'A5'], 0.4, [0.34, 0.2, 0.2][i % 3], 0.012)); bs(0, 'C2', 0.4); bs(0.5, 'G2', 0.3, 0.4); keys.addMono(steel([[0, 'E5'], [0.35, 'G5'], [0.7, 'A5']], 1), 0, 0.5, 0.15); sfx.addMono(squeak(0), 0.35, 0.35, -0.3); sfx.addMono(squeak(1), 0.7, 0.35, 0.3);
{ const r = rng(12); let hp = 0, last = 0; sfx.addMono(buf(0.34, (t) => { const n = r(); hp = 0.72 * (hp + n - last); last = n; const grit = 0.35 + 0.65 * Math.abs(Math.sin(t * 210 + 9 * Math.sin(t * 60))); return hp * grit * Math.min(1, t / 0.002) * Math.pow(1 - t / 0.34, 0.7); }), E.rip, 0.6); } sfx.addMono(I.thwack(), E.rip, 0.35); sfx.addMono(fall(0.5, 800, 220), 1.15, 0.3); bs(1.5, 'C2', 0.2, 0.5); pz(1.5, 'C3', 0.5); pz(1.75, 'Eb3', 0.45);
for (let i = 0; i < 10; i++) { const t = 2 + i * 0.25; pz(t, ['C3', 'G3', 'Eb3', 'G3', 'F#3', 'F3', 'C3', 'Ab3', 'G3', 'B2'][i], 0.5); if (i % 2 === 0) { bs(t, i < 5 ? 'C2' : 'Ab1', 0.2, 0.45); rim(t + 0.25, 0.25); } }
for (const [a, x] of [[2, E.hawaiiX], [E.italy, E.italyX]]) { sweep(a - 0.05, 0.35, 400, 2400, 0.5); sfx.addMono(I.thud(120), a + 0.25, 0.5); sfx.addMono(I.thud(80, 0.12), x, 0.8); sfx.addMono(I.thwack(), x, 0.4); sfx.addMono(I.boing(), x + 0.04, 0.22, 0.4); }

/* 4.5 street, 7.5 cook */
groove(4.5, ['C', 'Am', 'F', 'G', 'C', 'Am', 'F', 'G'], { lead: [[1, 'G4'], [1.25, 'A4'], [1.5, 'C5'], [2, 'A4'], [2.5, 'G4'], [3, 'E5'], [3.25, 'D5'], [3.5, 'C5'], [4, 'G4'], [4.25, 'C5'], [4.75, 'E5'], [5, 'D5'], [5.25, 'C5'], [5.5, 'E5'], [6, 'F5'], [6.25, 'E5'], [6.5, 'D5'], [6.75, 'C5'], [7, 'B4'], [7.25, 'D5'], [7.5, 'G5']] });
E.numerals.forEach((t, i) => sfx.addMono(I.pop(900 + i * 260), t, 0.5, -0.45 + i * 0.3)); sfx.addMono(car(), E.car, 0.42); sweep(5.4, 0.25, 1800, 300, 0.25); sfx.addMono(I.paperFwip(0.8), E.dinerUp, 0.7); sfx.addMono(I.thud(85), 5.75, 0.6);
for (const t of [6.6, 6.78]) sfx.addMono(clink(1760), t, 0.22, 0.4);
sfx.addMono(I.paperFwip(1.2), E.flag + 0.08, 0.6, -0.4); sfx.addMono(I.thud(120), E.pizza + 0.06, 0.6, -0.4); sfx.addMono(I.pop(1200), E.pizza, 0.35, -0.4); sfx.addMono(clink(900), E.wok, 0.4, 0.4);
sweep(10, 2.45, 5200, 6400, 0.2, 0.2, { q: 0.5, shape: (x) => Math.min(1, x * 10) * Math.min(1, (1 - x) * 12) }); for (const t of E.toss) sweep(t, 0.35, 500, 1700, 0.3);

/* 12.5 the look: the band drops to bass and rim, then stops */
[[12.5, 'C2'], [13, 'G1'], [13.5, 'A1'], [14, 'C2'], [14.5, 'G1'], [15, 'A1']].forEach(([t, n], i) => { bs(t, n, 0.3, 0.5); if (i % 2) rim(t); }); for (let t = 12.75; t < 15.4; t += 0.5) pz(t, 'E3', 0.25);
sfx.addMono(I.thud(100), 14.1, 0.65, 0.4); E.glance.forEach((t, i) => sfx.addMono(squeak(i % 2), t, i < 2 ? 0.55 : 0.75, i % 2 ? 0.45 : -0.45)); [15.5, 15.75, 16, 16.25].forEach((t, i) => { drums.addMono(I.woodTick(i % 2 ? 1.25 : 1), t, 0.55, i % 2 ? 0.4 : -0.4); pz(t, 48 + i * 2, 0.45); });
/* 16.5 plop */
sfx.addMono(fall(0.33, 1500, 420), E.release, 0.55); sfx.addMono(plop(0.86, 1.3), E.plop, 0.92); E.more.forEach((t, i) => sfx.addMono(plop([1.15, 1.35, 1.6][i], 0.5), t, 0.6, [-0.4, 0.35, 0.1][i]));

/* 18.5 the stare */
bs(18.5, 'C2', 0.3); kk(18.5); gt(18.75, CH.C[2], 0.18); mr(18.5, 'G4'); mr(18.75, 'E4');
sfx.addMono(I.scratch(0.24), E.snap - 0.05, 0.42); sfx.addMono(clink(2900), E.fork, 0.65, 0.5); sfx.addMono(clink(2500), E.fork + 0.13, 0.35, 0.5); sfx.addMono(clink(2700), E.fork + 0.22, 0.18, 0.5); for (const t of [19.3, 19.72]) sfx.addMono(I.woodTick(0.8), t, 0.28);
[[20, 'C3'], [20.5, 'G2'], [21, 'B2'], [21.5, 'Bb2']].forEach(([t, n], i) => { pz(t, n, 0.6); pz(t, M(n) + 12, 0.3); bs(t, M(n) - 12, 0.18, 0.4); if (i > 1) pz(t + 0.25, M(n) + 6, 0.22); }); sfx.addMono(I.pop(1500), 20.05, 0.35); for (let i = 0; i < 5; i++) mr(20.1 + i * 0.09, 79 + i * 2, 0.16); sfx.addMono(squeak(0), 20.9, 0.4, -0.4); sfx.addMono(squeak(1), 21.25, 0.4, 0.4); sfx.addMono(fall(0.4, 900, 300), 21.3, 0.22);
/* 22 the plate goes down the line */
for (let i = 0; i < 8; i++) { const t = 22 + i * 0.25; pz(t, ['C3', 'G3', 'Eb3', 'G3', 'B2', 'G3', 'D3', 'F3'][i], 0.42); if (i % 2 === 0) { bs(t, i < 4 ? 'C2' : 'G1', 0.2, 0.45); rim(t + 0.25, 0.22); } }
E.slide.forEach((t, i) => { sweep(t, i === 3 ? 0.4 : 0.24, 900, 2300, 0.55, -0.5 + i * 0.35); if (i < 3) sfx.addMono(clink(1900 + i * 200), t + 0.23, 0.3, -0.5 + i * 0.5); sfx.addMono(I.voice([57, 45, 60, 45][i], 0.16, { syl: 'u', seed: i + 3, breath: 0.2, glide: -1 }), t + 0.02, i < 3 ? 0.22 : 0, -0.5 + i * 0.5); });
/* 24 menu */
groove(24, ['F', 'C', 'G'], { lead: [[0.75, 'C5'], [1, 'E5'], [1.25, 'G5'], [1.5, 'E5', 0.3], [2, 'F5'], [2.25, 'D5'], [2.5, 'B4'], [2.75, 'G4']] }); sfx.addMono(I.paperFwip(1), 24.02, 0.6); E.nails.forEach((t, i) => { sfx.addMono(I.thwack(), t, 0.5, 0.2); sfx.addMono(I.woodTick(0.7 + i * 0.1), t, 0.7, 0.2); }); sfx.addMono(I.ting(84), E.think + 0.02, 0.3);
/* 27 can */
for (let i = 0; i < 10; i++) { const t = 27 + i * 0.25, n = [48, 52, 55, 57, 60, 64, 67, 69, 72, 76][i]; pz(t, n, 0.45); mr(t, n + 12, 0.2 + i * 0.015); if (i % 2 === 0) { kk(t, 0.35); bs(t, ['F1', 'F1', 'G1', 'G1', 'G1'][i / 2], 0.3, 0.45); } }
for (let i = 0; i < 15; i++) { const u = i / 14, v = u < 0.5 ? Math.cbrt(u / 4) : 1 - Math.cbrt((1 - u) / 4); sfx.addMono(I.woodTick(1.5), E.turn0 + v * 2, 0.16 + 0.1 * Math.sin(u * Math.PI)); } sweep(E.turn0, 2, 500, 900, 0.14);
sfx.addMono(I.voice(64, 0.16, { syl: 'a', type: 'alto', breath: 0.7, glide: 5 }), E.gasp, 0.28); { const p = I.padNote(M('G4'), 0.4, { attack: 0.3, release: 0.12 }), q = I.padNote(M('D5'), 0.4, { attack: 0.3, release: 0.12 }); keys.addStereo(p.L, p.R, 29.5, 0.3); keys.addStereo(q.L, q.R, 29.5, 0.25); }
/* 30 Hawaiian: ukulele and steel */
[0, 0.25, 0.375, 0.5, 0.75, 0.875, 1, 1.25, 1.375, 1.5, 1.75].forEach((o, i) => gt(30 + o, o < 1 ? ['G4', 'C5', 'E5', 'A5'] : ['A4', 'C5', 'F5', 'A5'], 0.5, [0.34, 0.2, 0.2][i % 3], i % 3 === 1 ? 0.006 : 0.016)); bs(30, 'C2', 0.5); bs(30.5, 'G2', 0.4, 0.4); bs(31, 'F1', 0.5); bs(31.5, 'C2', 0.3, 0.4);
keys.addMono(steel([[0, 'E5'], [0.35, 'G5'], [0.75, 'E5'], [1, 'A5'], [1.45, 'G5']], 2), 30, 0.5, 0.15); sfx.addMono(I.pop(700), 30.02, 0.45, -0.5); sfx.addMono(I.pop(800), 30.14, 0.45, 0.5); sweep(30, 2, 700, 1100, 0.16, 0, { shape: (x) => Math.sin(Math.PI * x) });
/* 32 the set falls */
sfx.addMono(I.scratch(0.2), 31.98, 0.3); for (let i = 0; i < 5; i++) sfx.addMono(I.woodTick(0.55 + i * 0.05), 32.03 + i * 0.05, 0.3); sweep(E.fall, 0.45, 1800, 250, 0.6); sfx.addMono(I.thud(60, 0.16), E.fall + 0.42, 1.1); sfx.addMono(I.thwack(), E.fall + 0.42, 0.4, -0.5); sfx.addMono(I.thud(75, 0.14), E.fall + 0.54, 0.8, 0.5); mr(32.95, 'E4', 0.4); mr(33.15, 'Eb4', 0.4); bs(33.15, 'C2', 0.25);
/* 33.5 not America either */
groove(33.5, ['Am', 'D'], { full: false }); [[0, 'A4'], [0.25, 'C5'], [0.5, 'E5'], [1.25, 'D5'], [1.5, 'C5'], [1.75, 'A4']].forEach(([o, n]) => mr(33.5 + o, n)); sweep(33.45, 0.3, 400, 1600, 0.3); sfx.addMono(I.thud(80, 0.12), E.stamp, 1.0); sfx.addMono(I.thwack(), E.stamp, 0.6); sweep(34.95, 0.6, 400, 2200, 0.4); for (const t of [34.5, 34.65, 34.8]) sfx.addMono(I.woodTick(0.6), t, 0.3);
/* 35.5 where? */
[['G4', 0], ['B4', 0.25], ['D5', 0.5], ['F5', 0.75], ['E5', 1.25], ['D5', 1.5], ['B4', 1.75], ['G4', 2], ['A4', 2.25], ['B4', 2.5]].forEach(([n, o]) => { keys.addMono(I.musicBox(M(n) + 12), 35.5 + o, 0.17, 0.1); mr(35.5 + o, n, 0.22); }); for (let i = 0; i < 6; i++) { bs(35.5 + i * 0.5, i % 2 ? 'D2' : 'G1', 0.35, 0.42); rim(35.75 + i * 0.5, 0.2); sh(35.5 + i * 0.5, 0.12); }
{ for (const n of ['G3', 'B3', 'F4']) { const p = I.padNote(M(n), 2.7, { attack: 0.2, release: 0.25 }); keys.addStereo(p.L, p.R, 35.5, 0.16); } } [35.75, 36.25, 36.75, 37.25].forEach((t, i) => sweep(t, 0.4, 600, 1500, 0.24, [0.4, 0.6, -0.4, 0.1][i])); sfx.addMono(I.pop(1100), 35.57, 0.4); sweep(38.2, 0.35, 700, 2600, 0.35); sfx.addMono(I.paperFwip(0.7), 38.55, 0.7);
/* 38.5 he pops up, the pin lands in his hat, and "shave and a haircut" never gets its "two bits": he blinks them instead */
sfx.addMono(I.paperFwip(0.9), 38.52, 0.6); sfx.addMono(fall(0.27, 1700, 500), 38.71, 0.35); sfx.addMono(pinDrop(), E.pinDrop, 0.95); sfx.addMono(squeak(0), 39.6, 0.35, -0.4); sfx.addMono(squeak(1), 40, 0.35, 0.4);
[['C5', 39.25], ['G4', 39.5], ['G4', 39.625], ['A4', 39.75], ['G4', 40]].forEach(([n, t]) => { mr(t, n, 0.5); pz(t, M(n) - 12, 0.4); }); [[39.25, 'C'], [39.75, 'F'], [40, 'C']].forEach(([t, k]) => { bs(t, CH[k][0], 0.25); gt(t, CH[k][2], 0.25, 0.24); kk(t, 0.5); });
E.blinks.forEach((t, i) => sfx.addMono(I.woodTick(i ? 1.3 : 1.1), t, 0.6));

const wet = reverb(keys, { room: 0.55, damp: 0.45, predelay: 0.012, hp: 220, lp: 6000 }), wetS = reverb(sfx, { room: 0.35, damp: 0.6, predelay: 0.006, hp: 250, lp: 6000 }); wet.mixInto(keys, 0.16); wetS.mixInto(sfx, 0.1);
const out = MIX.mixdown({ bass, drums, keys, sfx }, { bass: 0.62, drums: 0.8, keys: 0.78, sfx: 1.05 }, { stemDir: process.env.STEMS ? path.join(__dirname, '../out') : null });
MIX.highpass(out, 28); MIX.gate(out, E.plop - 0.06, E.plop); MIX.gate(out, E.pinDrop - 0.04, E.pinDrop); MIX.fadeOut(out, 41.3, 41.5); console.log(MIX.master(out, 0.8, 0.56, { lufs: -14.5 })); MIX.writeWav(path.join(__dirname, '../out/music.wav'), out);
