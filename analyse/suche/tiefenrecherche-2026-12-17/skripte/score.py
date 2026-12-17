# Bewertung v2 (nach Fable-Kritik 17.12.2026). Läuft in einem Arbeitsordner mit raw/ und curated.tsv.
import json,re,math,statistics
V=json.load(open('raw/vidiq_all.json'))
extra={'mo gawdat':(169000,54,72)}  # Runde 1, nur Zusammenfassung erhalten
S={}
for l in open('raw/serp.jsonl'):
    d=json.loads(l); S[d['q']]=d['res'] or []
IAUTO=json.load(open('raw/intent.json')) if False else {}

def days(a):
    a=a or ''
    m=re.match(r'(?:Streamed )?(\d+)\s*(\w+)',a)
    if not m: return None
    n=int(m.group(1)); u=m.group(2)
    if u.startswith('mo'): return n*30
    if u.startswith('min') or u.startswith('h') or u.startswith('s'): return 0.5
    return n*{'d':1,'w':7,'y':365}.get(u[0],30)
def views(s):
    m=re.match(r'([\d,]+)',s or ''); return int(m.group(1).replace(',','')) if m else 0
def lenmin(s):
    t=0
    for x in (s or '0').split(':'):
        if x.isdigit(): t=t*60+int(x)
    return t/60
NEWS=r'cnn|60 minutes|cbs|nbc|abc news|fox|bbc|dw |dw news|dw documentary|bloomberg|cnbc|sky news|guardian|wall street journal|wsj|new york times|al jazeera|pbs|reuters|associated press|euronews|times radio|piers morgan|vox|wion|ndtv|the economist|financial times|60 minutes australia|channel 4|itv|today show|good morning'
# Suchabsicht von Hand (Anteil Suchender, die unsere Art Film wollen), aus den Top-10 der Suche abgelesen
INTENT={'ai explained':0.3,'immortality':0.4,'future world':0.2,'neuralink':0.6,'optimus robot':0.7,'singularity':0.6,'ai jobs':0.5,'ai control':0.5,
 'ai god':0.6,'longevity':0.3,'sam altman':0.7,'ai documentary':0.7,'humanoid robot':0.8,'humanoid robots':0.8,'agi':0.8,'ai bubble':0.9,'ai war':0.6,
 'ai race':0.8,'future technology':0.8,'how ai works':0.5,'ai companion':0.4,'ai companions':0.4,'ai relationship':0.5,'simulation theory':0.5,'future jobs':0.6,
 'future of work':0.6,'one person company':0.5,'future economy':0.8,'future of money':0.6,'ai economy':0.9,'2050 future world':0.7,'earth 2100':0.8,
 'ai in education':0.5,'future of education':0.6,'tech billionaires':0.7,'ai drug discovery':0.6,'cancer cure':0.3,'transhumanism':0.9,'mind uploading':0.9,
 'ai warfare':0.7,'white collar jobs':0.6,'blue collar jobs':0.4,'entry level jobs':0.5,'gen z jobs':0.6,'predictions 2027':0.1,'dario amodei':0.9,
 'demis hassabis':0.9,'superintelligence':0.6,'super intelligence':0.5,'ai revolution':0.7,'ai winter':0.6,'future explained':0.7,'ai data centers':0.7,
 'utopia':0.15,'dystopia':0.2,'dystopian future':0.6,'2040':0.2,'future 2050':0.6,'world 2050':0.6,'future cities':0.6,'future city':0.5,'future home':0.4,
 'future living':0.5,'mars colony':0.5,'kardashev scale':0.9,'ubi':0.5,'retire early':0.3,'early retirement':0.3,'deflation':0.4,'cost of living crisis':0.4,
 'meaning of life':0.3,'purpose of life':0.3,'how to find purpose':0.3,"man's search for meaning":0.2,'free will':0.4,'anti aging':0.3,'healthy aging':0.3,
 'live forever':0.5,'reverse aging':0.5,'biological age':0.4,'longevity science':0.7,'crispr':0.5,'ai math':0.6,'ai mathematics':0.7,'ai physics':0.6,
 'protein folding':0.5,'alphafold':0.8,'drug discovery':0.4,'ai doctor':0.5,'tesla optimus':0.6,'china robots':0.7,'home robot':0.6,'figure robot':0.7,
 'future robots':0.8,'military robots':0.6,'robotaxi':0.4,'deepfake':0.3,'deepfakes':0.4,'birth rate':0.5,'population collapse':0.7,'population decline':0.7,
 'ai education':0.4,'ai in schools':0.6,'nuclear fusion':0.6,'fusion energy':0.6,'clean energy':0.3,'ai energy':0.6,'energy grid':0.3,'michio kaku':0.6,
 'brian cox':0.3,'andrej karpathy':0.4,'peter thiel':0.5,'marc andreessen':0.5,'jordan peterson ai':0.7,'america 2050':0.6,'japan 2050':0.6,
 'four day work week':0.5,'4 day work week':0.5,'ai 2041':0.6,'spiritual ai':0.6,'ai spirituality':0.7,'post human':0.5,'2028 election':0.4,'ai ban':0.7,
 'ai data centers':0.7,'abundance':0.2,'will ai replace':0.9,'ai doomsday':0.7,'the coming wave':0.6}
EVENT={'Z27':1.35,'Z28':2.5}
EV_KW={'humanoid robot':1.2,'humanoid robots':1.2,'optimus robot':1.25,'tesla optimus':1.25,'home robot':1.3,'figure robot':1.2,'ai 2030':1.1,'daniel kokotajlo':1.2,
 'ai regulation':1.1,'ai unemployment':1.15,'ai layoffs':1.1,'job displacement':1.1,'ai bubble':0.9,'recursive self improvement':1.15,'self improving ai':1.15,
 'intelligence explosion':1.15,'agi':1.1,'superintelligence':1.15,'ai protest':1.15,'ai ban':1.1,'data center protests':1.2}
GOOD=('US','GB','CA','AU','DE','NZ','IE','NL','SE','CH','AT','NO','DK')
def market(mk):
    if not mk or mk=='none': return 0.85,None
    sh=0.0
    for p in mk.split(','):
        p=p.strip().split()
        if len(p)==2 and p[0] in GOOD: sh+=float(p[1].rstrip('%'))
    return 0.55+min(sh,45)/100,sh   # 0 % → 0,55; ≥45 % → 1,0
rows=[]
for l in open('curated.tsv'):
    kw,fit,typ,cl,film=l.rstrip('\n').split('\t')
    if kw in V and V[kw]['vol']: x=V[kw]; vol,comp,g,mk,src=x['vol'],x['comp'],x['growth'],x['markets'],('Saat' if x['seedrow'] else 'verwandt')
    elif kw in extra: vol,comp,g=extra[kw]; mk='';src='Runde 1'
    else: continue
    allres=S.get(kw,[])
    res=[r for r in allres if lenmin(r['len'])>=3][:10]
    ages=[a for a in (days(r['age']) for r in res) if a is not None]
    n=max(len(ages),1)
    fresh=sum(1 for a in ages if a<=180)/n; old=sum(1 for a in ages if a>=365)/n
    vpd=[views(r['views'])/max(days(r['age']) or 1,1) for r in res if days(r['age']) is not None]
    medvpd=statistics.median(vpd) if vpd else 0
    exact=sum(1 for r in res if kw.replace("'",'') in r['title'].lower().replace("'",''))/max(len(res),1)
    news=sum(1 for r in res if re.search(NEWS,(r['ch']+' ').lower()))/max(len(res),1)
    ours=[i+1 for i,r in enumerate(allres[:20]) if 'good takeoff' in r['ch'].lower()]
    I=INTENT.get(kw,1.0); fit=int(fit)
    M,ushare=market(mk)
    gg=0 if g is None else max(-80,min(200,g))
    TF=max(0.4,min(2.0,1+0.5*gg/100))
    # Nachfrage: geometrisches Mittel aus vidIQ-Suchen×Absicht und tatsächlich gesehener Nachfrage (Median Aufrufe/Tag der Top 10 × 30)
    D=math.sqrt(max(vol*I,1)*max(medvpd*30,1))
    base=((100-comp)/50)**1.5*(1.1-0.2*exact)*(1-0.5*news)
    W=base*(0.7+0.3*fresh)
    W12=base*(0.6+0.6*old)
    persist={'E':1.0,'Z27':1.0,'Z28':1.0,'N':0.75}[typ]
    V12=vol*TF*EVENT.get(typ,1.0)*EV_KW.get(kw,1.0)*persist
    D12=math.sqrt(max(V12*I,1)*max(medvpd*30*TF,1))
    now=math.sqrt(D)*W*(fit/3)*M
    s12=math.sqrt(D12)*W12*(fit/3)*M
    halt={'Z27':'bis Anfang 2028','Z28':'bis Anfang 2029','N':'Nachrichtenlage'}.get(typ,'zeitlos')
    # Sicherheit: Messung direkt + Suchseite bestätigt Nachfrage + Absicht eindeutig
    pts=(1 if src=='Saat' else 0)+(1 if medvpd>=500 else 0)+(1 if I>=0.8 else 0)+(1 if len(res)>=8 else 0)-(1 if typ in('Z28',) or kw in EV_KW else 0)
    conf='hoch' if pts>=3 else 'mittel' if pts==2 else 'niedrig'
    rows.append(dict(kw=kw,cluster=cl,fit=fit,typ=typ,halt=halt,vol=vol,comp=comp,growth=g,markets=mk,good_share=ushare,src=src,I=I,fresh=round(fresh,2),old=round(old,2),
        exact=round(exact,2),news=round(news,2),medvpd=int(medvpd),ours=ours,TF=round(TF,2),V12=int(V12),W=round(W,2),W12=round(W12,2),M=round(M,2),
        now=round(now,1),s12=round(s12,1),conf=conf,film=film,exp=int(vol*I*0.01)))
json.dump(rows,open('scored.json','w'),indent=0)
if __name__=='__main__':
    for key in('now','s12'):
        print('==',key)
        for r in sorted(rows,key=lambda r:-r[key])[:45]:
            print(f"{r[key]:6} {r['kw']:30} v={r['vol']:>8} c={r['comp']} g={r['growth']} I={r['I']} vpd={r['medvpd']} fr={r['fresh']} old={r['old']} nw={r['news']} M={r['M']} {r['conf']} ours={r['ours']}")
