# render all beats reusing build/narration.wav + timing.json from a --stills run, in parallel
import sys,json,os
sys.path.insert(0,os.path.expanduser("~/channel")); import engine
import soundfile as sf
from multiprocessing import Pool
sp=sys.argv[1]; v=engine.Video(sp); tj=json.load(open(os.path.join(v.build,"timing.json")))
v.durs,v.words=tj["durs"],tj["words"]; _,v.sr=sf.read(os.path.join(v.build,"narration.wav"))
with Pool(2) as p: p.map(engine._rb,[(sp,i) for i in range(len(v.beats))])
engine.assemble(v)
