import json, urllib.parse, urllib.request, re, sys, time
CH="UCozIWUuVxpyDVkNUXaOqPFg"; UP="UU"+CH[2:]
def get(path, **p):
    url="https://www.googleapis.com/youtube/v3/"+path+"?"+urllib.parse.urlencode(p)
    for i in range(4):
        try: return json.load(urllib.request.urlopen(url, timeout=60))
        except urllib.error.HTTPError as e:
            if e.code in (403,404): return {"error":e.code,"body":e.read().decode()[:300]}
            time.sleep(2*(i+1))
        except Exception: time.sleep(2*(i+1))
def secs(iso):
    m=re.match(r"P(?:\d+D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?",iso); return sum(int(x or 0)*k for x,k in zip(m.groups(),(3600,60,1)))
ids=[];pt=None
while True:
    p=dict(part="contentDetails",playlistId=UP,maxResults=50)
    if pt:p["pageToken"]=pt
    d=get("playlistItems",**p); ids+=[i["contentDetails"]["videoId"] for i in d["items"]]; pt=d.get("nextPageToken")
    if not pt:break
vids=[]
for k in range(0,len(ids),50):
    d=get("videos",part="snippet,statistics,contentDetails,status",id=",".join(ids[k:k+50]))
    for v in d.get("items",[]):
        vids.append(dict(id=v["id"],title=v["snippet"]["title"],published=v["snippet"]["publishedAt"],secs=secs(v["contentDetails"]["duration"]),views=int(v["statistics"].get("viewCount",0)),likes=int(v["statistics"].get("likeCount",0)),comments=int(v["statistics"].get("commentCount",0)),privacy=v.get("status",{}).get("privacyStatus")))
print(len(ids),"uploads",len(vids),"visible",sum(v["comments"] for v in vids),"commentCount sum",file=sys.stderr)
out=[]
for v in vids:
    if v["comments"]==0: continue
    pt=None
    while True:
        p=dict(part="snippet,replies",videoId=v["id"],maxResults=100,textFormat="plainText",order="time")
        if pt:p["pageToken"]=pt
        d=get("commentThreads",**p)
        if not d or "error" in d: print("err",v["id"],d,file=sys.stderr);break
        for t in d["items"]:
            s=t["snippet"]["topLevelComment"]["snippet"]
            out.append(dict(video=v["id"],id=t["id"],parent=None,author=s.get("authorDisplayName"),author_ch=s.get("authorChannelId",{}).get("value"),text=s["textDisplay"],likes=s.get("likeCount",0),published=s["publishedAt"],replies=t["snippet"].get("totalReplyCount",0)))
            n=t["snippet"].get("totalReplyCount",0); reps=t.get("replies",{}).get("comments",[])
            if n>len(reps):
                reps=[];rp=None
                while True:
                    q=dict(part="snippet",parentId=t["id"],maxResults=100,textFormat="plainText")
                    if rp:q["pageToken"]=rp
                    r=get("comments",**q)
                    if not r or "error" in r:break
                    reps+=r["items"];rp=r.get("nextPageToken")
                    if not rp:break
            for c in reps:
                s=c["snippet"]; out.append(dict(video=v["id"],id=c["id"],parent=t["id"],author=s.get("authorDisplayName"),author_ch=s.get("authorChannelId",{}).get("value"),text=s["textDisplay"],likes=s.get("likeCount",0),published=s["publishedAt"],replies=0))
        pt=d.get("nextPageToken")
        if not pt:break
json.dump(vids,open(sys.argv[1]+"/videos.json","w"),ensure_ascii=False)
json.dump(out,open(sys.argv[1]+"/comments.json","w"),ensure_ascii=False)
print(len(out),"comments fetched",file=sys.stderr)
