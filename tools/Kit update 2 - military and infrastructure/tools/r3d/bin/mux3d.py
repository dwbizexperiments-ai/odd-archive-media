import sys,os,json,subprocess; sys.path.insert(0,os.path.expanduser("~/channel")); import engine, soundfile as sf
spec=sys.argv[1]; v=engine.Video(spec); tj=json.load(open(os.path.join(v.build,"timing.json"))); v.durs=tj["durs"]
_,v.sr=sf.read(os.path.join(v.build,"narration.wav")); wav=os.path.join(v.build,"audio3d.wav"); v.audio(wav)
out=os.path.join(v.dir,v.spec["slug"]+".mp4")
subprocess.run(["ffmpeg","-y","-loglevel","error","-i",os.path.join(v.build,"video3d.mp4"),"-i",wav,"-map","0:v","-map","1:a","-c:v","copy","-c:a","aac","-b:a","192k","-shortest","-movflags","+faststart",out],check=True); print("wrote",out)
