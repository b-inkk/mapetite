# Tongue drive-thru reel

A 37-second vertical video (1080x1920, 60 fps): the tongue rhythm game on a city street, cut to a "fries and chicken" parody song. Each food slides in as the song names it, the singer grabs it with his tongue and eats it, trails are for holding and sliding, and DON'T signs must be left alone. The song plays straight through with no cuts, and the beat drop at the end is a selfie close-up. The singer is an invented character, not a likeness of any real artist. Post text is in `POST.md`. Nothing here is served or deployed.

`./build.sh song.mp3` writes `out/tongue-drive-thru-reel.mp4`. **The song is copyrighted, so it is not in this public repo.** For quick looks: `node render.mjs stills 1 22` or `node render.mjs sheet 0 36 20 5`.

| File | What it holds |
| --- | --- |
| `score.js` | Song cuts, every tap, gate and sign |
| `street.js` | The screen-print look, food, city, pigeon and singer |
| `reel.js` | The road, the trails and each frame |
| `audio.sh`, `sfx.cjs` | Joins the song parts and adds the licks |

It reuses drawing code from `../hawaiian-pizza-reel` and `../tongue-rhythm-reel`, so keep both folders.

Fonts in `assets/`: Overpass (SIL OFL 1.1) and Permanent Marker (Apache 2.0).
