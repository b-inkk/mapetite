# Geography genius reel

A 34-second vertical video (1080x1920, 30 fps, with narration and strong language) about where chicken tikka masala is from. Post text is in `POST.md`. Nothing here is served or deployed.

The joke: every fix causes a worse problem, and it ends on "Fucking genius." The story shape is inspired by the @semigenius videos; the script, characters, drawings, voice and music are our own.

## Build

`python3 narration.py` records the voice and writes `timing.json`, then `./build.sh` writes `out/geography-genius-reel.mp4`. For quick looks: `node render.mjs stills 1 17.3`.

| File | What it holds |
| --- | --- |
| `narration.py` | The script, and the voice settings |
| `timing.json` | When each word is spoken. Shots, captions and sounds all follow it. |
| `src/film.js`, `src/cast.js` | The shots, and the characters |
| `song.cjs` | Music, sound effects and the final mix |

The paper drawing kit, the map code and the synthesiser are shared with `../hawaiian-pizza-reel/`.

## Licences

- Voice: "am_fenrir" from Kokoro-82M, Apache 2.0, commercial use allowed.
- Music and sound effects: made in code for this film. The synthesiser is MIT (see the pizza reel).
- Fonts: IM Fell English, SIL Open Font Licence. Map: Natural Earth, public domain.
