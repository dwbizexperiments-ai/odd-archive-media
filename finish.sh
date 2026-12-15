#!/bin/bash
# finish.sh <video> <outname> : wait for render, check, sheet, copy
V=$1; O=$2
for i in $(seq 1 56); do grep -q "done $V" /tmp/queue.log && break; sleep 10; done
grep "done $V" /tmp/queue.log || { echo NOTDONE; exit 1; }
cd ~/channel; S=$(python3 -c "import json;print(json.load(open('videos/$V/spec.json'))['slug'])"); F=videos/$V/$S.mp4
timeout 300 python3 check.py videos/$V/spec.json 2>&1 | grep -v "^frame\|grab" | tail -3
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $F); mkdir -p /tmp/sk
python3 - "$F" "$D" "$V" <<'PY'
import sys,subprocess
from PIL import Image
f,d,v=sys.argv[1],float(sys.argv[2]),sys.argv[3]; ts=[2+i*(d-4)/7 for i in range(8)]; c=Image.new('RGB',(270*8,480))
for j,t in enumerate(ts):
    subprocess.run(['ffmpeg','-loglevel','error','-y','-ss',str(t),'-i',f,'-frames:v','1','-vf','scale=270:480',f'/tmp/sk/{v}{j}.jpg']); c.paste(Image.open(f'/tmp/sk/{v}{j}.jpg'),(270*j,0))
c.save(f'/tmp/sheet_{v}.jpg')
PY
cp $F ~/out/$O; stat -c %s ~/out/$O
