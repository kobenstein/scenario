import json,sys,time,urllib.request,urllib.parse,string
from concurrent.futures import ThreadPoolExecutor
heads=[l.strip() for l in open(sys.argv[1]) if l.strip()]
done=set()
try:
    for l in open(sys.argv[2]):
        d=json.loads(l)
        if d['s'] is not None: done.add(d['q'])
except FileNotFoundError: pass
jobs=[(h,q) for h in heads for q in [h]+[h+" "+c for c in string.ascii_lowercase] if q not in done]
out=open(sys.argv[2],'a')
def sug(hq):
    h,q=hq
    u="https://suggestqueries-clients6.youtube.com/complete/search?client=youtube&ds=yt&hl=en&gl=us&q="+urllib.parse.quote(q)
    for a in range(3):
        try:
            t=urllib.request.urlopen(u,timeout=15).read().decode('utf-8','ignore')
            j=json.loads(t[t.index('(')+1:t.rindex(')')])
            return {"q":q,"head":h,"s":[s[0] for s in j[1]]}
        except Exception: time.sleep(2+a*3)
    return {"q":q,"head":h,"s":None}
with ThreadPoolExecutor(6) as ex:
    for r in ex.map(sug,jobs):
        out.write(json.dumps(r)+"\n"); out.flush()
