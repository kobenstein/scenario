#!/usr/bin/env python3
"""Per-frame diffs like tools/smooth.py (320x180 gray mean abs diff), saved to .npy, plus clusters of flagged frames."""
import subprocess, sys
import numpy as np
v, out = sys.argv[1], sys.argv[2]
W, H = 320, 180; fs = W * H
p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', v, '-vf', f'scale={W}:{H},format=gray', '-f', 'rawvideo', '-'], stdout=subprocess.PIPE, bufsize=fs * 64)
prev = None; d = []
while True:
    b = p.stdout.read(fs)
    if len(b) < fs: break
    f = np.frombuffer(b, np.uint8).astype(np.int16)
    if prev is not None: d.append(float(np.abs(f - prev).mean()))
    prev = f
d = np.array(d); np.save(out, d)
flag = []
for i in range(len(d)):
    nb = np.r_[d[max(0, i - 2):i], d[i + 1:i + 3]]
    if d[i] > 12: flag.append((i, 'L'))
    elif len(nb) and d[i] > 2.5 * nb.mean() + 1.5: flag.append((i, 'P'))
cl = []
for i, k in flag:
    if cl and i - cl[-1][1] <= 2: cl[-1][1] = i; cl[-1][2].append(k)
    else: cl.append([i, i, [k]])
print(f'{len(d)+1} frames, mean {d.mean():.2f}, flagged {len(flag)} in {len(cl)} clusters')
for a, b, ks in cl:
    seg = d[a:b + 1]
    print(f'{(a+1)/30:7.2f}-{(b+1)/30:7.2f}s  n={b-a+1:3d}  max={seg.max():5.1f}  L={ks.count("L"):3d} P={ks.count("P"):3d}')
