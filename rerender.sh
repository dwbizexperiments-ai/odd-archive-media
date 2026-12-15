#!/bin/bash
# rerender.sh <video> "<scene files>"  : visuals only, reuse existing narration/timing
set -e
V=$1; SC=$2; D=~/channel/videos/$V
cd ~/channel/r3d && python3 build.py $SC $D/build/scene.html && cp three.module.min.js $D/build/ 2>/dev/null || true
node render.js $D/build/scene.html $D/build/timing.json $D/build/video3d.mp4 | tail -1
cd ~/channel && python3 ~/tools/mux3d.py videos/$V/spec.json
