import json,csv,sys
sys.path.insert(0,'scripts')
from lists import lists,rows,fam_of
T={'ai future':"The Future of AI: 2027 to 2037, Year by Year",
'recursive self improvement':"Recursive Self-Improvement: When AI Builds Better AI",
'ai 2027':"AI 2027: A Realistic Scenario Where It Goes Well",
'ai and jobs':"Jobs AI Will Replace First, Year by Year (2027-2040)",
'jobs ai will replace':"Jobs AI Will Replace First, Year by Year (2027-2040)",
'ai singularity':"The AI Singularity Has Begun: What Happens to You Now",
'ai consciousness':"AI Consciousness: Is Anyone Home Inside the Machine?",
'ai 2030':"AI 2030: How Your Everyday Life Changes",
'ai takeover':"AI Takeover: A Realistic Scenario (And the Way Out)",
'ai takeover scenario':"AI Takeover: A Realistic Scenario (And the Way Out)",
'ai threat':"The Real AI Threat, and How We Keep Control",
'ai warning':"The AI Warning Nobody Can Ignore, and the Way Out",
'humanoid robot':"Humanoid Robots: The Year They Move Into Your Home",
'ai economy':"The AI Economy: Who Gets Rich, Who Gets Left Behind",
'ai in 2050':"The World in 2050 If We Get AI Right",
'world in 2050':"The World in 2050 If We Get AI Right",
'ai 2028':"AI 2028: What Happens If the Predictions Were Right",
'future of jobs':"The Future of Jobs: 10 Careers That Grow With AI",
'wealth inequality':"Wealth Inequality in the Age of AI: Who Owns the Future?",
'future economy':"The Future Economy: What Money Means After AI"}
def f(n): return f"{n/1e6:.1f} Mio" if n>=1e6 else f"{max(1,round(n/1000))}k"
def g(x): return 'stabil' if x is None else f"{'+' if x>0 else '−'}{abs(int(x))} %"
out=[]
for key,name in(('now','Liste 2: Jetzt am besten'),('s12','Liste 1: Meiste Suchanfragen über die nächsten 12 Monate (2027)')):
    out.append(f"\n## {name}\n\n| # | Suchbegriff | Suchen/Monat | Trend | Konk. | Haltbarkeit | Sicherheit | unser Platz | Titel (§8.15) | Film |\n|---|---|---|---|---|---|---|---|---|---|")
    for i,(r,fam) in enumerate(lists(key),1):
        out.append(f"| {i} | **{r['kw']}** ({fam}) | {f(r['vol'])} | {g(r['growth'])} | {r['comp']} | {r['halt']} | {r['conf']} | {' / '.join(map(str,r['ours'])) or '–'} | {T.get(r['kw'],'–')} | {r['film']} |")
out.append("\n## Personen-Begriffe (eigene Liste, Personen-Titel holen laut Tiefenanalyse 9.12. keine zweite Welle)\n\n| # | Begriff | Suchen/Monat | Trend | Konk. |\n|---|---|---|---|---|")
for i,(r,fam) in enumerate(lists('now',10,True),1): out.append(f"| {i} | {r['kw']} | {f(r['vol'])} | {g(r['growth'])} | {r['comp']} |")
out.append("\n## Aufsteiger (Trend ≥ +80 %, Absicht eindeutig)\n")
up=sorted([r for r in rows if (r['growth'] or 0)>=80 and r['I']>=0.8 and r['fit']>=2],key=lambda r:-r['growth'])
out.append(' · '.join(f"{r['kw']} ({f(r['vol'])}, {g(r['growth'])}, K {r['comp']})" for r in up))
out.append("\n## Wo wir schon in den Top 20 stehen\n")
out.append(' · '.join(f"{r['kw']} Platz {'/'.join(map(str,r['ours']))} ({f(r['vol'])})" for r in sorted([r for r in rows if r['ours']],key=lambda r:-r['vol'])))
open('ergebnis_tabellen.md','w').write('\n'.join(out))
with open('begriffe-bewertet.csv','w',newline='') as fh:
    w=csv.writer(fh); cols=['kw','cluster','fit','typ','halt','vol','comp','growth','markets','good_share','src','I','fresh','old','exact','news','medvpd','ours','TF','V12','W','W12','M','now','s12','conf','film','exp']
    w.writerow(['begriff','familie']+cols[1:])
    for r in sorted(rows,key=lambda r:-r['s12']): w.writerow([r['kw'],fam_of.get(r['kw'])]+[(' '.join(map(str,r[c])) if c=='ours' else r[c]) for c in cols[1:]])
V=json.load(open('raw/vidiq_all.json'))
with open('alle-vidiq-begriffe.csv','w',newline='') as fh:
    w=csv.writer(fh); w.writerow(['begriff','suchen_monat','konkurrenz','trend_pct','maerkte','saat','saat_zeile'])
    for x in sorted(V.values(),key=lambda x:-(x['vol'] or 0)): w.writerow([x['kw'],x['vol'],x['comp'],x['growth'],x['markets'],x['seed'],x['seedrow']])
print('\n'.join(out)[-3500:])
