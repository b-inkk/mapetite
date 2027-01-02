// One timeline for picture and sound. Times are bar:beat on the song's own grid.
export const BPM = 98.18, BEAT = 60 / BPM, BAR = BEAT * 4, FPS = 30, BARS = 24, DUR = BARS * BAR, FOE = 'voc';
export const T = (bar, beat = 0) => bar * BAR + beat * BEAT;
const D = 39.10; // first drop in the file
export const SONG = [
  { at: T(0), from: D + 22 * BAR, len: 2 * BAR }, { at: T(2), from: D + 24 * BAR, len: T(7, 3), fade: .12 },
  { at: T(12), from: D + 32 * BAR, len: 4 * BAR }, { at: T(16), from: D + 16 * BAR, len: 8 * BAR },
];
export const STOP = 1e6, LOUD = [[0, T(9, 3)], [T(12), T(16)]];
export const isLoud = t => LOUD.some(([a, b]) => t >= a - 1e-4 && t < b - 1e-4);
export const W = t => { if (!isLoud(t)) return t; const b = t / BEAT + 1e-4, i = Math.floor(b), f = b - i; return (i + .8 * (1 - Math.exp(-5.5 * f)) / (1 - Math.exp(-5.5)) + .2 * f) * BEAT; };
const H = (b, k, s, f = .1, c) => [T(b, k), s, s * .065, f, c ?? s * .6]; // shake, zoom, flash, colour split
export const HITS = [
  H(0, 0, 1.1, 0), H(0, 1, 1), H(0, 2, 1), H(0, 3, 1.1), H(1, 0, .5, .05), H(1, 1, .35, .04), H(1, 2, .55, .06), H(1, 3, .4, .05),
  [T(2), 1.5, .11, .8, 1.1], H(2, 1, 1.1, .3), H(2, 2, .9, .2), H(2, 3, .6), H(3, 0, .9, .2), H(3, 1, .7), H(3, 2, .8), H(3, 3, .8),
  H(4, 0, .8), H(4, 1, .8), H(4, 2, .5, .08), H(4, 3, .4, .05), H(5, 0, 1, .15), H(5, 1, 1), H(5, 2, 1), H(5, 3, 1),
  H(6, 0, 1.1, .2), H(6, 1, 1.1, .2), H(6, 2, 1.1, .2), [T(6, 3), 1.5, .11, .6, 1.1], H(7, 0, .8), H(7, 1, .7), H(7, 2, .8), H(7, 3, .7),
  H(8, 0, .9, .25), H(8, 1, .75), H(8, 2, 1, .25), H(8, 3, .85), H(9, 0, 1.1, .3), H(9, 1, 1), H(9, 2, 1.3, .35), [T(11), .6, .06, .1, .5],
  [T(12), 1.8, .14, .95, 1.3], H(12, 1, .9, .2), H(12, 2, 1.2, .35), H(12, 3, .9), H(13, 0, 1.1, .25), H(13, 1, .8), H(13, 2, 1.1, .3), H(13, 3, .8), [T(14), 1.1, .08, .4, .7], H(14, 1, .7, .15), H(14, 2, .9, .25), H(14, 3, .7),
  H(15, 0, 1, .25), H(15, 1, .7), H(15, 2, .9, .15), H(15, 3, .6), [T(16), 0, .01, .1, 0],
];
export const CAPS = [
  { a: T(0), b: T(1), l: [['They beheaded the leaders', T(0) - 1], ['over a spice.', T(0, 2), 1]], tag: 'The Spice Islands, 1621', y: .7 },
  { a: T(1), b: T(2), l: [['In Europe, nutmeg', T(1)], ['made men rich.', T(1, 1.5), 1]], y: .5 },
  { a: T(2), b: T(4), l: [['On the whole planet,', T(2)], ['it grew on a few tiny islands.', T(3), 1]] },
  { a: T(4), b: T(5), l: [['So the Dutch came', T(4)], ['to take them all.', T(4, 2), 1]] },
  { a: T(5), b: T(6), l: [['Island after island fell.', T(5)], ['One refused.', T(5, 2), 1]] },
  { a: T(6), b: T(7), l: [['39 English sailors', T(6)], ['dug in with the islanders.', T(6, 2), 1]] },
  { a: T(7), b: T(8), l: [['Outside: Dutch warships.', T(7)], ['Inside: no way out.', T(7, 2), 1]], y: .5 },
  { a: T(8), b: T(9, 3), l: [['They held out', T(8)], ['for four years.', T(8, 2), 1]], y: .735 },
  { a: T(9, 3.3), b: T(11), l: [['Then the Dutch ambushed', T(9, 3.3)], ['their captain at sea.', T(10, 1.5), 1]], y: .74 },
  { a: T(11), b: T(11, 2), l: [['He never came back.', T(11), 1]], y: .74 },
  { a: T(12), b: T(13), l: [['The Dutch took everything.', T(12), 1]] },
  { a: T(13), b: T(14), l: [['They burned the villages.', T(13)], ['They enslaved the survivors.', T(13, 2), 1]] },
  { a: T(14), b: T(15), l: [['15,000 people', T(14)], ['lived on those islands.', T(14, 1.5)]] },
  { a: T(15), b: T(16), l: [['Only about 1,000', T(15)], ['were left.', T(15, 2), 1]] },
  { a: T(16), b: T(17), l: [['Years later, the two sides', T(16)], ['made a deal.', T(16, 2), 1]] },
  { a: T(17), b: T(18), l: [['The Dutch kept the nutmeg.', T(17)], ['England kept another island:', T(17, 2)]] },
  { a: T(18), b: T(19), l: [['Manhattan.', T(18), 1]], y: .6 },
  { a: T(19), b: T(20), l: [['All for the spice', T(19)], ['in your pumpkin pie.', T(19, 2), 1]] },
  { a: T(20), b: T(22), l: [['Follow the smell', T(20)], ['all the way back.', T(20, 2), 1]] },
  { a: T(22), b: T(24) + 1, l: [['One tiny island.', T(22)], ['Could you find it?', T(22, 2), 1]] },
];
