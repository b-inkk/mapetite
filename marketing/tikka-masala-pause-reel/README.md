# Tikka masala pause reel

A 12-second looping vertical video (1080x1920, 30 fps) for Reels, TikTok and Shorts. A pin flies between India and Scotland, and every frame shows a finished result, so wherever the viewer pauses is their guess. Post text is in `POST.md`. Nothing here is served or deployed.

`./build.sh` writes `out/tikka-masala-pause-reel.mp4`. For quick looks: `node render.mjs out/look 0,46,50`.

| File | What it holds |
| --- | --- |
| `reel.js` | The route, the levels and the drawing. Distances, distance bands and pin colours follow the game's. |
| `music.py` | The music, synthesised from scratch |

To make another dish: change `HOME`, `STOPS`, `LEVELS`, the title, the winning card and the photo in `reel.js`, then check `out/frames/states.json` still has a few `win` frames and eight zones on the target bar.

Photo: "Chicken tikka masala (cropped)" by Michael Hays, CC BY 2.0, https://commons.wikimedia.org/wiki/File:Chicken_tikka_masala_(cropped).jpg
