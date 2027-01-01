#!/bin/sh
# ./audio.sh song.mp3 -> out/music.wav. Joins the verse to the chorus on the beat and adds small licks made in code.
set -e; cd "$(dirname "$0")"; mkdir -p out; node sfx.cjs
eval "$(node -e 'const S=require("./score.js");console.log(`A=${S.A0} C=${S.CUT} Z=${S.CUT+S.SKIP} Y=${S.OUT} D=${S.DURATION} F=${S.OUT-S.CUT-S.SKIP-0.3}`)')"
ffmpeg -v error -y -i "$1" -i out/sfx.wav -filter_complex "
[0:a]aresample=48000,asplit=2[p][q];
[p]atrim=$A:$C,asetpts=PTS-STARTPTS,afade=t=in:d=0.03,afade=t=out:st=$(echo "$C-$A-0.012"|bc):d=0.012[a];
[q]atrim=$Z:$Y,asetpts=PTS-STARTPTS,afade=t=in:d=0.012,afade=t=out:st=$F:d=0.3[b];
[a][b]concat=n=2:v=0:a=1,apad=whole_dur=$D[m];[m][1:a]amix=inputs=2:normalize=0,alimiter=limit=0.8:level=0,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000" -t $D out/music.wav
