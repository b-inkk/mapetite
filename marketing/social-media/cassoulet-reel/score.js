// One timeline for picture and sound. Times are bar:beat on the song's own grid.
export const BPM = 98.18, BEAT = 60 / BPM, BAR = BEAT * 4, FPS = 30, BARS = 24, DUR = BARS * BAR;
export const T = (bar, beat = 0) => bar * BAR + beat * BEAT;
const D = 39.10; // first drop in the file; this reel uses the later drops
export const SONG = [
  { at: T(0), from: D + 22 * BAR, len: 2 * BAR }, { at: T(2), from: D + 24 * BAR, len: T(7, 3), fade: .12 },
  { at: T(12), from: D + 32 * BAR, len: T(2, 2) }, { at: T(16), from: D + 16 * BAR, len: 8 * BAR },
];
export const STOP = T(14, 2); // the record stops
export const LOUD = [[0, T(9, 3)], [T(12), STOP]];
export const isLoud = t => LOUD.some(([a, b]) => t >= a - 1e-4 && t < b - 1e-4);
export const W = t => { if (!isLoud(t)) return t; const b = t / BEAT + 1e-4, i = Math.floor(b), f = b - i; return (i + .8 * (1 - Math.exp(-5.5 * f)) / (1 - Math.exp(-5.5)) + .2 * f) * BEAT; };
const H = (b, k, s, f = .1, c) => [T(b, k), s, s * .065, f, c ?? s * .6]; // shake, zoom, flash, colour split
export const HITS = [
  H(0, 0, 1.1, 0), H(0, 1, 1), H(0, 2, 1), H(0, 3, 1.1), H(1, 0, .5, .05), H(1, 1, .35, .04), H(1, 2, .55, .06), H(1, 3, .4, .05),
  [T(2), 1.5, .11, .8, 1.1], H(2, 1, .8), H(2, 2, .9, .2), H(2, 3, .6), H(3, 0, .9, .2), H(3, 1, .7), H(3, 2, .8), H(3, 3, .8),
  H(4, 0, 1.2, .3), H(4, 1, 1.1, .25), H(4, 2, .5, .08), H(4, 3, .4, .05), H(5, 0, 1, .15), H(5, 1, 1), H(5, 2, 1), H(5, 3, 1.2, .3),
  H(6, 0, .9, .2), H(6, 1, .7), H(6, 2, 1, .2), H(6, 3, 1.2, .25), H(7, 0, .8), H(7, 1, .8), H(7, 2, .9), H(7, 3, .9),
  H(8, 0, .7), H(8, 1, .75), H(8, 2, .8), H(8, 3, .9), H(9, 0, 1), H(9, 1, 1.1), H(9, 2, 1.3, .15), [T(11), .6, .06, .1, .5],
  [T(12), 1.8, .14, .95, 1.3], H(12, 1, .8, .15), H(12, 2, 1.1, .25), H(12, 3, .8), H(13, 0, 1.1, .25), H(13, 1, .8), H(13, 2, 1.1, .25), H(13, 3, .8), [T(14), 1, .08, .45, .7], H(14, 1, .7, .2),
  [STOP, .9, -.05, 0, 1.4], [T(16), 0, .01, .12, 0],
];
export const CAPS = [
  { a: T(0), b: T(1), l: [['If this gate breaks,', T(0) - 1], ['they all die.', T(0, 1), 1]], tag: 'France, 1355 · the legend', y: .7 },
  { a: T(1), b: T(2), l: [['And inside the walls,', T(1)], ['the food is almost gone.', T(1, 1.5), 1]], y: .5 },
  { a: T(2), b: T(4), l: [['The English army', T(2)], ['has them trapped.', T(3), 1]] },
  { a: T(4), b: T(5), l: [["They're too hungry", T(4)], ['to keep fighting.', T(4, 2), 1]] },
  { a: T(5), b: T(6), l: [['So she puts it all', T(5)], ['in one pot.', T(5, 2), 1]], y: .72 },
  { a: T(6), b: T(7), l: [['The last beans,', T(6)], ['the last sausage,', T(6, 2)], ['the last duck.', T(6, 3), 1]] },
  { a: T(7), b: T(8), l: [['The stew needs time.', T(7)], ["The gate won't last.", T(7, 2), 1]], y: .5 },
  { a: T(8), b: T(9), l: [['Every hit', T(8)], ['breaks it a little more.', T(8, 1.5), 1]], y: .735 },
  { a: T(9), b: T(9, 3), l: [['One more', T(9)], ["and they're in.", T(9, 1), 1]], y: .735 },
  { a: T(9, 3.3), b: T(11), l: [['Then they eat.', T(9, 3.3)], ['Every last bite.', T(10, 1.5), 1]], y: .74 },
  { a: T(11), b: T(11, 2), l: [['And stand up.', T(11), 1]], y: .74 },
  { a: T(12), b: T(13), l: [['They throw the gate', T(12)], ['open themselves!', T(12, 2), 1]] },
  { a: T(13), b: T(14), l: [['They chase the army', T(13)], ['to the sea!', T(13, 2), 1]] },
  { a: T(14), b: STOP, l: [['One stew', T(14)], ['saved the town!', T(14, 1), 1]] },
  { a: T(14, 3.3), b: T(16), l: [['It never', T(14, 3.3)], ['happened.', T(15), 1]], y: .47 },
  { a: T(16), b: T(17), l: [['There was no siege.', T(16)], ['No feast.', T(16, 2), 1]] },
  { a: T(17), b: T(18), l: [['The army burned the town', T(17)], ['and killed many people.', T(17, 1.5), 1]] },
  { a: T(18), b: T(19), l: [['Ten years later,', T(18)], ['they rebuilt the walls.', T(18, 1.5), 1]] },
  { a: T(19), b: T(20), l: [["Now it's famous for", T(19)], ['cassoulet.', T(19, 2), 1]] },
  { a: T(20), b: T(22), l: [['People still', T(20)], ['follow the steam.', T(20, 2), 1]] },
  { a: T(22), b: T(24) + 1, l: [['To one small town.', T(22)], ['Could you find it?', T(22, 2), 1]] },
];
