# subcheck.py RAW MASTER OUTDIR t1 t2 t3 [t4 …] : burned subtitles must change the band y > 860 (vs the raw picture) at each time; saves stills (tools/final.sh)
import subprocess, sys
import numpy as np
raw, mst, od = sys.argv[1:4]; ts = [float(x) for x in sys.argv[4:]]
def frame(f, t, gray=True):
    vf = 'scale=1920:1080' + (',format=gray' if gray else '')
    b = subprocess.check_output(['ffmpeg', '-v', 'error', '-ss', f'{t:.3f}', '-i', f, '-frames:v', '1', '-vf', vf, '-f', 'rawvideo', '-'])
    return np.frombuffer(b, np.uint8).reshape(1080, 1920)
ok = True
for i, t in enumerate(ts):
    d = np.abs(frame(mst, t).astype(float) - frame(raw, t).astype(float))
    n_band = int((d[860:] > 60).sum()); n_above = int((d[:860] > 60).sum())
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{t:.3f}', '-i', mst, '-frames:v', '1', '-q:v', '2', f'{od}/subcheck_{i + 1}_{t:.1f}s.jpg'])
    good = n_band > 800
    print(f'subtitle check t={t:.1f}s: {n_band} px changed in the band y>860 ({n_above} above) -> {"BURNED IN" if good else "MISSING"}'); ok &= good
print(f'SUBTITLES OK ({len(ts)}/{len(ts)})' if ok else 'SUBTITLES MISSING'); sys.exit(0 if ok else 1)
