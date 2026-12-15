# python3 align_audio.py spec.json audio.wav  -> writes build/narration.wav + timing.json using engine's aligner
import sys,os; sys.path.insert(0,os.path.expanduser("~/channel")); import engine, soundfile as sf
a,sr=sf.read(sys.argv[2]); a=a.mean(1) if a.ndim>1 else a
engine.synth=lambda text,eng,voice:(a.astype("float32"),sr)
v=engine.Video(sys.argv[1]); v.voice(); print("durs",[round(x,2) for x in v.durs],"total",round(sum(v.durs),2))
