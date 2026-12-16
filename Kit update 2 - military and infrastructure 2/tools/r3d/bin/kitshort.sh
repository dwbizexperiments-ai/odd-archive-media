#!/bin/bash
# kitshort.sh <videodir> [mp3 url|file] [--preview]
#  Builds a short ONLY from videos/<dir>/spec.json (sets/actors/beats with shots) using the kit + runner.
#  With an mp3: speeds it 1.12x, aligns, renders at 24 fps, muxes music.  --preview: fake 4 s/beat timing, stills only -> /tmp/prev_<dir>.jpg
set -e
V=$1; SRC=$2; D=~/channel/videos/$V; R=~/channel/r3d; K=$R/kit; mkdir -p $D/build
python3 ~/tools/spec2js.py $D/spec.json $D/build/spec.js
cd $R && python3 build.py $K/kit_base.js $K/kit_vehicles.js $K/kit_structures.js $K/kit_sets.js $K/kit_military.js $K/kit_rail_bridge.js $K/kit_batch2.js $K/kit_batch3.js $K/kit_batch4.js $D/build/spec.js $K/runner.js $D/build/scene.html
if [ "$SRC" = "--preview" ]; then
  python3 -c "import json;n=len(json.load(open('$D/spec.json'))['beats']);json.dump({'durs':[4]*n,'words':[[] for _ in range(n)]},open('$D/build/prev.json','w'))"
  rm -rf /tmp/prev_$V; node render.js $D/build/scene.html $D/build/prev.json /tmp/x.mp4 --stills /tmp/prev_$V 2>&1 | grep -i "err\|PAGE" | head -5 || true
  python3 - <<PY
from PIL import Image
import glob
fs=sorted(glob.glob('/tmp/prev_$V/s*.jpg')); cols=min(8,len(fs)); rows=(len(fs)+cols-1)//cols
c=Image.new('RGB',(300*cols,533*rows))
for j,f in enumerate(fs): c.paste(Image.open(f).resize((300,533)),(300*(j%cols),533*(j//cols)))
c.save('/tmp/prev_$V.jpg'); print('preview /tmp/prev_$V.jpg', len(fs))
PY
  exit 0
fi
cd $D/build
case "$SRC" in http*) curl -sSfL -o adam.mp3 "$SRC";; *) cp "$SRC" adam.mp3;; esac
ffmpeg -y -loglevel error -i adam.mp3 -af "atempo=1.12" -ac 1 -ar 24000 adam_fast.wav
cd ~/channel && MIN_LEN=${MIN_LEN:-0} TAIL=${TAIL:-1.2} python3 ~/tools/align_audio.py videos/$V/spec.json videos/$V/build/adam_fast.wav 2>&1 | grep durs
cd $R && node render.js $D/build/scene.html $D/build/timing.json $D/build/video3d.mp4 --fps ${FPS:-24} | tail -1
cd ~/channel && MIN_LEN=${MIN_LEN:-0} TAIL=${TAIL:-1.2} python3 ~/tools/mux3d.py videos/$V/spec.json
