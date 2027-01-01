#!/bin/sh
# ./audio.sh song.mp3 -> out/music.wav. One unbroken stretch of the song, the quiet part lifted a little, plus small licks made in code.
set -e; cd "$(dirname "$0")"; mkdir -p out; node sfx.cjs
eval "$(node -e 'const S=require("./score.js");console.log(`A=${S.A0} Y=${S.OUT} D=${S.DURATION} F=${S.OUT-S.A0-0.25} Q=${S.quiet[0]} R=${S.quiet[1]}`)')"
ffmpeg -v error -y -i "$1" -i out/sfx.wav -filter_complex "
[0:a]aresample=48000,atrim=$A:$Y,asetpts=PTS-STARTPTS,volume='1+0.9*clip((t-$Q)/0.15,0,1)*clip(($R-t)/0.1,0,1)':eval=frame,afade=t=in:d=0.03,afade=t=out:st=$F:d=0.25,apad=whole_dur=$D[m];
[m][1:a]amix=inputs=2:normalize=0,alimiter=limit=0.8:level=0,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000" -t $D out/music.wav
