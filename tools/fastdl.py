# usage (inside videos/<name>/img): python3 ~/channel/fastdl.py ../list.txt [width]
# list lines: name|File title|license|author  -- parallel fetch of thumbs straight from upload.wikimedia.org
import sys,hashlib,urllib.parse,urllib.request,json,os,time
from concurrent.futures import ThreadPoolExecutor
H={"User-Agent":"OddArchiveBot/1.0 (https://github.com/dwbizexperiments-ai/odd-archive-media; dwbizexperiments@gmail.com)"}
W=int(sys.argv[2]) if len(sys.argv)>2 else 1280
def get(u):
    for a in range(3):
        try: return urllib.request.urlopen(urllib.request.Request(u,headers=H),timeout=150).read()
        except urllib.error.HTTPError as e:
            if e.code==429: time.sleep(8*(a+1)); continue
            return None
        except Exception: time.sleep(3)
    return None
def one(line):
    p=line.strip().split("|"); name,title=p[0],p[1]; lic=p[2] if len(p)>2 else "?"; art=p[3] if len(p)>3 else ""
    if any(f.startswith(name+".") for f in os.listdir(".")): return name,None,"have"
    n=title.replace(" ","_"); h=hashlib.md5(n.encode()).hexdigest(); q=urllib.parse.quote(n)
    ext=n.rsplit(".",1)[-1].lower(); suf=".jpg" if ext in("tif","tiff","pdf","djvu") else ""
    base="https://upload.wikimedia.org/wikipedia/commons"
    data=get(f"{base}/thumb/{h[0]}/{h[:2]}/{q}/{W}px-{q}{suf}")
    if not data and not suf: data=get(f"{base}/{h[0]}/{h[:2]}/{q}")
    if not data: return name,None,"FAILED "+title
    oext="jpg" if suf or ext=="jpeg" else ext
    open(f"{name}.{oext}","wb").write(data)
    return name,{"title":title,"artist":art,"license":lic,"url":"https://commons.wikimedia.org/wiki/File:"+n},"ok %dKB"%(len(data)//1024)
lines=[l for l in open(sys.argv[1]) if l.strip()]
cred=json.load(open("credits.json")) if os.path.exists("credits.json") else {}
with ThreadPoolExecutor(6) as ex:
    for name,c,msg in ex.map(one,lines):
        print(name,msg,flush=True)
        if c: cred[name]=c
json.dump(cred,open("credits.json","w"),indent=1)
