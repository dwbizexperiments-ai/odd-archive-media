import sys,json,urllib.request,urllib.parse,urllib.error,time,re,os,glob
H={"User-Agent":"OddArchiveBot/1.0 (dwbizexperiments@gmail.com)"}
def get(u):
    for a in range(8):
        try: return urllib.request.urlopen(urllib.request.Request(u,headers=H),timeout=60).read()
        except urllib.error.HTTPError as e:
            if e.code!=429: raise
            time.sleep(6*(a+1))
    raise SystemExit("rate limited: "+u)
cred={}
if os.path.exists("credits.json"): cred=json.load(open("credits.json"))
for line in open(sys.argv[1]):
    if not line.strip(): continue
    name,title=line.strip().split("|",1)
    have=glob.glob(name+".*")
    if have and name in cred: continue
    u="https://commons.wikimedia.org/w/api.php?"+urllib.parse.urlencode({"action":"query","format":"json","titles":"File:"+title,"prop":"imageinfo","iiprop":"url|size|extmetadata","iiurlwidth":1600})
    p=list(json.loads(get(u))["query"]["pages"].values())[0]; ii=p["imageinfo"][0]; m=ii["extmetadata"]
    if ii.get("width",2000)<=1600:  # originals are throttled hard; ask for a real (slightly smaller) thumbnail
        u2=u.replace("iiurlwidth=1600","iiurlwidth=%d"%max(200,int(ii["width"]*0.8)))
        ii=list(json.loads(get(u2))["query"]["pages"].values())[0]["imageinfo"][0]
    if not have:
        url=ii.get("thumburl") or ii["url"]; ext=url.split("?")[0].rsplit(".",1)[-1].lower()
        data=get(url); open(f"{name}.{ext}","wb").write(data); time.sleep(2)
    art=re.sub("<[^>]+>","",m.get("Artist",{}).get("value","")).strip()
    cred[name]={"title":title,"artist":art,"license":m.get("LicenseShortName",{}).get("value"),"url":ii["descriptionurl"]}
    json.dump(cred,open("credits.json","w"),indent=1); print(name,"ok",flush=True); time.sleep(2)
