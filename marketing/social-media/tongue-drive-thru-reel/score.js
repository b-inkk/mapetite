// Every time in the reel. n counts beats of the song from 0:48.14 (118 bpm). The video is the first verse, then a jump of exactly
// 32 beats (8 bars) into the chorus, ending on the line "fries and chicken".
(function () {
  const B = 0.508, A0 = 47.12, SKIP = 32 * B, CUT = 65.27, OUT = 99.5; // song seconds: start, jump, end
  const at = (n) => 48.14 + (n >= 50 ? n - 32 : n) * B - A0;
  // A tap is [n, lane, food]. A trail is { trail: what it is made of, at: [[n, lane], ...], food: the prize at its end }: same lane all along = hold, changing lanes = slide.
  const LANE = { L: -1, O: 0, R: 1 }, taps = [], list = (w, xs) => xs.forEach((q) => {
    if (Array.isArray(q)) return taps.push({ t: at(q[0]), end: at(q[0]), lane: q[1], food: q[2], w, nope: q[1] === 'X' });
    const keys = q.at.map(([n, l]) => [at(n), LANE[l]]); taps.push({ t: keys[0][0], end: keys.at(-1)[0], lane: q.at[0][1], last: q.at.at(-1)[1], food: q.food, trail: q.trail, keys, slide: new Set(q.at.map((k) => k[1])).size > 1, hold: true, w });
  });
  const T = (trail, food, ...a) => ({ trail, food, at: a });
  list(0, [[0, 'L', 'fries'], [2, 'R', 'fries'], [3.5, 'O', 'chicken'], [5, 'L', 'chicken'], [6.5, 'R', 'biscuit'], T('ketchup', 'fries', [8, 'L'], [10.5, 'L']), [11.5, 'O', 'combo'], [13, 'R', 'fries'], [14, 'R', 'chicken'], [15, 'L', 'fries'], T('ketchup', 'fries', [16.5, 'L'], [17.3, 'L'], [18.6, 'R'], [19.4, 'R']), [20.5, 'O', 'chicken'], [21.5, 'L', 'fries'], [22.5, 'R', 'chicken'], [23.5, 'R', 'chicken'], [24.5, 'L', 'fries'], T('cheese', 'bucket', [25.7, 'O'], [27.6, 'O']), [28.6, 'R', 'bucket'], [30, 'L', 'chicken'], [31, 'R', 'chicken'], [33, 'X', 'grease']]);
  // The chorus: a lick on every beat in an order that is hard to guess, two traps, and a slide on every other long "yeah".
  list(1, [[67, 'R', 'fries'], [68, 'O', 'fries'], T('ketchup', 'fries', [69.4, 'L'], [70, 'L'], [71, 'R']), [72, 'O', 'combo'], [73, 'L', 'biscuit'], [74, 'X', 'greens'], [75, 'R', 'chicken'], [76, 'O', 'mac'], T('cheese', 'mac', [77.4, 'R'], [78, 'R'], [79, 'L']), [80, 'O', 'combo']]); // then he just wags at you for a beat
  list(2, [[82, 'L', 'chicken'], [83, 'R', 'biscuit'], [84, 'O', 'piece'], T('soda', 'soda', [85.4, 'L'], [86.2, 'O'], [87.1, 'R']), [88, 'O', 'piece'], [89, 'X', 'wings'], [90, 'R', 'chicken'], [91, 'L', 'biscuit'], [92, 'O', 'bucket'], T('ketchup', 'bucket', [93.4, 'R'], [94, 'R'], [95, 'L']), [96, 'O', 'bucket'], [98.1, 'L', 'fries'], [99.4, 'O', 'chicken']]);
  const S = { FPS: 60, A0, CUT, SKIP, OUT, B, at, taps, gates: [CUT - A0, at(81.5)], end: at(99.9), card: at(100.1), DURATION: OUT - SKIP - A0 + 0.9,
    signs: [[0, 'mapetite.fun', 1], [at(18), 'SOMEBODY\nFEED HIM'], [CUT - A0, 'KEEP UP!!'], [at(74) - 0.5, 'NO\nGREENS!'], [at(77), 'BRO\nCHILL 😭'], [at(81.5), "HE'S STILL\nHUNGRY"]] };
  if (typeof module !== 'undefined') module.exports = S; else globalThis.S = S;
})();
