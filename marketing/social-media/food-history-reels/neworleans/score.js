// One timeline for picture and sound. Times are bar:beat on the song's own grid.
export const BPM = 98.18, BEAT = 60 / BPM, BAR = BEAT * 4, FPS = 30, BARS = 24, DUR = BARS * BAR, FOE = 'gua';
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
  { a: T(0), b: T(1), l: [['They torched a streetcar', T(0) - 1], ['in front of 10,000 people.', T(0, 2), 1]], tag: 'The American South, 1929', y: .7 },
  { a: T(1), b: T(2), l: [['1,100 streetcar men', T(1)], ['had gone on strike.', T(1, 1.5), 1]], y: .5 },
  { a: T(2), b: T(4), l: [['So the company hired', T(2)], ['strangers to replace them.', T(3), 1]] },
  { a: T(4), b: T(5), l: [['The whole city', T(4)], ['took sides.', T(4, 2), 1]] },
  { a: T(5), b: T(6), l: [['Bricks.', T(5)], ['Bullets.', T(5, 1)], ['Dynamite.', T(5, 2), 1]] },
  { a: T(6), b: T(7), l: [['Men were shot.', T(6)], ['Two died.', T(6, 2), 1]] },
  { a: T(7), b: T(8), l: [['No work meant no pay.', T(7)], ['No pay meant no food.', T(7, 2), 1]], y: .5 },
  { a: T(8), b: T(9, 3), l: [['Armed guards', T(8)], ['drove the cars right at them.', T(8, 2), 1]], y: .735 },
  { a: T(9, 3.3), b: T(11), l: [['Weeks went by.', T(9, 3.3)], ['The families had nothing left.', T(10, 1.5), 1]], y: .74 },
  { a: T(11), b: T(11, 2), l: [['Then came a letter.', T(11), 1]], y: .74 },
  { a: T(12), b: T(13), l: [['“We are with you', T(12)], ['till hell freezes!', T(12, 2), 1]] },
  { a: T(13), b: T(14), l: [['And when it does,', T(13)], ['we will furnish blankets!”', T(13, 1.5), 1]] },
  { a: T(14), b: T(15), l: [['Two brothers', T(14)], ['fed them all for free!', T(14, 2), 1]] },
  { a: T(15), b: T(16), l: [['Giant sandwiches', T(15)], ['for 1,100 men!', T(15, 2), 1]] },
  { a: T(16), b: T(17), l: [['When a striker walked in,', T(16)], ['the cooks would joke:', T(16, 2)]] },
  { a: T(17), b: T(18), l: [['“Here comes another', T(17)], ['poor boy.”', T(17, 2), 1]] },
  { a: T(18), b: T(19), l: [['They lost the strike.', T(18)], ['The sandwich won.', T(18, 1.5), 1]] },
  { a: T(19), b: T(20), l: [['The po-boy.', T(19), 1]] },
  { a: T(20), b: T(22), l: [['People still', T(20)], ['follow the smell.', T(20, 2), 1]] },
  { a: T(22), b: T(24) + 1, l: [['To one American city.', T(22)], ['Could you find it?', T(22, 2), 1]] },
];
