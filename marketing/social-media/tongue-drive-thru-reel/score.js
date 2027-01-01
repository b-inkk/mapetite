// Every time in the reel. n counts beats of the song from 0:48.14 (118 bpm); the video is cut from two parts of it.
(function () {
  const B = 0.508, A0 = 47.12, CUT = 97.86, Z0 = 163.75, Z1 = 171.1; // song seconds: main part, jump, punchline
  const at = (n) => 48.14 + n * B - A0, sung = (s) => s - A0, talk = (s) => s - Z0 + CUT - A0;
  const taps = [], list = (w, xs) => xs.forEach(([n, lane, food, to]) => taps.push({ t: at(n), end: at(to ?? n), lane, food, w, hold: to !== undefined, nope: lane === 'X' }));
  list(0, [[0, 'L', 'fries'], [2, 'R', 'fries'], [3.5, 'O', 'chicken'], [5, 'L', 'chicken'], [6.5, 'R', 'biscuit'], [8, 'O', 'biscuit'], [9, 'R', 'chicken'], [10, 'L', 'fries'], [11.5, 'O', 'combo'], [13, 'R', 'fries'], [14, 'R', 'chicken'], [15, 'L', 'fries'], [16, 'O', 'biscuit'], [17, 'L', 'biscuit'], [18, 'L', 'fries'], [19, 'R', 'fries'], [20.5, 'O', 'chicken'], [21.5, 'L', 'fries'], [22.5, 'R', 'chicken'], [23.5, 'R', 'chicken'], [24.5, 'L', 'fries'], [25.5, 'O', 'piece'], [27, 'L', 'bucket'], [28.5, 'R', 'bucket'], [30, 'L', 'chicken'], [31, 'R', 'chicken'], [33, 'X', 'grease']]);
  list(1, [[35.5, 'L', 'mac'], [36.5, 'R', 'mac'], [38.5, 'R', 'mash'], [39.5, 'L', 'gravy'], [41.5, 'X', 'greens'], [42.5, 'R', 'chicken'], [44, 'O', 'piece'], [45, 'L', 'fries'], [46.5, 'R', 'chicken'], [47.5, 'L', 'piece'], [49.5, 'X', 'wings'], [51, 'L', 'fries'], [52, 'R', 'biscuit'], [54, 'O', 'soda', 57.3], [59, 'R', 'fries'], [60, 'L', 'chicken'], [61, 'L', 'fries'], [62, 'R', 'biscuit'], [63, 'L', 'chicken'], [64.5, 'O', 'combo']]);
  // The chorus: a lick on every beat, in an order that is hard to guess, with two traps.
  const f2 = { 72: 'combo', 76: 'combo', 80: 'combo', 82: 'chicken', 84: 'piece', 86: 'chicken', 88: 'piece', 92: 'bucket', 95: 'cash', 96: 'cash' };
  list(2, [...'OLRROLXROLLRORLROLRLOXRLOLRLO'].map((l, i) => [68 + i, l, l === 'X' ? 'greens' : f2[68 + i] || ['fries', 'chicken', 'biscuit'][i % 3]]));
  const S = { FPS: 60, A0, CUT, Z0, Z1, B, at, taps, gates: [sung(65.62), sung(81.5), sung(CUT)], end: sung(CUT), card: talk(170.3), DURATION: talk(Z1) + 1.9,
    signs: [[0, 'mapetite.fun', 1], [at(18), 'SOMEBODY\nFEED HIM'], [sung(65.62), 'AND THE\nSIDES?'], [at(41.5) - 0.5, 'NO\nGREENS!'], [at(53), 'DIET??'], [sung(81.5), 'KEEP UP!!'], [at(84), "HE'S GOT\nYOUR BILL →"], [sung(CUT), 'HOW\nMUCH?!']],
    total: [[talk(165.78), 1], [talk(166.5), 1000000], [talk(167.88), 1500000], [talk(169.0), 1500300], [talk(169.75), 1500349]] };
  if (typeof module !== 'undefined') module.exports = S; else globalThis.S = S;
})();
