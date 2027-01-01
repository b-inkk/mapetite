#!/bin/sh
# Builds out/tongue-rhythm-reel.mp4 (Node 22, Playwright with Chromium, ffmpeg). About two minutes.
set -e; cd "$(dirname "$0")"; mkdir -p out
node music.cjs & node render.mjs video 4; wait
ffmpeg -v error -y -i out/video.mp4 -i out/music.wav -c:v copy -c:a aac -b:a 320k -ar 48000 -movflags +faststart out/tongue-rhythm-reel.mp4
