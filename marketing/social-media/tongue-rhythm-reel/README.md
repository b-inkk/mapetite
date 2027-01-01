# Tongue rhythm reel

A 44.6-second vertical video (1080x1920, 60 fps). Food slides down a road in time with the music and the viewer licks LEFT, RIGHT or OUT. Four worlds: Naples, Mexico, Osaka, Paris. A seagull gets closer in each and steals the last ice cream. Made for reach: the game appears only on signs. Post text is in `POST.md`. Nothing here is served or deployed.

`./build.sh` writes `out/tongue-rhythm-reel.mp4`. For quick looks: `node render.mjs stills 1 17.3` or `node render.mjs sheet 0 44 20 5`.

| File | What it holds |
| --- | --- |
| `score.js` | Every tap, gate and sign. Picture and music both read it. |
| `art.js` | Food, worlds, mascot, seagull and mouth |
| `reel.js` | The road, the tongue's moves and each frame |
| `music.cjs` | The music |

The paper drawing kit and the synthesiser come from `../hawaiian-pizza-reel`, so keep that folder.

Tunes, all out of copyright: Tarantella Napoletana, La Cucaracha and Sakura Sakura (traditional), and the Can-can from Offenbach's *Orpheus in the Underworld* (1858).
