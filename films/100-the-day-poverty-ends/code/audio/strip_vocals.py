#!/usr/bin/env python3
"""Film 100 (from Film 95 / 81 / 90) · strip the vocals stem (fal-ai/demucs htdemucs, stems=[vocals], wav) from each Lyria track: <M>.raw.mp3 - <M>.vocals.wav -> <M>.mp3 (lag checked, 0).
A track without <M>.vocals.wav (demucs declined it: Film 100 M0, content filter on an instrumental) is used as is.
Prints how loud the vocals stem is against the track. usage (in the music dir): strip_vocals.py M0 M1 ..."""
import os, subprocess, numpy as np, sys
SR=44100
def load(f): return np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',f,'-f','f32le','-ac','2','-ar',str(SR),'-']),np.float32).reshape(-1,2).copy()
for m in sys.argv[1:]:
    if not os.path.exists(f'{m}.vocals.wav'):
        subprocess.run(['ffmpeg','-v','error','-y','-i',f'{m}.raw.mp3','-b:a','192k',f'{m}.mp3'],check=True); print(m,'no vocals stem: raw track used'); continue
    x=load(f'{m}.raw.mp3'); v=load(f'{m}.vocals.wav')
    n=min(len(x),len(v)); 
    # alignment check: best lag of vocals against mix within +-2000 samples
    a=x[:n,0][:SR*30]; b=v[:n,0][:SR*30]
    lags=range(-1500,1501,25); c=[np.dot(a[max(0,l):len(a)+min(0,l)], b[max(0,-l):len(b)-max(0,l)]) for l in lags]; L=list(lags)[int(np.argmax(c))]
    L=0
    if L>0: v=np.vstack([np.zeros((L,2),np.float32),v])
    elif L<0: v=v[-L:]
    n=min(len(x),len(v)); x=x[:n]; v=v[:n]
    rv=np.sqrt(np.mean(v**2)); rx=np.sqrt(np.mean(x**2))
    # frame-level: how many 1-s frames have vocals within 20 dB of mix
    fr=[(np.sqrt(np.mean(v[i:i+SR]**2))+1e-9)/(np.sqrt(np.mean(x[i:i+SR]**2))+1e-9) for i in range(0,n-SR,SR)]
    loud=sum(1 for r in fr if r>0.1)
    y=x-v; ry=np.sqrt(np.mean(y**2))
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-b:a','192k',f'{m}.mp3'],input=y.astype(np.float32).tobytes(),check=True)
    print(m,'lag',L,'vocals vs mix dB',round(20*np.log10(rv/rx),1),'frames with vocals > -20 dB:',loud,'/',len(fr),'stripped rms change dB',round(20*np.log10(ry/rx),2))
