import json,re,sys,time,urllib.request,urllib.parse
from concurrent.futures import ThreadPoolExecutor
def fetch(q):
    u="https://www.youtube.com/results?search_query="+urllib.parse.quote(q)+"&hl=en&gl=US"
    req=urllib.request.Request(u,headers={"Accept-Language":"en-US,en;q=0.9","User-Agent":"Mozilla/5.0"})
    for a in range(3):
        try:
            h=urllib.request.urlopen(req,timeout=25).read().decode('utf-8','ignore')
            m=re.search(r'var ytInitialData = (\{.*?\});</script>',h)
            d=json.loads(m.group(1)); out=[]
            def walk(o):
                if isinstance(o,dict):
                    if 'videoRenderer' in o:
                        v=o['videoRenderer']
                        g=lambda k:(v.get(k) or {}).get('simpleText') or ''.join(x.get('text','') for x in (v.get(k) or {}).get('runs',[]))
                        out.append({'id':v.get('videoId'),'title':g('title'),'views':g('viewCountText'),'age':g('publishedTimeText'),'len':g('lengthText'),'ch':''.join(x.get('text','') for x in v.get('ownerText',{}).get('runs',[]))})
                        return
                    for x in o.values(): walk(x)
                elif isinstance(o,list):
                    for x in o: walk(x)
            walk(d); return {'q':q,'res':out[:20]}
        except Exception as e: time.sleep(3+a*4)
    return {'q':q,'res':None}
qs=[l.split('\t')[0] for l in open(sys.argv[1]) if l.strip()]
with ThreadPoolExecutor(4) as ex, open(sys.argv[2],'w') as f:
    for r in ex.map(fetch,qs): f.write(json.dumps(r)+"\n")
