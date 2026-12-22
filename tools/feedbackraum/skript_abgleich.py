import sys,json,re,difflib
skript,wfile,out=sys.argv[1:4]
t=open(skript).read()
t=re.sub(r'<!--.*?-->','',t,flags=re.S)
lines=[]
for l in t.splitlines():
  s=l.strip()
  if not s or s.startswith('#') or s.startswith('[') or s.startswith('>') or s.startswith('---') or s.startswith('|'): continue
  s=re.sub(r'\[[^\]]*\]','',s); s=re.sub(r'[*_`]','',s).strip()
  if s: lines.append(s)
toks=' '.join(lines).split()
W=json.load(open(wfile))['words']
n=lambda x:re.sub(r'[^a-z0-9]','',x.lower())
a=[n(x) for x in toks]; b=[n(x[0]) for x in W]
sm=difflib.SequenceMatcher(None,a,b,autojunk=False)
tm=[None]*len(toks)
for i,j,k in sm.get_matching_blocks():
  for d in range(k): tm[i+d]=(W[j+d][1],W[j+d][2])
# interpolate gaps
known=[i for i,x in enumerate(tm) if x]
for i in range(len(tm)):
  if tm[i] is None:
    p=max([k for k in known if k<i],default=None); q=min([k for k in known if k>i],default=None)
    s=tm[p][1] if p is not None else 0.0; e=tm[q][0] if q is not None else W[-1][2]
    tm[i]=(s,max(s,e))
json.dump({"words":[[w,s,e] for w,(s,e) in zip(toks,tm)]},open(out,'w'))
print(len(toks),len(W),round(sum(k for *_,k in sm.get_matching_blocks())/len(toks),3))
