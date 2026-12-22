import json
rows=json.load(open('scored.json')); fams=json.load(open('families.json'))
fam_of={t:f['fam'] for f in fams for t in f['terms']}
famsize={f['fam']:f for f in fams}
def lists(key,n=15,persons=False):
    seen=set(); out=[]
    for r in sorted(rows,key=lambda r:-r[key]):
        f=fam_of.get(r['kw'],r['kw'])
        isp=f.startswith('Person')
        if isp!=persons or f in seen or r['I']<0.8 or f.startswith('Format') or r['fit']<2: continue
        seen.add(f); out.append((r,f))
        if len(out)>=n: break
    return out
if __name__=='__main__':
    for key in('now','s12'):
        print('==',key)
        for i,(r,f) in enumerate(lists(key),1): print(i,r[key],r['kw'],'|',f,'|',r['vol'],r['comp'],r['growth'],r['conf'],r['halt'],r['ours'],r['film'],'|fam n',famsize[f]['n'] if f in famsize else 1)
    print('== Personen')
    for i,(r,f) in enumerate(lists('now',10,True),1): print(i,r['now'],r['s12'],r['kw'],r['vol'],r['comp'],r['growth'])
