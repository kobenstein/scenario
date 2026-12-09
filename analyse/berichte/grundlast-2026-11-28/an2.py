import json,datetime as dt,collections
d=json.load(open('data.json'));m=d['meta'];dl=d['daily'];X=json.load(open('deep.json'))
D=dt.date.fromisoformat
end=D('2026-11-26')
rows=[]
for v,o in X.items():
    p=D(m[v]['published'][:10]); age=(end-p).days
    if age<7: continue
    days=[p+dt.timedelta(i) for i in range(age+1)]
    s=[dl[v].get(x.isoformat(),0) for x in days]
    w1=sum(s[:7]); last7=sum(s[-7:])/7
    hold=last7/(w1/7) if w1 else 0
    b=dict(zip([h['name'] for h in o['basic']['columnHeaders']],o['basic']['rows'][0]))
    # traffic in last 7 days
    tr=collections.Counter(); tr1=collections.Counter()
    for day,src,vw in o['traffic_day'].get('rows',[]):
        if D(day)>end-dt.timedelta(7): tr[src]+=vw
        if D(day)<p+dt.timedelta(7): tr1[src]+=vw
    tt=sum(tr.values()) or 1; t1=sum(tr1.values()) or 1
    dev={r[0]:r[1] for r in o['device'].get('rows',[])}; dv=sum(dev.values()) or 1
    age_={r[0]:r[1] for r in o['age'].get('rows',[])}
    sub={r[0]:r[1] for r in o['subs'].get('rows',[])}; sv=sum(sub.values()) or 1
    rows.append(dict(v=v,t=m[v]['title'][:42],pub=p.strftime('%d.%m'),age=age,total=int(b['views']),w1d=round(w1/7),last=round(last7),hold=hold,
      avp=b['averageViewPercentage'],avd=b['averageViewDuration'],subk=1000*b['subscribersGained']/b['views'],likek=1000*b['likes']/b['views'],comk=1000*b['comments']/b['views'],
      browse=tr['SUBSCRIBER']*0+tr['BROWSE']/tt,sugg=tr['RELATED_VIDEO']/tt,search=tr['YT_SEARCH']/tt,ext=tr['EXT_URL']/tt,other={k:round(100*c/tt) for k,c in tr.most_common(6)},
      browse1=tr1['BROWSE']/t1,tv=dev.get('TV',0)/dv,a55=age_.get('age55-64',0)+age_.get('age65-',0),subshare=sub.get('SUBSCRIBED',0)/sv))
rows.sort(key=lambda r:-r['hold'])
print(f"{'Titel':42} pub age total w1/d last/d hold avp% sub/k like/k com/k BR% SUG% SRCH% TV% 55+% abo% ")
for r in rows:
    print(f"{r['t']:42} {r['pub']} {r['age']:3} {r['total']:6} {r['w1d']:5} {r['last']:5} {r['hold']:.3f} {r['avp']:4.1f} {r['subk']:4.1f} {r['likek']:5.1f} {r['comk']:4.1f} {100*r['browse']:3.0f} {100*r['sugg']:3.0f} {100*r['search']:3.0f} {100*r['tv']:3.0f} {r['a55']:4.1f} {100*r['subshare']:3.0f} {r['other']}")
json.dump(rows,open('rows.json','w'))
