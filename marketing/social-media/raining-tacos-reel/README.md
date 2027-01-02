# Raining tacos reel

A 45-second looping vertical video (1080x1920, 60 fps): the tongue rhythm game starring a smug cat on a ping-pong table, cut to "It's Raining Tacos". It opens on a close-up of the cat showing off his tongue over the song's riff. His tongue grabs each food, trails are for holding and sliding, cucumbers must be left alone, and four barriers make the viewer shut their eyes. The first three end on a ding; the last runs until the reel loops. It drives from a garage into Mexico, shown as the birthplace of the taco, then a taco dream. Post text is in `POST.md`. Nothing here is served or deployed.

`./build.sh song.mp3` writes `out/raining-tacos-reel.mp4`. **The song is copyrighted, so it is not in this public repo.** For quick looks: `node render.mjs stills 1 22` or `node render.mjs sheet 0 43 20 5`.

| File | What it holds |
| --- | --- |
| `score.js` | The stretch of song, every tap, gate and sign |
| `cat.js` | The cat, the food, the three worlds and the mouse |
| `reel.js` | The road, the taco rain and each frame |
| `audio.sh`, `sfx.cjs` | Cuts the song to an exact loop and adds the licks |

It reuses drawing code from `../hawaiian-pizza-reel`, `../tongue-rhythm-reel` and `../tongue-drive-thru-reel`, so keep those folders.
