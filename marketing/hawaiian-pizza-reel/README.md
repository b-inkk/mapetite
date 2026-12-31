# Hawaiian pizza reel

A 42-second vertical video (1080x1920, 30 fps) for Reels, TikTok and Shorts. It tells the Hawaiian pizza story and ends as a round of the game. **The video and the caption must never show the answer.** Post text is in `POST.md`.

Not part of the website: nothing here is served or deployed.

## Build

`./build.sh` writes `out/hawaiian-pizza-reel.mp4`. For quick looks: `node render.mjs stills 1 17.3` or `node render.mjs sheet 0 42 30 6`.

| File | What it holds |
| --- | --- |
| `src/score.js` | Every time in the film: scenes, captions, events. Picture and sound both read it. |
| `src/paper.js` | The paper cut-out drawing kit, food and characters |
| `src/maps.js` | The map, drawn from `public/map` |
| `src/film.js` | The scenes |
| `audio/song.cjs` | Music and sound effects |

## Adding narration later

The first cut has captions, music and effects but no voice. To add one, record the script, set the times in `src/score.js` to match it, and mix the voice over `out/music.wav` with the music turned down under it.

## Story notes

Facts come from the Hawaiian pizza entry in `public/data.js`. The customers' reactions are made up for the joke, so the caption says "as the story goes". The cook is a generic cartoon and the tin is an invented design.

## Licences

- Music and sound effects: made in code for this film. No samples and no trend audio.
- `audio/vendor/`: synthesiser code by Afaq Rashid, MIT (licence alongside).
- Fonts: IM Fell English and IM Fell English SC, SIL Open Font Licence, read from `public/fonts`.
- Map: Natural Earth, public domain.
