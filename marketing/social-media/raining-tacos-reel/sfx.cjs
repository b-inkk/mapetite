const K = '../hawaiian-pizza-reel/audio/vendor/audio/', S = require('./score.js'), { SR, Bus } = require(K + 'dsp'), I = require(K + 'instruments'), MIX = require(K + 'mix');
const b = new Bus(Math.round(S.DURATION * SR)), memo = {}, pop = (f) => (memo[f] ||= I.pop(f));
for (const p of S.taps) { const pan = { L: -0.5, R: 0.5, O: 0, X: 0 }[p.lane]; if (p.nope) { b.addMono(I.bwomp(), p.t, 0.16); continue; } b.addMono(pop({ L: 620, R: 820, O: 1050 }[p.lane]), p.t, 0.2, pan); if (p.hold) b.addMono(I.noiseSweep(p.end - p.t, 500, 2200, { q: 3, shape: (x) => Math.min(1, x * 8) * Math.min(1, (1 - x) * 10) * (0.6 + 0.4 * Math.sin(x * 130)) }), p.t, 0.22); }
for (const g of S.gates) b.addMono(I.noiseSweep(0.7, 400, 4000), g - 0.6, 0.22); 
// ding = open your eyes; the last ding is a trap: the song stops dead and he says hello
for (const [, e] of S.darks) { b.addMono(I.ting(91), e, 0.5); b.addMono(I.ting(96), e + 0.09, 0.4); } b.addMono(I.subBoom(1.6, 70, 30), S.scare + 0.12, 0.55); [[0.2, 52, 0.75, 'a', -5], [1.15, 47, 0.7, 'o', -6]].forEach(([o, n, d, syl, glide], i) => b.addMono(I.voice(n, d, { syl, type: 'tenor', breath: 0.5, glide, seed: 9 + i, vib: 0.5 }), S.scare + o, 0.42));
MIX.writeWav(__dirname + '/out/sfx.wav', b);
