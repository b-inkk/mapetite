#!/bin/sh
# ./audio.sh song.mp3 -> out/music.wav. One unbroken stretch of the song that loops on the beat, the quiet part lifted a little, plus small licks
# made in code. Cut to the exact sample, then levelled with a plain gain, because loudness filters shift the sound and would spoil the loop.
set -e; cd "$(dirname "$0")"; mkdir -p out; node sfx.cjs
eval "$(node -e 'const S=require("./score.js"),n=(t)=>Math.round(t*48000);console.log(`A=${n(S.A0)} B=${n(S.A0)+n(S.LOOP)} N=${n(S.LOOP)} Q=${S.quiet[0]} R=${S.quiet[1]} F=${S.LOOP-0.004}`)')"
ffmpeg -v error -y -i "$1" -i out/sfx.wav -filter_complex "
[0:a]aresample=48000,atrim=start_sample=$A:end_sample=$B,asetpts=N/SR/TB,volume='1+0.9*clip((t-$Q)/0.15,0,1)*clip(($R-t)/0.1,0,1)':eval=frame,afade=t=in:d=0.004,afade=t=out:st=$F:d=0.004[m];
[1:a]aresample=48000,atrim=end_sample=$N[x];[m][x]amix=inputs=2:normalize=0,atrim=end_sample=$N" -c:a pcm_f32le out/raw.wav
L=$(ffmpeg -hide_banner -i out/raw.wav -af ebur128 -f null - 2>&1 | awk '/^ +I:/{v=$2} END{print v}')
ffmpeg -v error -y -i out/raw.wav -af "volume=$(echo "-14 - ($L)" | bc)dB,alimiter=limit=0.84:level=0:latency=1,atrim=end_sample=$N" out/music.wav
