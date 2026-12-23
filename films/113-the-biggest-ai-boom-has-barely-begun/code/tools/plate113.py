#!/usr/bin/env python3
"""Film 113 · the LEITBILD PLATE (fallback): thumbnail C (f113-c-wideopen-2560.png, the upload thumbnail) without its title type.
The thumbnail has the words AI BOOM: WIDE OPEN baked into the sky (x 650-1900, y 100-650 at 2560x1440). This retouch replaces those sky
rows with a per-row interpolation of the clean sky left and right of the type (median, so a star in the sample makes no streak), adds
sky-like grain, re-seeds a few stars, and fades the type's glow below the type out without touching the disc (yellow pixels stay).
Preferred route stays ONE image edit of the thumbnail ("remove the title text, change nothing else"); this tool is the code fallback.
    python3 -I tools/plate113.py [SRC.png] [OUT_DIR]      default SRC /home/user/thumbs113/f113-c-wideopen-2560.png, OUT /tmp/claude-0/f113/plate
Writes c-clean-2560.png and c-1920.jpg (the file lib/f113_kit.mjs loads; napi-canvas cannot decode the big PNG)."""
import os, sys
import numpy as np
from PIL import Image
SRC = sys.argv[1] if len(sys.argv) > 1 else '/home/user/thumbs113/f113-c-wideopen-2560.png'
OUT = sys.argv[2] if len(sys.argv) > 2 else '/tmp/claude-0/f113/plate'
os.makedirs(OUT, exist_ok=True)
im = np.asarray(Image.open(SRC).convert('RGB')).astype(float); out = im.copy()
X0, X1, Y0, Y1, YF = 600, 1960, 50, 650, 730        # type box (2560 space), glow fade rows Y1..YF
rng = np.random.default_rng(3); t = np.linspace(0, 1, X1 - X0)[:, None]
yellow = (im[:, :, 0] > 150) & (im[:, :, 2] < 140)    # the disc and its warm rim (kept)
for y in range(Y0, YF):
    a = np.median(im[y, X0 - 120:X0], 0); b = np.median(im[y, X1:X1 + 120], 0)
    fill = a * (1 - t) + b * t + rng.normal(0, 2.2, (X1 - X0, 3))
    if y < Y1: out[y, X0:X1] = fill; continue
    k = ((YF - y) / (YF - Y1)) ** 1.5
    keep = yellow[y, X0:X1][:, None]
    out[y, X0:X1] = np.where(keep, im[y, X0:X1], im[y, X0:X1] * (1 - k) + np.minimum(im[y, X0:X1], fill) * k)
for _ in range(24):                                    # a few stars back in the cleaned sky
    x, y, r = rng.integers(X0 + 20, X1 - 20), rng.integers(70, 540), rng.choice([1, 1, 2])
    out[y - r:y + r + 1, x - r:x + r + 1] = [232, 236, 255]
img = Image.fromarray(out.clip(0, 255).astype('uint8'))
img.save(os.path.join(OUT, 'c-clean-2560.png')); img.resize((1920, 1080), Image.LANCZOS).save(os.path.join(OUT, 'c-1920.jpg'), quality=92)
print(os.path.join(OUT, 'c-1920.jpg'))
