const K = '../hawaiian-pizza-reel/audio/vendor/audio/', S = require('./score.js'), { SR, Bus } = require(K + 'dsp'), I = require(K + 'instruments'), MIX = require(K + 'mix');
const b = new Bus(Math.round(S.DURATION * SR)), memo = {}, pop = (f) => (memo[f] ||= I.pop(f));
for (const p of S.taps) { const pan = { L: -0.5, R: 0.5, O: 0, X: 0 }[p.lane]; if (p.nope) { b.addMono(I.bwomp(), p.t, 0.16); continue; } b.addMono(pop({ L: 620, R: 820, O: 1050 }[p.lane]), p.t, 0.2, pan); if (p.hold) b.addMono(I.noiseSweep(p.end - p.t, 500, 2200, { q: 3, shape: (x) => Math.min(1, x * 8) * Math.min(1, (1 - x) * 10) * (0.6 + 0.4 * Math.sin(x * 130)) }), p.t, 0.22); }
for (const g of S.gates) b.addMono(I.noiseSweep(0.7, 400, 4000), g - 0.6, 0.22); S.total.forEach(([t], i) => b.addMono(I.ting(84 + i * 2), t, 0.16)); b.addMono(I.thud(70, 0.15), S.total.at(-1)[0], 0.5); b.addMono(pop(900), S.card, 0.3);
MIX.writeWav(__dirname + '/out/sfx.wav', b);
