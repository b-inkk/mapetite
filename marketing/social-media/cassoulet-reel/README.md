# Reel: the stew that saved a town (cassoulet, Dish No. 31)

59 seconds, 1080x1920, 30 fps. Built with the same tools as `../jerk-pork-reel`: `score.js` is the single timeline for picture, captions and sound.

- `sculpt.py` builds the medieval cast (`assets/cast.*`, not committed); `lib.js` rigs, sky, plants and surface detail; `shots.js` the town, gate, army and shots; `main.js` captions and post effects
- `audio.py` edits the song (not in the repo) to the bar grid and adds synthesised layers

To rebuild, from this folder:

    npm install && pip install numpy scipy scikit-image soundfile && mkdir -p out
    python3 sculpt.py
    node -e "import('./score.js').then(s=>require('fs').writeFileSync('out/score.json',JSON.stringify(s)))"
    python3 audio.py SONG.mp3 out/score.json out/mix.wav
    GL=1 node render.mjs video out/video.mp4
    ffmpeg -i out/video.mp4 -i out/mix.wav -c:v libx264 -crf 18 -maxrate 20M -bufsize 40M -pix_fmt yuv420p -af volume=-1.5dB -c:a aac -b:a 320k -movflags +faststart -shortest out/reel.mp4

## Facts

- The siege feast is a legend, and the reel says so: the opening is tagged "the legend" and the story is then taken apart. The cook is invented.
- No siege: [National Geographic](https://www.nationalgeographic.com/travel/article/deconstructing-cassoulet-classic-french-stew) ("no such siege occurred") and [Wikipedia: Cassoulet](https://en.wikipedia.org/wiki/Cassoulet).
- 31 October 1355: the Black Prince's army sacked and burned the town and killed many of its people ([Castelnaudary](https://en.wikipedia.org/wiki/Castelnaudary), [Cassoulet](https://en.wikipedia.org/wiki/Cassoulet)). French Wikipedia says it was partly burned.
- The walls "were not rebuilt until 10 years later" ([Castelnaudary](https://en.wikipedia.org/wiki/Castelnaudary)).
- Medieval versions used broad beans; white beans came later.
