import sys,json,numpy as np,soundfile as sf
from scipy.signal import resample_poly
from faster_whisper import WhisperModel
d=sys.argv[1]; idx=[int(x) for x in sys.argv[2].split(",")]
tj=json.load(open(f"{d}/timing.json")); durs=tj["durs"]
a,sr=sf.read(f"{d}/narration.wav"); a=a.mean(1) if a.ndim>1 else a
m=WhisperModel("small.en",device="cpu",compute_type="int8")
starts=np.cumsum([0]+durs)
for i in idx:
    seg=a[int(starts[i]*sr):int(starts[i+1]*sr)]
    t=" ".join(s.text for s in m.transcribe(resample_poly(seg,16000,sr).astype(np.float32),language="en")[0])
    print(i,t)
