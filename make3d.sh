#!/bin/bash
# usage: make3d.sh <videodir name> <scene js> <mp3 url>
set -e
V=$1; SC=$2; URL=$3; D=~/channel/videos/$V
mkdir -p $D/build; cd $D/build
curl -sSfL -o adam.mp3 "$URL"
ffmpeg -y -loglevel error -i adam.mp3 -af "atempo=1.12" -ac 1 -ar 24000 adam_fast.wav
cd ~/channel && python3 ~/tools/align_audio.py videos/$V/spec.json videos/$V/build/adam_fast.wav 2>&1 | grep durs
cd ~/channel/r3d && python3 build.py $SC $D/build/scene.html && cp three.module.min.js $D/build/ 2>/dev/null || true
node render.js $D/build/scene.html $D/build/timing.json $D/build/video3d.mp4 | tail -1
cd ~/channel && python3 ~/tools/mux3d.py videos/$V/spec.json
