import json,datetime as dt
D=json.load(open('data.json'));m=D['meta'];dl=D['daily'];tr=D['tr']
rows=[]
for v in dl:
    p=dt.date.fromisoformat(m[v]['pub'][:10])
    days=sorted(dl[v])
    def s(n): return sum(dl[v].get((p+dt.timedelta(i)).isoformat(),0) for i in range(n))
    st=tr[v]['stats'][0] if tr[v]['stats'] else [0,0,0,0]
    src=tr[v]['src'];tot=sum(src.values()) or 1
    rows.append((p,v,m[v]['title'][:48],s(2),s(7),m[v]['views'],st[1],st[2],round(100*src.get('SUBSCRIBER',0)/tot),round(100*src.get('RELATED_VIDEO',0)/tot),round(100*src.get('YT_SEARCH',0)/tot), st[3]))
for r in sorted(rows): print(r[0], r[1], f"{r[2]:48}", "d2",r[3],"d7",r[4],"tot",r[5],"avp",round(r[6],1),"avd",r[7],"browse%",r[8],"sugg%",r[9],"subs",r[11])
mx=max(max(x) for x in dl.values() if x); print(mx)
