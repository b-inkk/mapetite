#!/bin/sh
# Builds out/geography-genius-reel.mp4 (Node 22, Playwright with Chromium, ffmpeg). Run narration.py first if out/voice.mp3 is missing.
set -e; cd "$(dirname "$0")"
node song.cjs & node render.mjs video 4; wait
ffmpeg -v error -y -i out/video.mp4 -i out/music.wav -c:v copy -c:a aac -aac_coder fast -b:a 320k -ar 48000 -movflags +faststart -shortest out/geography-genius-reel.mp4
