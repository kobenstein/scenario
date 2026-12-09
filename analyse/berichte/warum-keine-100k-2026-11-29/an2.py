import json,datetime as dt
D=json.load(open('data.json'));m=D['meta'];dl=D['daily']
for v in ["V_AtD5Z8vCc","05AvM4DjAlg","jkDBk8QFcyY","zbcbdu2TGjo","i9rTcXGJkpc","KTnlD992PaA","IO6-9l56jSg","-VWTQPoo8Y8","FgI_80-ny8k","_OUo4xvQyMQ","C331gMzZwrw"]:
    p=dt.date.fromisoformat(m[v]['pub'][:10])
    print(m[v]['title'][:34].ljust(34),[dl[v].get((p+dt.timedelta(i)).isoformat(),'-') for i in range(10)])
# channel per day: total, share from videos age<=1
days=sorted({d for x in dl.values() for d in x})
for d in days[-25:]:
    x=dt.date.fromisoformat(d);tot=0;new=0;cat=0
    for v in dl:
        a=(x-dt.date.fromisoformat(m[v]['pub'][:10])).days; n=dl[v].get(d,0); tot+=n
        if a<=1:new+=n
        elif a>=7:cat+=n
    print(d,tot,"neu(0-1T)",new,"katalog(>=7T)",cat)
