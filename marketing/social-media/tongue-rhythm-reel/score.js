// Every time in the reel. The picture and the music both read this file, so they cannot drift apart.
(function () {
  const S = { FPS: 60, DURATION: 44.6 };
  const taps = [], tap = (t, lane, w, food) => taps.push({ t, lane, w, food, end: t }), hold = (a, b, lane, w) => taps.push({ t: a, end: b, lane, w, food: 'noodle', hold: true });
  // 1 Naples: Tarantella Napoletana, 132 bpm in dotted quarters. Starts half speed so the rule is clear.
  const b1 = 60 / 132, t1 = 0.4 + b1;
  [[0, 'L'], [2, 'R'], [4, 'L'], [6, 'R'], [8, 'L'], [9, 'R'], [10, 'L'], [11, 'R'], [12, 'L'], [13, 'R'], [14, 'L'], [15, 'R'], [16, 'O']].forEach(([b, l], i) => tap(t1 + b * b1, l, 0, i % 2 ? 'pizza' : 'gelato'));
  const g1 = t1 + 18 * b1;
  // 2 Mexico: La Cucaracha. u is half a beat; the tune's first downbeat is unit 4. OUT arrives.
  const u2 = 0.285, t2 = g1 + 0.1 - 2.5 * u2;
  [[4, 'L'], [5.5, 'R'], [8, 'L'], [9.5, 'R'], [12.5, 'O'], [14.5, 'L'], [16, 'R'], [20, 'L'], [21.5, 'R'], [24, 'L'], [25.5, 'R'], [28.5, 'O'], [30.5, 'L'], [32, 'R'], [33.5, 'O']].forEach(([u, l], i) => tap(t2 + u * u2, l, 1, i % 2 ? 'chilli' : 'taco'));
  const g2 = t2 + 36 * u2;
  // 3 Osaka: Sakura, slow. Hold your tongue.
  const b3 = 0.6, t3 = g2 + 0.35;
  [[0, 1.65, 'L'], [2, 3.65, 'R'], [4, 7.1, 'O']].forEach(([a, b, l]) => hold(t3 + a * b3, t3 + b * b3, l, 2));
  [[8, 'L'], [9, 'R'], [10, 'L'], [11, 'R']].forEach(([b, l], i) => tap(t3 + b * b3, l, 2, i % 2 ? 'onigiri' : 'dango'));
  hold(t3 + 12 * b3, t3 + 15.2 * b3, 'O', 2);
  const g3 = t3 + 16 * b3;
  // 4 Paris: the Can-can. Sixteen quick beats, then sixteen quicker ones.
  const q1 = 0.38, q2 = 0.325, t4 = g3 + 0.38, beat4 = (q) => t4 + Math.min(q, 16) * q1 + Math.max(0, q - 16) * q2;
  for (let q = 0; q < 32; q++) tap(beat4(q), q % 8 === 0 ? 'O' : q % 2 ? 'L' : 'R', 3, ['macaron', 'croissant', 'gelato'][q % 3]);
  const steal = beat4(32); tap(steal, 'O', 3, 'gelato'); // the last one never reaches the tongue
  Object.assign(S, { taps, gates: [g1, g2, g3], steal, b1, t1, u2, t2, b3, t3, t4, beat4, lastHit: taps[taps.length - 1].t,
    signs: [[0, 'mapetite.fun', 1], [g1, 'TOO\nSPICY?'], [t2 + 18 * u2, 'WHO\nINVITED HIM?'], [g2, 'HOLD YOUR\nTONGUE'], [g3, 'FASTER!!'], [beat4(14), "HE'S\nHUNGRY →"], [steal, 'NOOOO!']] });
  if (typeof module !== 'undefined') module.exports = S; else globalThis.S = S;
})();
