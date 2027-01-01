# Tongue drive-thru reel

A 60-second vertical video (1080x1920, 60 fps): the tongue rhythm game as a neon drive-thru, cut to a "fries and chicken" parody song. Each food slides in as the song names it, DON'T tiles must be left alone, and the seagull cashier reads out the bill. Post text is in `POST.md`. Nothing here is served or deployed.

`./build.sh song.mp3` writes `out/tongue-drive-thru-reel.mp4`. **The song is copyrighted, so it is not in this public repo.** For quick looks: `node render.mjs stills 1 22` or `node render.mjs sheet 0 59 20 5`.

| File | What it holds |
| --- | --- |
| `score.js` | Song cuts, every tap, gate and sign |
| `neon.js` | The food, places and monster |
| `reel.js` | The road, the till and each frame |
| `audio.sh`, `sfx.cjs` | Joins the song parts and adds the licks |

It reuses drawing code from `../hawaiian-pizza-reel` and `../tongue-rhythm-reel`, so keep both folders.
