# usage (inside videos/<name>/clips): python3 ~/channel/fastclip.py ../clips.txt
# lines: name|File title|license|author  -- downloads a Commons video (720p transcode if available, else original) as name.webm/.ogv
import sys,hashlib,urllib.parse,urllib.request,json,os,time
from concurrent.futures import ThreadPoolExecutor
H={"User-Agent":"OddArchiveBot/1.0 (https://github.com/dwbizexperiments-ai/odd-archive-media; dwbizexperiments@gmail.com)"}
def get(u):
    for a in range(3):
        try: return urllib.request.urlopen(urllib.request.Request(u,headers=H),timeout=300).read()
        except urllib.error.HTTPError as e:
            if e.code==429: time.sleep(8*(a+1)); continue
            return None
        except Exception: time.sleep(3)
    return None
def one(line):
    p=line.strip().split("|"); name,title=p[0],p[1]; lic=p[2] if len(p)>2 else "?"; art=p[3] if len(p)>3 else ""
    if any(f.startswith(name+".") for f in os.listdir(".")): return name,None,"have"
    n=title.replace(" ","_"); h=hashlib.md5(n.encode()).hexdigest(); q=urllib.parse.quote(n); B="https://upload.wikimedia.org/wikipedia/commons"
    for suf in [".720p.vp9.webm",".480p.vp9.webm",".720p.webm",".480p.webm"]:
        d=get(f"{B}/transcoded/{h[0]}/{h[:2]}/{q}/{q}{suf}")
        if d and len(d)>10000: ext="webm"; break
    else:
        d=get(f"{B}/{h[0]}/{h[:2]}/{q}"); ext=n.rsplit(".",1)[-1].lower()
    if not d: return name,None,"FAILED "+title
    open(f"{name}.{ext}","wb").write(d)
    return name,{"title":title,"artist":art,"license":lic,"url":"https://commons.wikimedia.org/wiki/File:"+n},"ok %dKB"%(len(d)//1024)
lines=[l for l in open(sys.argv[1]) if l.strip()]
cred=json.load(open("credits.json")) if os.path.exists("credits.json") else {}
with ThreadPoolExecutor(4) as ex:
    for name,c,msg in ex.map(one,lines):
        print(name,msg,flush=True)
        if c: cred[name]=c
json.dump(cred,open("credits.json","w"),indent=1)
