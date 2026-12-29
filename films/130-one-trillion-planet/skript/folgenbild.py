#!/usr/bin/env python3
"""Folgenbild Film #130: belegte Prognosen als Linien. Nur die Punkte sind belegt, die Striche verbinden sie. Quellen: FOLGEN.md"""
import sys
import matplotlib; matplotlib.use("Agg")
import matplotlib.pyplot as plt
plt.rcParams["font.family"] = ["Inter", "DejaVu Sans"]
R, G, X = "#c62a2f", "#2f7d4f", "#555"
f, A = plt.subplots(figsize=(10, 6), dpi=150)
def feld(a, titel, unter, rot, gruen, xt, yl, fmt):
    for d, c, dy in ((rot, R, 11), (gruen, G, -34)):
        a.plot(*zip(*d), color=c, lw=3, marker="o", ms=8, clip_on=False)
        x, y = d[-1]
        a.annotate(fmt(y), (x, y), xytext=(0, dy), textcoords="offset points", ha="right", color=c, fontsize=14, weight="bold")
    a.set_title(titel, loc="left", fontsize=16, weight="bold", pad=34)
    a.text(0, 1.035, unter, transform=a.transAxes, fontsize=11.5, color=X)
    a.set_xticks(xt); a.set_ylim(*yl); a.grid(axis="y", color="#e8e8e8"); a.set_axisbelow(True)
    a.tick_params(labelsize=12, length=0, pad=8, colors=X)
    for s in a.spines.values(): s.set_visible(False)
feld(A, "Weniger Ernte", "Prozent weltweit, rot ist ein Extremszenario",
     [(2050, 8), (2100, 24)], [(2050, 8), (2100, 11)], [2050, 2100], (0, 27), lambda v: f"{v} %")
f.text(.045, .93, "Rot: wenn es so weitergeht.", fontsize=17, weight="bold", color=R)
f.text(.045, .87, "Grün: wenn die Welt entschlossen handelt.", fontsize=17, weight="bold", color=G)
f.text(.045, .02, "Punkte sind Prognosen aus Studien, die Striche verbinden sie nur.\nGrün ist ein Szenario der Forschung, nicht der Plan der KIs selbst.", fontsize=11.5, color=X)
f.subplots_adjust(left=.06, right=.95, top=.70, bottom=.17, wspace=.2)
f.savefig(sys.argv[1])
