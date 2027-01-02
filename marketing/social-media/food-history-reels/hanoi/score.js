// One timeline for picture and sound. Times are bar:beat on the song's own grid.
export const BPM = 98.18, BEAT = 60 / BPM, BAR = BEAT * 4, FPS = 30, BARS = 24, DUR = BARS * BAR, FOE = 'fre';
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
  { a: T(0), b: T(1), l: [['They beheaded her husband.', T(0) - 1], ['She kept cooking.', T(0, 2), 1]], tag: 'Vietnam, under French rule', y: .7 },
  { a: T(1), b: T(2), l: [['Out front: French soldiers.', T(1)], ['In the back: rebels.', T(1, 1.5), 1]], y: .5 },
  { a: T(2), b: T(4), l: [['France ruled Vietnam', T(2)], ['at gunpoint.', T(3), 1]] },
  { a: T(4), b: T(5), l: [['The rebels needed', T(4)], ['a place to hide.', T(4, 2), 1]] },
  { a: T(5), b: T(6), l: [['So one couple', T(5)], ['opened a restaurant.', T(5, 2), 1]] },
  { a: T(6), b: T(7), l: [['Fish for the soldiers.', T(6)], ['Secrets for the rebels.', T(6, 2), 1]] },
  { a: T(7), b: T(8), l: [['They fooled the French', T(7)], ['for 20 years.', T(7, 2), 1]], y: .5 },
  { a: T(8), b: T(9, 3), l: [['Then one night,', T(8)], ['the soldiers knew.', T(8, 2), 1]], y: .735 },
  { a: T(9, 3.3), b: T(11), l: [['They killed her husband.', T(9, 3.3)], ['The stove went cold.', T(10, 1.5), 1]], y: .74 },
  { a: T(11), b: T(11, 2), l: [['She lit it again.', T(11), 1]], y: .74 },
  { a: T(12), b: T(13), l: [['In 1908, other cooks', T(12)], ['joined the fight!', T(12, 2), 1]] },
  { a: T(13), b: T(14), l: [['They drugged', T(13)], ['200 French soldiers!', T(13, 1), 1]] },
  { a: T(14), b: T(15), l: [['The plot was betrayed.', T(14)], ['Rebels were executed.', T(14, 2), 1]] },
  { a: T(15), b: T(16), l: [['But her fire', T(15)], ['never went out!', T(15, 2), 1]] },
  { a: T(16), b: T(17), l: [['France lost.', T(16)], ['Her family kept cooking.', T(16, 2), 1]] },
  { a: T(17), b: T(18), l: [['Six generations later,', T(17)], ["they're still open.", T(17, 2), 1]] },
  { a: T(18), b: T(19), l: [['Even their street', T(18)], ['is named after the dish:', T(18, 1.5), 1]] },
  { a: T(19), b: T(20), l: [['Chả cá.', T(19), 1], ['Turmeric fish with dill.', T(19, 2)]] },
  { a: T(20), b: T(22), l: [['People still', T(20)], ['follow the steam.', T(20, 2), 1]] },
  { a: T(22), b: T(24) + 1, l: [['To one old city.', T(22)], ['Could you find it?', T(22, 2), 1]] },
];
