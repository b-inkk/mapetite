# Reel: the fire they had to hide (jerk pork, Dish No. 44)

54 seconds, 1080x1920, 30 fps. Everything on screen is modelled and lit in code; `score.js` is the single timeline that the picture, the captions and the sound all read.

- `sculpt.py` builds the cast (`assets/cast.*`, not committed)
- `lib.js` rigs, jungle, sky, fire, smoke; `shots.js` the shots; `main.js` captions and post effects
- In the loud stretches (`LOUD` in `score.js`) bodies and cameras move on the beat and settle before the next one: `W()` is the beat-warped clock, `BC()` in `shots.js` takes one camera key per beat. In the quiet stretches the camera is smooth.
- `audio.py` edits the song to the bar grid and adds synthesised layers

The song is not in the repo. To rebuild, from this folder:

    npm install && pip install numpy scipy scikit-image soundfile && mkdir -p out
    python3 sculpt.py
    node -e "import('./score.js').then(s=>require('fs').writeFileSync('out/score.json',JSON.stringify(s)))"
    python3 audio.py SONG.mp3 out/score.json out/mix.wav
    GL=.85 node render.mjs video out/video.mp4
    ffmpeg -i out/video.mp4 -i out/mix.wav -c:v libx264 -crf 18 -pix_fmt yuv420p -af volume=-1.8dB -c:a aac -b:a 256k -movflags +faststart -shortest out/reel.mp4

Check frames with `SCALE=.45 node render.mjs sheet out/sheet.jpg 0 5 12.5`.

Cover image: `COVER=pin GL=2 node render.mjs sheet out/cover.jpg 28.4` (`COVER=plain` leaves out the Mapetite pin).

## Facts

- Hiding the cooking smoke is tradition, not documented fact, and the woman is a made-up character, so the opening says "as the story is told" ([Saveur](https://www.saveur.com/jamaican-jerk-guide/); [Wikipedia](https://en.wikipedia.org/wiki/Jerk_(cooking)) calls it speculation).
- The war, the capture of Nanny Town and the 1739-40 treaties: [First Maroon War](https://en.wikipedia.org/wiki/First_Maroon_War). The treaties also required the Maroons to help return people who escaped later; say so in the post caption.
- Disguises, ambushes and the abeng horn: [Nanny Town](https://en.wikipedia.org/wiki/Nanny_Town).
- The flag is the Union flag as it was before 1801.
