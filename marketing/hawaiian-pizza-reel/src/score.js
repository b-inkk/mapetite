// The one timeline. Picture (film.js) and sound (audio/song.cjs) both read it, so they cannot drift.
// 120 BPM: a beat is 0.5 s. Times are in seconds.
(function (root) {
  const S = {
    FPS: 30, W: 1080, H: 1920, BEAT: 0.5, DURATION: 42,
    scenes: { hook: 0, street: 4.5, cook: 7.5, look: 12.5, plop: 16.5, stare: 18.5, proud: 20, plate: 22, menu: 24, can: 27, beach: 30, flop: 32, usa: 33.5, world: 35.5, card: 38.5 },
    ev: {
      hookPlop: 1.0, crowd: 2.0, numerals: [4.5, 4.625, 4.75, 4.875], car: 4.7, dinerUp: 5.5,
      flag: 7.5, pizza: 8.75, wok: 10, toss: [10.5, 11.25, 12.0],
      glance: [12.5, 14, 15.5, 15.75, 16, 16.25], release: 16.85, plop: 17.25, more: [17.75, 18, 18.25],
      snap: 19, fork: 19.6, sweat: 21,
      slide: [22, 22.5, 23, 23.5], nails: [24.25, 24.5], think: 25.5,
      turn0: 27.25, turn1: 29.25, gasp: 29.5, hawaii: 30, fall: 32.25, stamp: 34.25,
      pinMoves: [35.5, 36.1, 36.7, 37.3], pinDrop: 39, word: 39.25, url: 39.75, comment: 40.25,
    },
    // *word* is printed in tomato. "|" starts a second line.
    caps: [
      [0, 1.0, 'He put|*canned fruit*'], [1.0, 2.0, 'on a *pizza*'],
      [2.0, 2.75, 'and people'], [2.75, 4.5, 'still haven’t|*forgiven* him.'],
      [4.5, 5.5, 'It’s *1962.*'], [5.5, 7.5, 'He runs a|*small-town diner.*'],
      [7.5, 8.75, 'He’s *Greek,*'], [8.75, 10, 'he sells *pizza,*'],
      [10, 11, 'and he also cooks'], [11, 12.5, '*sweet-and-sour*|Chinese food.'],
      [12.5, 14, 'So he looks|at the *pizza.*'], [14, 15.5, 'He looks at a can|of *pineapple.*'],
      [18.5, 20, 'His customers|look at him'], [20, 22, 'like he’s|*lost his mind.*'],
      [22, 24, 'Hardly anyone|*wants it.*'],
      [24, 25.5, 'But he keeps it|on the *menu.*'], [25.5, 27, 'And it needs|a *name.*'],
      [27, 28.5, 'So he turns|the can around'], [28.5, 30, 'and reads|the *label.*'],
      [32, 33.5, 'He wasn’t|in *Hawaii.*'], [33.5, 35.5, 'He wasn’t even|in *America.*'],
      [35.5, 37, 'So *where*|was he?'], [37, 38.5, '*Drop your pin.*'],
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = S; else root.S = S;
})(globalThis);
