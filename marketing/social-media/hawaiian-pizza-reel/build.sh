#!/bin/sh
# Builds out/hawaiian-pizza-reel.mp4 (Node 22, Playwright with Chromium, ffmpeg).
set -e; cd "$(dirname "$0")"
node audio/song.cjs & node render.mjs video 4; wait
ffmpeg -v error -y -i out/video.mp4 -i out/music.wav -c:v copy -c:a aac -b:a 320k -ar 48000 -movflags +faststart -shortest out/hawaiian-pizza-reel.mp4
