# usage: python3 check.py videos/<name>/spec.json  -> duration, word-match vs script, missing words, frame grabs
import sys,json,os,re,subprocess,difflib,numpy as np,soundfile as sf
from scipy.signal import resample_poly
from faster_whisper import WhisperModel
sp=sys.argv[1]; d=os.path.dirname(sp); s=json.load(open(sp)); mp4=os.path.join(d,s["slug"]+".mp4")
dur=float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",mp4]))
a,sr=sf.read(os.path.join(d,"build","narration.wav"))
if a.ndim>1: a=a.mean(1)
segs,_=WhisperModel("base.en",device="cpu",compute_type="int8").transcribe(resample_poly(a,16000,sr).astype(np.float32),language="en")
heard=" ".join(x.text for x in segs)
n=lambda t:[re.sub(r"[^a-z0-9]","",w.lower()) for w in t.replace("-"," ").split() if re.sub(r"[^a-z0-9]","",w.lower())]
A=n(" ".join(b["say"] for b in s["beats"])); B=n(heard)
sm=difflib.SequenceMatcher(None,A,B,autojunk=False)
miss=[" ".join(A[i1:i2])+" -> "+" ".join(B[j1:j2]) for t,i1,i2,j1,j2 in sm.get_opcodes() if t!="equal"]
print(f"{s['slug']}: {dur:.1f}s  match {sm.ratio():.3f}"); print(" diffs:",miss)
for k,t in enumerate([0,dur*0.33,dur*0.66]):
    subprocess.run(["ffmpeg","-y","-loglevel","error","-ss",str(t),"-i",mp4,"-frames:v","1","-vf","scale=270:-1",f"/tmp/{s['slug']}_f{k}.jpg"])
