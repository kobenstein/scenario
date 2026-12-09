import json,re,datetime as dt
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt, matplotlib.dates as md
d=json.load(open('data.json'));m=d['meta'];dl=d['daily']
def secs(s):
    g=lambda p:int(re.search(p,s).group(1)) if re.search(p,s) else 0
    return g(r'(\d+)H')*3600+g(r'(\d+)M')*60+g(r'(\d+)S')
D=dt.date.fromisoformat
longs=[v for v in m if secs(m[v]['dur'])>180 and m[v]['privacy']=='public']
pub={v:D(m[v]['published'][:10]) for v in longs}
start=D('2026-10-25');end=D('2026-11-26')
days=[start+dt.timedelta(i) for i in range((end-start).days+1)]
val=lambda v,x:dl[v].get(x.isoformat(),0)
def r7(v,x):return sum(val(v,x-dt.timedelta(i)) for i in range(7))/7
TH=[20,50,100]
res={X:([],[]) for X in TH}; total=[];catal=[]
for x in days:
    cat=[v for v in longs if (x-pub[v]).days>=7]
    for X in TH:
        s=[v for v in cat if r7(v,x)>=X]
        res[X][0].append(len(s)); res[X][1].append(sum(r7(v,x) for v in s))
    total.append(sum(r7(v,x) for v in m)); catal.append(sum(r7(v,x) for v in cat))
for i,x in enumerate(days):
    if x.weekday()==3 or x==end: print(x, [res[X][0][i] for X in TH], [round(res[X][1][i]) for X in TH], round(catal[i]), round(total[i]))
cols={20:'#9dc8f7',50:'#338ced',100:'#0f4a96'}
fig,ax=plt.subplots(1,2,figsize=(12,4.6))
for X in TH:
    ax[0].plot(days,res[X][0],lw=2,color=cols[X],label=f'≥{X}/Tag')
ax[0].set_title('Katalog-Videos über der Schwelle\n(Film älter als 7 Tage, 7-Tage-Schnitt)',fontsize=11,loc='left',color='#191919')
ax[1].plot(days,catal,lw=2,color='#0f4a96',label='alle Katalog-Videos')
ax[1].plot(days,total,lw=2,color='#f47230',label='ganzer Kanal')
ax[1].set_title('Aufrufe pro Tag (7-Tage-Schnitt)\nKatalog (älter als 7 Tage) vs. ganzer Kanal',fontsize=11,loc='left',color='#191919')
for a in ax:
    a.xaxis.set_major_formatter(md.DateFormatter('%d.%m.')); a.grid(axis='y',color='#e6e6e6')
    for s in ('top','right'): a.spines[s].set_visible(False)
    a.tick_params(colors='#666666'); a.legend(frameon=False,fontsize=9,loc='upper left')
ax[0].annotate(f'≥20: {res[20][0][-1]}',(days[-1],res[20][0][-1]),xytext=(6,0),textcoords='offset points',va='center',fontsize=9)
ax[0].annotate(f'≥50 und ≥100: {res[100][0][-1]}',(days[-1],res[100][0][-1]),xytext=(6,0),textcoords='offset points',va='center',fontsize=9)
ax[0].set_xlim(days[0],days[-1]+dt.timedelta(8))
for a in ax: a.xaxis.set_major_locator(md.DayLocator(bymonthday=[1,8,15,22]))
ax[1].yaxis.set_major_formatter(matplotlib.ticker.FuncFormatter(lambda v,p:f'{v/1000:.0f}k'))
fig.text(0.01,0.01,'Quelle: YouTube Analytics API, nur lange Filme, Stand 26.11.2026 (API hinkt ~2 Tage nach)',fontsize=8,color='#666666')
plt.tight_layout(rect=(0,0.04,1,1)); plt.savefig('grundlast.png',dpi=150)
x=end
top=sorted([v for v in longs if (x-pub[v]).days>=7],key=lambda v:-r7(v,x))[:12]
for v in top: print(pub[v], round(r7(v,x)), round(r7(v,x-dt.timedelta(7))), m[v]['title'][:60])
