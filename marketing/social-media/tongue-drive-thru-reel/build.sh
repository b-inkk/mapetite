#!/bin/sh
# ./build.sh song.mp3 -> out/tongue-drive-thru-reel.mp4. The song is not in this repo. About four minutes.
set -e; S=$(realpath "$1"); cd "$(dirname "$0")"; ./audio.sh "$S"; node render.mjs video 4
ffmpeg -v error -y -i out/video.mp4 -i out/music.wav -c:v copy -c:a aac -b:a 320k -ar 48000 -shortest -movflags +faststart out/tongue-drive-thru-reel.mp4
