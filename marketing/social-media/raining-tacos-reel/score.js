// Every time in the reel. n counts beats of the song from 0:02.368 (138 bpm). The reel is a loop of 104 beats: the song's 4-beat opening
// riff, where he just shows off, then the verse and "yum yum" chorus, whose last chord leads back to the riff.
(function () {
  const B = 60 / 138, P0 = 2.368, A0 = P0 - 5 * B, LOOP = Math.round(104 * B * 60) / 60;
  const at = (n) => P0 + n * B - A0;
  // A tap is [n, lane, food]. A trail is { trail, at: [[n, lane], ...], food at its end }: same lane = hold, changing lanes = slide.
  const LANE = { L: -1, O: 0, R: 1 }, taps = [], list = (w, xs) => xs.forEach((q) => {
    if (Array.isArray(q)) return taps.push({ t: at(q[0]), end: at(q[0]), lane: q[1], food: q[2], w, nope: q[1] === 'X' });
    const keys = q.at.map(([n, l]) => [at(n), LANE[l]]); taps.push({ t: keys[0][0], end: keys.at(-1)[0], lane: q.at[0][1], food: q.food, trail: q.trail, keys, slide: new Set(q.at.map((k) => k[1])).size > 1, hold: true, blind: q.blind, w });
  });
  const T = (trail, food, ...a) => ({ trail, food, at: a });
  list(0, [[1, 'L', 'taco'], [3, 'R', 'taco'], [5, 'O', 'taco'], [7, 'L', 'taco'], [9, 'R', 'taco'], T('salsa', 'taco', [11, 'L'], [11.7, 'L'], [13.2, 'R'], [14, 'R']), [15.5, 'O', 'taco'], [17, 'L', 'chilli'], [18, 'R', 'taco'], [20, 'O', 'taco'], { ...T('cheese', 'taco', [22, 'O'], [26.5, 'O']), blind: 1 }, [28, 'L', 'taco'], [29, 'R', 'taco'], [30, 'O', 'taco']]);
  list(1, [[32, 'L', 'taco'], [33, 'R', 'taco'], [34, 'L', 'chilli'], [36, 'X', 'cucumber'], [38, 'R', 'taco'], [39, 'O', 'taco'], T('guac', 'taco', [40.5, 'R'], [41, 'R'], [42.4, 'L'], [43, 'L']), { ...T('cheese', 'taco', [44.3, 'O'], [47.4, 'O']), blind: 1 }, [48.7, 'L', 'taco'], [50.5, 'L', 'lettuce'], [52.5, 'R', 'shell'], [54.5, 'L', 'cheese'], [56.5, 'R', 'meat'], { ...T('salsa', 'taco', [57.8, 'O'], [60.8, 'O']), blind: 1 }, [62, 'R', 'taco'], [63, 'O', 'taco'], [64, 'R', 'taco'], [65, 'L', 'taco']]);
  list(2, [[67, 'L', 'taco'], [68, 'R', 'taco'], [69, 'R', 'cheese'], [70, 'L', 'taco'], [71, 'O', 'taco'], [72, 'L', 'meat'], T('cream', 'taco', [73.4, 'O'], [74, 'O'], [74.9, 'L'], [76.2, 'R'], [77, 'O']), [78, 'R', 'taco'], [79, 'L', 'taco'], [80.5, 'X', 'cucumber'], [82, 'L', 'taco'], [83, 'R', 'taco'], [84, 'L', 'taco'], [85, 'O', 'shell'], [86, 'R', 'taco'], { ...T('cream', 'taco', [87.4, 'O'], [98.9, 'O']), blind: 1 }]);
  // Eyes shut four times. The first three end on a ding that means "open". The last one never does: it runs until the reel starts again.
  const blind = taps.filter((p) => p.blind), darks = blind.map((p, i) => [p.t + 0.04, i === blind.length - 1 ? LOOP : p.end - 0.05]);
  const S = { FPS: 60, A0, B, LOOP, at, taps, darks, gates: [at(31), at(66.6), LOOP], end: LOOP, DURATION: LOOP,
    signs: [[0, 'WHOSE CAT\nIS THIS??'], [at(7), 'IT\'S RAINING\nWHAT???'], [at(12.5), 'mapetite.fun', 1], [at(18.5), 'CLOSE YOUR\nEYES 🙈'], [at(28), 'SIR THIS IS\nA GARAGE'], [at(31), 'WELCOME TO\nMEXICO!', 2], [at(37.5), 'TACOS WERE\nBORN HERE', 2], [at(48), 'BIRTHPLACE\nOF THE TACO', 2], [at(55), 'AGAIN?? 🙈'], [at(61), 'VIVA\nTACOS!', 2], [at(66.6), 'WHERE\nARE WE??'], [at(77), 'mapetite.fun', 1], [at(85.5), "DON'T OPEN\nTHEM 😭"]] };
  if (typeof module !== 'undefined') module.exports = S; else globalThis.S = S;
})();
