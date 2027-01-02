// Every time in the reel. n counts beats of the song from 0:48.14 (118 bpm). The song plays straight through with no cuts, and the
// reel is a loop: 96 beats (six turns of the song's 16-beat chord pattern), so "you know that I'm hungry, yeah" runs back into
// "I want some fries and chicken", and the last street leads back into the first.
(function () {
  const B = 0.508, A0 = 48.14 - 2 * B, LOOP = Math.round(96 * B * 60) / 60;
  const at = (n) => 48.14 + n * B - A0, sung = (x) => x - A0;
  // A tap is [n, lane, food]. A trail is { trail: what it is made of, at: [[n, lane], ...], food: the prize at its end }: same lane all along = hold, changing lanes = slide.
  const LANE = { L: -1, O: 0, R: 1 }, taps = [], list = (w, xs) => xs.forEach((q) => {
    if (Array.isArray(q)) return taps.push({ t: at(q[0]), end: at(q[0]), lane: q[1], food: q[2], w, nope: q[1] === 'X' });
    const keys = q.at.map(([n, l]) => [at(n), LANE[l]]); taps.push({ t: keys[0][0], end: keys.at(-1)[0], lane: q.at[0][1], last: q.at.at(-1)[1], food: q.food, trail: q.trail, keys, slide: new Set(q.at.map((k) => k[1])).size > 1, hold: true, w });
  });
  const T = (trail, food, ...a) => ({ trail, food, at: a });
  list(0, [[0, 'L', 'fries'], [2, 'R', 'fries'], [3.5, 'O', 'chicken'], [5, 'L', 'chicken'], [6.5, 'R', 'biscuit'], T('ketchup', 'fries', [8, 'L'], [10.5, 'L']), [11.5, 'O', 'combo'], [13, 'R', 'fries'], [14, 'R', 'chicken'], [15, 'L', 'fries'], T('ketchup', 'fries', [16.5, 'L'], [17.3, 'L'], [18.6, 'R'], [19.4, 'R']), [20.5, 'O', 'chicken'], [21.5, 'L', 'fries'], [22.5, 'R', 'chicken'], [23.5, 'R', 'chicken'], [24.5, 'L', 'fries'], T('cheese', 'bucket', [25.7, 'O'], [27.6, 'O']), [28.6, 'R', 'bucket'], [30, 'L', 'chicken'], [31, 'R', 'chicken'], [33, 'X', 'grease']]);
  list(1, [T('cheese', 'mac', [35.5, 'L'], [36, 'L'], [37, 'R'], [37.5, 'R']), [38.5, 'O', 'mash'], T('gravy', 'mash', [39.5, 'R'], [40.5, 'R']), [41.5, 'X', 'greens'], [42.5, 'R', 'chicken'], [44, 'O', 'piece'], [45, 'L', 'fries'], [46.5, 'R', 'chicken'], [47.5, 'L', 'piece'], [49.5, 'X', 'wings'], [51, 'L', 'fries'], [52, 'R', 'biscuit'], T('soda', 'soda', [53.5, 'O'], [54.2, 'O'], [55.1, 'L'], [56.5, 'R'], [57.4, 'O'])]);
  list(2, [[59, 'R', 'fries'], [60, 'L', 'chicken'], [61, 'L', 'fries'], [62, 'R', 'biscuit'], [63, 'L', 'chicken'], [64.5, 'O', 'combo']]);
  // The beat is back: a lick on nearly every beat, one trap, and two slides on the long "yeah"s.
  list(3, [[67, 'R', 'fries'], [68, 'O', 'combo'], T('ketchup', 'fries', [69.4, 'L'], [70, 'L'], [71, 'R']), [72, 'O', 'bucket'], [73, 'L', 'biscuit'], [74, 'X', 'greens'], [75, 'R', 'chicken'], [76, 'O', 'combo'], T('cheese', 'bucket', [77.4, 'R'], [78, 'R'], [79, 'L']), [80, 'O', 'piece'], [81, 'R', 'chicken'], [82, 'L', 'chicken'], [83, 'R', 'biscuit'], [84, 'O', 'piece'], T('gravy', 'piece', [85.4, 'L'], [86.2, 'O'], [87.1, 'R']), [88, 'O', 'piece'], [89, 'X', 'wings'], [90, 'R', 'chicken'], [91, 'L', 'biscuit'], [92, 'O', 'bucket']]);
  const S = { FPS: 60, A0, B, LOOP, at, taps, quiet: [sung(65.67), sung(81.47)], gates: [sung(65.62), at(58.2), sung(81.53), LOOP], end: LOOP, DURATION: LOOP,
    signs: [[0, 'WHO IS\nTHIS GUY??'], [at(10), 'SOMEBODY\nFEED HIM'], [at(22), 'BRO\nCHILL 😭'], [sung(65.62), 'AND THE\nSIDES?'], [at(41.5) - 0.5, 'NO\nGREENS!'], [at(45), 'WHY IS HE\nSTARING 😭'], [at(53), 'DIET??'], [at(58.2), "HE'S STILL\nHUNGRY"], [sung(81.53), 'KEEP UP!!'], [at(78), 'mapetite.fun', 1], [at(88.4), "I DON'T\nKNOW HIM"]] };
  if (typeof module !== 'undefined') module.exports = S; else globalThis.S = S;
})();
