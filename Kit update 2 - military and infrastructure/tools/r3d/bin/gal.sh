#!/bin/bash
# gal.sh <galdata.js> <outname> [extra kit files...] : render gallery stills + contact sheet /tmp/gal_<outname>.jpg
G=$1; O=$2; shift 2; R=/root/channel/r3d; K=$R/kit
cd $R && python3 build.py $K/kit_base.js $K/kit_vehicles.js $K/kit_structures.js $K/kit_sets.js $K/kit_military.js "$@" $G $K/gallery.js /tmp/gal_$O.html 2>&1 | tail -1
N=$(grep -c "^  \['" $G); N=$((N+$(grep -o "\], \['" $G | wc -l)))
python3 -c "
import json,re
s=open('$G').read(); n=len(re.findall(r\"\[\s*'[^']*',\s*\(\)\", s)); json.dump({'durs':[4]*n,'words':[[] for _ in range(n)]},open('/tmp/gal_$O.json','w')); print('items',n)"
rm -rf /tmp/galst_$O; timeout 900 node render.js /tmp/gal_$O.html /tmp/gal_$O.json /tmp/x.mp4 --stills /tmp/galst_$O 2>&1 | grep -iv "^ *at " | grep -i "err\|PAGE" | head -5
python3 - <<PY
from PIL import Image
import glob
fs=sorted(glob.glob('/tmp/galst_$O/s*.jpg')); cols=8; rows=(len(fs)+cols-1)//cols
c=Image.new('RGB',(240*cols,427*rows))
for j,f in enumerate(fs): c.paste(Image.open(f).resize((240,427)),(240*(j%cols),427*(j//cols)))
c.save('/tmp/gal_$O.jpg'); print('sheet',len(fs))
PY
