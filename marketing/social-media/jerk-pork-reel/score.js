// One timeline for picture and sound. Times are bar:beat on the song's own grid.
export const BPM = 98.18, BEAT = 60 / BPM, BAR = BEAT * 4, FPS = 30, BARS = 24, DUR = BARS * BAR;
export const T = (bar, beat = 0) => bar * BAR + beat * BEAT;
// Song edit: the drop is at 39.10 s in the file. Each cut starts and ends on a bar line.
const D = 39.10;
export const SONG = [
  { at: T(0), from: D - 2 * BAR, len: T(9, 3) },              // rise, first drop, eight loud bars minus the last beat
  { at: T(9, 3), from: D + 7 * BAR + 3 * BEAT, len: BEAT, fade: .25 }, // the song's own one-beat hole
  { at: T(12), from: D + 8 * BAR, len: 4 * BAR },              // second drop
  { at: T(16), from: D + 16 * BAR, len: 8 * BAR },             // bass falls away
];
// Loud stretches: here every body and every camera moves on the beat, then settles. Outside them, motion is smooth.
export const LOUD = [[0, T(9, 3)], [T(12), T(16)]];
export const isLoud = t => LOUD.some(([a, b]) => t >= a - 1e-4 && t < b - 1e-4);
// Beat-warped clock: lunges at each beat and eases to rest before the next one
export const W = t => { if (!isLoud(t)) return t; const b = t / BEAT + 1e-4, i = Math.floor(b), f = b - i; return (i + .8 * (1 - Math.exp(-5.5 * f)) / (1 - Math.exp(-5.5)) + .2 * f) * BEAT; };
// Picture hits: shake (s), zoom punch (z), white flash (f), colour split (c)
export const HITS = [
  [T(0), .8, .05, 0, .5], [T(0, 1), .9, .06, .12, .7], [T(0, 2), .8, .06, .12, .6], [T(0, 3), .8, .07, .1, .6], [T(1), .3, .03, .05, .2], [T(1, 1), .2, .025, .04, .15], [T(1, 2), .35, .035, .06, .25], [T(1, 3), .25, .03, .05, .2],
  [T(2), 1.4, .11, .8, 1.1], [T(2, 1), .5, .04, .08, .4], [T(2, 2), .8, .06, .2, .6], [T(2, 3), .5, .04, .08, .4], [T(3), .8, .06, .15, .6], [T(3, 1), .5, .04, .08, .4], [T(3, 2), .9, .06, .25, .6], [T(3, 3), .45, .03, .06, .3],
  [T(4), .9, .07, .2, .6], [T(4, 1), .7, .05, .12, .5], [T(4, 2), .8, .05, .15, .5], [T(4, 3), .9, .05, .15, .5],
  [T(5), 1.2, .08, .2, .7], [T(5, 1), 1.2, .08, .15, .7], [T(5, 2), 1.3, .09, .15, .7], [T(5, 3), 1, .07, .3, .7],
  [T(6), .8, .06, .2, .6], [T(6, 1), .6, .04, .08, .4], [T(6, 2), .9, .07, .2, .7], [T(6, 3), 1.1, .08, .25, .7],
  [T(7), 1, .06, .15, .6], [T(7, 1), .8, .05, .08, .5], [T(7, 2), 1.2, .07, .1, .6], [T(7, 3), .5, .03, 0, .3],
  [T(8), .5, .03, .08, .4], [T(8, 1), .55, .035, .05, .35], [T(8, 2), .6, .04, .05, .4], [T(8, 3), .7, .045, .06, .45], [T(9), .8, .05, .08, .5], [T(9, 1), .95, .06, .1, .6], [T(9, 2), 1.2, .07, .12, .8],
  [T(11), .7, .09, .1, .9],
  [T(12), 1.7, .14, .95, 1.3], [T(12, 1), .6, .05, .12, .4], [T(12, 2), 1, .07, .25, .7], [T(12, 3), .5, .04, .08, .4], [T(13), .9, .06, .3, .6], [T(13, 1), .5, .04, .08, .35], [T(13, 2), 1.3, .09, .3, .9], [T(13, 3), .9, .06, .15, .6],
  [T(14), 1, .07, .3, .6], [T(14, 1), .8, .05, .25, .5], [T(14, 2), .9, .06, .3, .6], [T(14, 3), .8, .05, .25, .5], [T(15), .9, .06, .2, .6], [T(15, 1), .5, .04, .06, .3], [T(15, 2), 1.5, .11, .4, 1.1],
  [T(16), 0, .02, .5, 0],
];
// Captions: white set-up, ember punch line
export const CAPS = [ // one plain idea per bar; the opening question is answered at bars 16-17, the meal is named at bar 19
  { a: T(0), b: T(1), l: [['If they see this smoke,', T(0) - 1], ["she's dead.", T(0, 1), 1]], tag: 'Caribbean, 1730s · as the story is told', y: .7 },
  { a: T(1), b: T(2), l: [['If the fire goes out,', T(1)], ['her people starve.', T(1, 1.5), 1]], y: .5 },
  { a: T(2), b: T(4), l: [['They escaped slavery', T(2)], ['and hid in the mountains.', T(3), 1]], tag: 'The Maroons' },
  { a: T(4), b: T(5), l: [['The British army', T(4)], ['is hunting them.', T(4, 2), 1]], y: .72 },
  { a: T(5), b: T(6), l: [['So they hide the fire', T(5)], ['underground.', T(5, 2), 1]], y: .72 },
  { a: T(6), b: T(7), l: [['They cook wild hog', T(6)], ['with hot peppers', T(6, 2)], ['and allspice.', T(6, 3), 1]] },
  { a: T(7), b: T(8), l: [['Under the dirt,', T(7)], ['no smoke gets out.', T(7, 2), 1]], y: .735 },
  { a: T(8), b: T(9), l: [['But the soldiers', T(8)], ['keep getting closer.', T(8, 1.5), 1]], y: .735 },
  { a: T(9), b: T(9, 3), l: [["Now they're", T(9)], ['right above her.', T(9, 1), 1]], y: .735 },
  { a: T(9, 3.2), b: T(11), l: [['The dirt cracks.', T(9, 3.3)], ['Smoke gets out.', T(10, 1.5), 1]], y: .76 },
  { a: T(11), b: T(11, 2), l: [['He sees it.', T(11), 1]], y: .76 },
  { a: T(12), b: T(13), l: [["But those aren't trees.", T(12)], ["They're her people!", T(12, 2), 1]] },
  { a: T(13), b: T(14), l: [['They sound the horn', T(13)], ['and attack!', T(13, 2), 1]] },
  { a: T(14), b: T(15), l: [['They fight on for', T(14)], ['about ten years.', T(14, 2), 1]] },
  { a: T(15), b: T(16), l: [['The British give in', T(15)], ['and offer peace.', T(15, 2), 1]] },
  { a: T(16, 1), b: T(17), l: [['She made it.', T(16, 1), 1]] },
  { a: T(17), b: T(18), l: [['And her people', T(17)], ['stay free.', T(17, 1.5), 1]] },
  { a: T(18), b: T(19), l: [['Today, nobody', T(18)], ['hides the smoke.', T(18, 2), 1]], y: .7 },
  { a: T(19), b: T(20), l: [['That hidden meal became', T(19)], ['jerk pork.', T(19, 2), 1]] },
  { a: T(20), b: T(22), l: [['Now people', T(20)], ['follow the smoke.', T(20, 2), 1]] },
  { a: T(22), b: T(24) + 1, l: [['To one small beach.', T(22)], ['Could you find it?', T(22, 2), 1]], y: .665 },
];
