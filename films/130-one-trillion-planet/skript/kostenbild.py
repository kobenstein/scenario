#!/usr/bin/env python3
"""Kostenbild Film #130: jährliche Klimaschäden 2027 bis 2077 ohne Plan gegen die Kosten des Plans.
Rechnung und Quellen: KOSTEN.md. Aufruf: python3 kostenbild.py ziel.png"""
import sys
import matplotlib; matplotlib.use("Agg")
import matplotlib.pyplot as plt
plt.rcParams["font.family"] = ["Inter", "DejaVu Sans"]
BIP = 128            # Billionen Dollar, Welt 2026
NIEDRIG, HOCH = 3.1, 12.6   # Prozent Schaden bei 3 Grad
def grad(j): return 1.4 + (j-2026)*0.6/24 if j <= 2050 else 2.0 + (j-2050)*0.7/40
def plan(j): return min(1.8, 1.4 + (j-2026)*0.4/36)
def schaden(p, t): return BIP * p/100 * (t/3)**2
J = list(range(2027, 2078))
if __name__ == "__main__":
    f, a = plt.subplots(figsize=(12, 7.2), dpi=160)
    lo = [schaden(NIEDRIG, grad(j)) for j in J]; hi = [schaden(HOCH, grad(j)) for j in J]
    a.fill_between(J, lo, hi, color="#e5484d", alpha=.28, lw=0)
    a.plot(J, hi, color="#c62a2f", lw=2.5); a.plot(J, lo, color="#c62a2f", lw=2.5)
    a.fill_between(J, 2, 3, color="#f5b800", alpha=.85, lw=0)
    a.text(2078, hi[-1], f"hohe Schätzung\nrund {hi[-1]:.0f} Billionen", va="center", color="#c62a2f", fontsize=13, weight="bold")
    a.text(2078, lo[-1]-.75, f"vorsichtige Schätzung\nrund {lo[-1]:.1f} Billionen".replace(".", ","), va="center", color="#c62a2f", fontsize=13, weight="bold")
    a.text(2078, 3.05, "Plan der KIs\n2 bis 3 Billionen", va="center", color="#8a6500", fontsize=13, weight="bold")
    a.text(2052, 5.0, "Kosten des Klimawandels\nohne den Plan", color="#8f1d21", fontsize=15, weight="bold", ha="center", va="center")
    a.set_xlim(2027, 2077); a.set_ylim(0, 12); a.set_xticks([2027, 2037, 2047, 2057, 2067, 2077])
    a.set_yticks([0, 3, 6, 9, 12]); a.tick_params(labelsize=13, length=0, pad=10, colors="#555")
    a.grid(axis="y", color="#e8e8e8"); a.set_axisbelow(True)
    for s in a.spines.values(): s.set_visible(False)
    f.text(.06, .94, "Was der Klimawandel kostet und was der Plan kostet", fontsize=20, weight="bold", color="#111")
    f.text(.06, .895, "Weltweit, Billionen Dollar pro Jahr, gemessen an der heutigen Wirtschaft", fontsize=13, color="#555")
    f.text(.06, .03, "Schätzung nach zwei Studien, Rechnung offen im Repo. Auch mit dem Plan bleibt 2077 gut die Hälfte der Schäden.", fontsize=11.5, color="#555")
    f.subplots_adjust(left=.06, right=.79, top=.86, bottom=.11)
    f.savefig(sys.argv[1])
    for j in (2027, 2050, 2060, 2077):
        print(j, [round(schaden(p, grad(j)), 1) for p in (NIEDRIG, HOCH)], "vermieden", [round(schaden(p, grad(j))-schaden(p, plan(j)), 1) for p in (NIEDRIG, HOCH)])
    for name, p in (("vorsichtig", NIEDRIG), ("hoch", HOCH)):
        for ziel in (2, 3):
            print(name, ziel, "Schaden ab", next((j for j in J if schaden(p, grad(j)) >= ziel), None), "vermieden ab", next((j for j in J if schaden(p, grad(j))-schaden(p, plan(j)) >= ziel), None))
