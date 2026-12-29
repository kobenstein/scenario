import re,numpy as np,soundfile as sf
from concurrent.futures import ProcessPoolExecutor
SRC='/home/user/scenario/films/120-better-not-perfect/skript/vo-v16.txt'
CL={'C1':"Imagine if I had a magic wand, and I could make the world one percent better. You wouldn't be able to tell.",
'C2':"It's not to stop A.I. It's to make better A.I.",
'C4':"If we got unlimited free retries and fifty years to solve everything, it'd be okay.",
'C6':"The way you punish someone eternally is you put them in the world that doesn't ever change.",
'C7':"Protopia is a direction. It's not a destiny."}
AUSSPRACHE={'Yudkowsky':'Yoodkowsky','Saint Helena':'Saint Heleena'}
items=[]
for p in [x.strip() for x in open(SRC).read().split('\n\n') if x.strip()]:
    m=re.match(r'\[CLIP (C\d)\]',p)
    if m: items.append((CL[m[1]],'bm_george',0.9)); continue
    if p=='[pause]': items[-1]=(items[-1][0],items[-1][1],2.2)
    if p.startswith('['): continue
    for x,y in AUSSPRACHE.items(): p=p.replace(x,y)
    items.append((p,'am_michael',0.6))
k=None
def run(it):
    global k
    if k is None:
        from kokoro_onnx import Kokoro; k=Kokoro('m.onnx','v.bin')
    t,v,g=it; a,sr=k.create(t,voice=v,speed=1.0,lang='en-us'); return a,sr,g
if __name__=='__main__':
    with ProcessPoolExecutor(4) as ex: R=list(ex.map(run,items))
    sr=R[0][1]; out=[]; t=0
    for (txt,v,_),(a,_,g) in zip(items,R):
        if v!='am_michael': out.append(np.zeros(int(.4*sr),'float32')); t+=.4
        print(f'{int(t//60)}:{int(t%60):02d}',txt[:50]); out+=[a.astype('float32'),np.zeros(int(g*sr),'float32')]; t+=len(a)/sr+g
    sf.write('o.wav',np.concatenate(out),sr); print('Dauer',t/60)
