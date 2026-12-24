#!/usr/bin/env python3
"""Contact sheet of review stills: python3 tools/sheet.py DIR OUT.jpg [cols=3]  (all t*.jpg of DIR in time order, time printed on each)."""
import sys, glob, os
from PIL import Image, ImageDraw
d, out = sys.argv[1], sys.argv[2]; cols = int(sys.argv[3]) if len(sys.argv) > 3 else 3
fs = sorted(glob.glob(os.path.join(d, 't*.jpg'))); ims = [Image.open(f) for f in fs]; w, h = ims[0].size; rows = (len(ims) + cols - 1) // cols
S = Image.new('RGB', (cols * w, rows * h), '#000'); D = ImageDraw.Draw(S)
for i, (f, im) in enumerate(zip(fs, ims)):
    x, y = (i % cols) * w, (i // cols) * h; S.paste(im, (x, y)); D.rectangle([x, y, x + 110, y + 22], fill='#000'); D.text((x + 6, y + 5), os.path.basename(f)[1:-4] + ' s', fill='#ff0')
S.save(out, quality=85); print(out, S.size)
