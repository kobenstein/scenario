#!/usr/bin/env python3
"""Färbt EINE Textzeile eines fertigen Thumbnails pixelgenau um (Creme -> Kanal-Gold).
Kein neues Bild, kein Edit auf Edit: Motiv, Buchstabenform, Leuchten und Korn bleiben identisch.

  recolor_line.py <original-2560.png> <ziel.png> x0 y0 x1 y1 [#F2B632]

Deckung a je Pixel aus dem Grünkanal (Leuchten < 62, Creme > 244), nur an Buchstabenkernen
(+4 px Rand), damit Figuren und Lichtkegel daneben unberührt bleiben. c_neu = c + a*(Gold - Creme).
"""
import sys
import numpy as np
from PIL import Image, ImageFilter

src, dst = sys.argv[1:3]
x0, y0, x1, y1 = map(int, sys.argv[3:7])
hexc = (sys.argv[7] if len(sys.argv) > 7 else "#F2B632").lstrip("#")
gold = np.array([int(hexc[i:i+2], 16) for i in (0, 2, 4)], np.float32)

im = Image.open(src).convert("RGB")
full = np.asarray(im).astype(np.float32)
box = full[y0:y1, x0:x1]
core = (box[..., 0] > 236) & (box[..., 1] > 226) & (box[..., 2] > 140)
grow = np.asarray(Image.fromarray((core * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(9))) > 0
cream = np.median(box[core], axis=0)
a = np.clip((box[..., 1] - 62.0) / (244.0 - 62.0), 0, 1) * grow
new = box + a[..., None] * (gold - cream)
# In der Buchstabenfläche die Creme-Schwankung (heller Innenrand) auf ein Drittel dämpfen: sauberes Gold
w = np.clip((a - 0.94) / 0.06, 0, 1)[..., None]
new = new * (1 - w) + (gold + 0.33 * (box - cream)) * w
out = full.copy()
out[y0:y1, x0:x1] = np.clip(new, 0, 255)
res = Image.fromarray(np.rint(out).astype(np.uint8))
res.save(dst, compress_level=6)

d = np.abs(np.asarray(res).astype(int) - np.asarray(im).astype(int)).max(-1) > 0
ys, xs = np.where(d)
fill = np.asarray(res)[y0:y1, x0:x1][core]
print(f"{dst}: Creme war {cream.astype(int).tolist()}, Füllung jetzt Median {np.median(fill,0).astype(int).tolist()} "
      f"(Soll {gold.astype(int).tolist()}), geändert {d.mean()*100:.2f} % der Pixel, x {xs.min()}-{xs.max()} y {ys.min()}-{ys.max()}")
