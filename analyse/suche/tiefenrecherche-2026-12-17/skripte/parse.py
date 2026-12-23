import re,glob,json,os
rows={}
def num(s):
    s=s.strip().replace(',','')
    if s.startswith('<'): return 375
    try: return int(float(s))
    except: return None
def pct(s):
    s=s.strip()
    if s in('null',''): return None
    try: return float(s.replace('%','').replace('+',''))
    except: return None
for f in sorted(glob.glob('raw/vidiq/*.md')):
    if os.path.basename(f).startswith('_'): continue
    seed=open(f).readline().split(':',1)[1].strip()
    hdr=None;sect=None
    for l in open(f):
        if l.startswith('###'): sect=l.split()[1]; hdr=None; continue
        if not l.startswith('|'): continue
        cells=[c.strip() for c in re.split(r'(?<!\\)\|',l.strip())[1:-1]]
        if cells[0] in ('keyword','question'): hdr=['keyword']+cells[1:]; continue
        if set(cells[0])<=set('-'): continue
        d=dict(zip(hdr,cells))
        k=d['keyword'].lower().replace('\\|','|')
        r={'kw':k,'vol':num(d['estimatedMonthlySearch']),'comp':num(d['competition']),'score':num(d['volume']),
           'growth':pct(d.get('searchDemandGrowthPct','null')),'markets':d.get('topMarkets (top 3)',''),'seed':seed,'seedrow':sect=='seedKeyword'}
        if k not in rows or r['seedrow']: rows[k]=r
json.dump(rows,open('raw/vidiq_all.json','w'),indent=0)
print(len(rows))
