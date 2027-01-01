// One timeline for picture and sound. Times are bar:beat on the song's own grid.
export const BPM = 98.18, BEAT = 60 / BPM, BAR = BEAT * 4, FPS = 30, BARS = 22, DUR = BARS * BAR;
export const T = (bar, beat = 0) => bar * BAR + beat * BEAT;
// Song edit: the drop is at 39.10 s in the file. Each cut starts and ends on a bar line.
const D = 39.10;
export const SONG = [
  { at: T(0), from: D - 2 * BAR, len: T(9, 3) },              // rise, first drop, eight loud bars minus the last beat
  { at: T(9, 3), from: D + 7 * BAR + 3 * BEAT, len: BEAT, fade: .25 }, // the song's own one-beat hole
  { at: T(12), from: D + 8 * BAR, len: 4 * BAR },              // second drop
  { at: T(16), from: D + 16 * BAR, len: 6 * BAR },             // bass falls away
];
// Picture hits: shake (s), zoom punch (z), white flash (f), colour split (c)
export const HITS = [
  [T(0, 2), .25, .02, 0, .2], [T(1), .3, .03, 0, .2], [T(1, 2), .3, .03, 0, .2],
  [T(2), 1.3, .1, .75, 1], [T(2, 2), .6, .05, .1, .5], [T(3), .5, .05, 0, .5], [T(3, 2), .7, .05, .25, .5],
  [T(4), .8, .06, 0, .6], [T(4, 1), .35, .02, 0, .2], [T(4, 2), .8, .06, .1, .5], [T(5), 1, .07, .2, .7], [T(5, 2), .7, .05, .1, .5],
  [T(6), .3, .03, 0, .3], [T(6, 1), .3, .03, 0, .3], [T(6, 2), .4, .04, 0, .4], [T(6, 3), .5, .05, 0, .5],
  [T(7), .6, .05, .1, .5], [T(7, 1), .4, .03, 0, .3], [T(7, 2), .8, .06, .12, .6], [T(7, 3), 1, .07, .15, .6],
  [T(8), .8, .05, 0, .5], [T(8, 1), .8, .05, 0, .5], [T(8, 2), .8, .05, 0, .5], [T(8, 3), .8, .05, 0, .5],
  [T(9), 1, .06, 0, .5], [T(9, 1), 1, .06, 0, .5], [T(9, 2), 1.2, .07, 0, .6],
  [T(10, 2), .15, .02, 0, .5], [T(11), .9, .08, 0, .5],
  [T(12), 1.6, .13, .9, 1.2], [T(12, 2), .8, .06, .15, .6], [T(13), .6, .05, .2, .5], [T(13, 2), 1.1, .08, .2, .8], [T(13, 3), .7, .05, .1, .5],
  [T(14), .8, .06, .15, .5], [T(14, 1), .4, .03, .12, .3], [T(14, 2), .5, .03, .12, .3], [T(14, 3), .5, .03, .12, .3], [T(15), .7, .05, .15, .5], [T(15, 2), 1.3, .1, .3, 1],
  [T(16), 0, .02, .5, 0], [T(20, 2), .7, .05, .1, .3], [T(21), .35, .04, .1, .2],
];
// Captions: white set-up, ember punch line
export const CAPS = [
  { a: T(0), b: T(1), l: [['If this fire smokes,', T(0) - 1], ["they're found.", T(0, 1.5), 1]], tag: 'As the story is told · Caribbean, 1730s' },
  { a: T(1), b: T(2), l: [["If they don't eat,", T(1)], ["they can't fight.", T(1, 2), 1]], y: .5 },
  { a: T(2), b: T(4), l: [['They escaped slavery', T(2)], ['into the mountains.', T(3), 1]] },
  { a: T(4), b: T(5), l: [['An empire', T(4)], ['came after them.', T(4, 2), 1]] },
  { a: T(5), b: T(6), l: [['It took', T(5)], ['their town.', T(5, 2), 1]] },
  { a: T(6), b: T(7), l: [['They', T(6)], ['fought on.', T(6, 2), 1]] },
  { a: T(7), b: T(7, 2), l: [['Wild hog.', T(7), 1]] }, { a: T(7, 2), b: T(7, 3), l: [['Pepper.', T(7, 2), 1]] }, { a: T(7, 3), b: T(8), l: [['Allspice.', T(7, 3), 1]] },
  { a: T(8), b: T(10), l: [['Dig deep.', T(8)], ['Bury the fire.', T(9), 1]], y: .735 },
  { a: T(10), b: T(11), l: [['One wisp', T(10)], ['gets out.', T(10, 2), 1]], y: .72 },
  { a: T(12), b: T(13), l: [['The trees', T(12)], ['are moving.', T(12, 2), 1]] },
  { a: T(13), b: T(14), l: [['The hunted', T(13)], ['hit back.', T(13, 2), 1]] },
  { a: T(14), b: T(15), l: [['About a decade', T(14)], ['of war.', T(14, 2), 1]] },
  { a: T(15), b: T(16), l: [['The empire', T(15)], ['offers peace.', T(15, 2), 1]] },
  { a: T(16, 1), b: T(18), l: [['They kept', T(16, 1)], ['their freedom.', T(17), 1]] },
  { a: T(18), b: T(19), l: [['Today, nobody', T(18)], ['hides the smoke.', T(18, 2), 1]], y: .7 },
  { a: T(19), b: T(20), l: [['You know it as', T(19)], ['jerk.', T(19, 2), 1]] },
  { a: T(20), b: T(21), l: [['Where did the', T(20)], ['first stand open?', T(20, 2), 1]] },
];
