"""subcheck.py PICTURE MASTER ASS OUTDIR : are the subtitles burned in? (REGELN §14.4, hard check before every upload)
Three moments with speech (0:10, the middle, the last line): the band below y = 860 of the master must differ from the picture without subtitles.
Saves the three stills and ends with an error if one moment has no subtitle."""
import re, subprocess, sys
import numpy as np

picture, master, ass, out = sys.argv[1:5]
seconds = lambda s: sum(float(x) * f for x, f in zip(s.split(':'), (3600, 60, 1)))
lines = [(seconds(a), seconds(b)) for a, b in re.findall(r'^Dialogue: [^,]*,([^,]+),([^,]+),', open(ass, encoding='utf-8').read(), re.M)]
near = lambda t: min(lines, key=lambda c: max(c[0] - t, t - c[1], 0))


def grey(film, t):
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-ss', f'{t:.3f}', '-i', film, '-frames:v', '1', '-vf', 'format=gray', '-f', 'rawvideo', '-'])
    return np.frombuffer(raw, np.uint8).reshape(1080, 1920).astype(int)


missing = 0
for n, (a, b) in enumerate([near(10), near((lines[0][0] + lines[-1][1]) / 2), lines[-1]], 1):
    t = (a + b) / 2
    changed = np.abs(grey(master, t) - grey(picture, t)) > 60
    band, above = int(changed[860:].sum()), int(changed[:860].sum())
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{t:.3f}', '-i', master, '-frames:v', '1', '-q:v', '2', f'{out}/subcheck_{n}_{t:.1f}s.jpg'], check=True)
    missing += band <= 800
    print(f'{t:.1f} s: {band} pixels changed below y = 860, {above} above ·', 'burned in' if band > 800 else 'MISSING')
print('subtitles missing' if missing else 'subtitles ok, 3 of 3')
sys.exit(1 if missing else 0)
