# replaces ranges of probe.mp4 (cut on keyframes) by the patches: splice.py IN OUT  (ranges.json: [name, _, from, to], NAME.mp4 next to it)
import json,subprocess,sys,os
P=os.environ.get('FLICKEN','/tmp/w129/patch/');src,out=sys.argv[1:3];R=sorted(json.load(open(P+'ranges.json')),key=lambda r:r[2])
cuts=sorted({x for r in R for x in r[2:4]});cuts=[c for c in cuts if 0<c<1611]
os.makedirs(P+'s',exist_ok=True);[os.remove(P+'s/'+f) for f in os.listdir(P+'s')]
subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',src,'-map','0:v','-c','copy','-f','segment','-segment_times',','.join(f'{c-.01:.4f}' for c in cuts),'-reset_timestamps','1',P+'s/%03d.mp4'],check=True)
n=lambda f:int(subprocess.check_output(['ffprobe','-v','error','-select_streams','v','-show_entries','stream=nb_frames','-of','csv=p=0',f]))
edges=[0]+cuts+[48341/30];L=[]
for i,(a,b) in enumerate(zip(edges,edges[1:])):
    f=P+f's/{i:03d}.mp4';want=round(b*30)-round(a*30);assert n(f)==want,(f,n(f),want)
    for r in R:
        if abs(r[2]-a)<.01: f=P+r[0]+'.mp4';assert n(f)==want,(f,n(f),want)
    L.append(f"file '{f}'")
open(P+'l.txt','w').write('\n'.join(L))
subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-f','concat','-safe','0','-i',P+'l.txt','-c','copy','-movflags','+faststart',out],check=True);print(n(out),'frames')
