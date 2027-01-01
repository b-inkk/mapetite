#!/usr/bin/env bash
# Writes out/tikka-masala-pause-reel.mp4. Needs node with Playwright, python3 with numpy, and ffmpeg.
set -euo pipefail
cd "$(dirname "$0")"; mkdir -p out
node render.mjs out/frames & R=$!
python3 music.py out/music.wav; wait $R
ffmpeg -v error -y -framerate 30 -i out/frames/%03d.png -i out/music.wav -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" \
  -c:v libx264 -preset medium -crf 14 -g 30 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 256k -t 12 -movflags +faststart out/tikka-masala-pause-reel.mp4
