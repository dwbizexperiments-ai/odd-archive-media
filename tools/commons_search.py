import sys,json,urllib.request,urllib.parse,urllib.error
q=sys.argv[1]
u="https://commons.wikimedia.org/w/api.php?"+urllib.parse.urlencode({"action":"query","format":"json","generator":"search","gsrsearch":q+" filetype:"+(sys.argv[3] if len(sys.argv)>3 else "bitmap"),"gsrnamespace":6,"gsrlimit":int(sys.argv[2]) if len(sys.argv)>2 else 12,"prop":"imageinfo","iiprop":"url|size|extmetadata|mediatype","iiurlwidth":1600})
import time
for a in range(6):
    try:
        r=json.load(urllib.request.urlopen(urllib.request.Request(u,headers={"User-Agent":"OddArchiveBot/1.0 (dwbizexperiments@gmail.com)"})));break
    except urllib.error.HTTPError as e:
        if e.code!=429: raise
        time.sleep(5*(a+1))
for p in sorted(r.get("query",{}).get("pages",{}).values(),key=lambda p:p.get("index",0)):
    ii=p["imageinfo"][0];m=ii.get("extmetadata",{})
    lic=m.get("LicenseShortName",{}).get("value","?");art=m.get("Artist",{}).get("value","")
    import re;art=re.sub("<[^>]+>","",art)[:40]
    dur=ii.get('duration');print(f'{ii["width"]}x{ii["height"]}'+(f' {dur:.0f}s' if dur else '')+f' | {lic} | {art} | {p["title"][5:]}')
