#!/usr/bin/env python3
"""Motion blur table of a section. Measures a half-size preview that was rendered WITHOUT blur (env BLUR=0) and writes how many exposures each
fast frame gets (180 degree shutter, engine.mjs Film.frame). Calm frames get none, so they stay crisp and cheap. Run it again after every change of a camera move.
usage: tools/blur.py PREVIEW.mp4 SECTION [FROM_SECONDS=0]      -> data/blur/SECTION.json { "frame": exposures }"""
import json, os, subprocess, sys
import numpy as np
v, sec, off = sys.argv[1], sys.argv[2], float(sys.argv[3]) if len(sys.argv) > 3 else 0.0
raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', v, '-vf', 'scale=320:180,format=gray', '-f', 'rawvideo', '-'])
f = np.frombuffer(raw, np.uint8).reshape(-1, 180, 320).astype(np.float32); d = np.abs(np.diff(f, axis=0)).mean((1, 2)); d = np.r_[d[:1], d, d[-1:]]
m = np.maximum(d[:-1], d[1:]); m = np.array([m[max(0, i - 1):i + 2].max() for i in range(len(m))]); f0 = round(off * 30)
n = {str(f0 + i): 4 if x < 11 else 6 if x < 17 else 8 if x < 26 else 11 for i, x in enumerate(m) if x > 7}
q = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'blur', sec + '.min.json')   # hand-set minimum for thin bright lines that swing fast: [[from_s, to_s, exposures], ...]
for a, b, k in (json.load(open(q)) if os.path.exists(q) else []):
    for i in range(round(a * 30), round(b * 30) + 1): n[str(i)] = max(k, n.get(str(i), 1))
p = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'blur'); os.makedirs(p, exist_ok=True); json.dump(n, open(os.path.join(p, sec + '.json'), 'w'), separators=(',', ':'))
print(f'{len(n)} of {len(m)} frames blurred, {sum(n.values()) - len(n)} extra pictures')
