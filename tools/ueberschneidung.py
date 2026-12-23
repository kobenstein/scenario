#!/usr/bin/env python3
"""Misst die Wortüberschneidung eines Sprechtexts mit Vorbild-Skripten und früheren Filmen.

Aufruf: python3 tools/ueberschneidung.py films/NN-…/skript/vo-vX.txt [weitere Vergleichstexte …]
Ohne Vergleichstexte: die drei Maßstab-Skripte plus die letzten 5 Filme aus films/ (höchste Nummer, je neuester vo-*.txt).
Meldet gemeinsame 5-Wort-Folgen. Exit 2, wenn eine Vergleichsdatei mehr als 1 % Überschneidung hat oder ein Satzanfang (erste 6 Wörter) wörtlich vorkommt.
"""
import re, sys, glob, os

MASSSTAB = [
    "films/22-the-singularity-was-predicted-for-this-friday/skript/vo-v5.txt",
    "films/20-the-first-generation-that-wont-grow-old/skript/vo-v4.txt",
    "films/25-ai-is-taking-jobs-in-this-order/skript/vo-v4.txt",
]
# Pflichtsätze, die absichtlich in jedem Film gleich sind
ERLAUBT = ["want to learn how films like this are made", "i will share my knowledge soon", "the waitlist is in the pinned comment"]
N = 5

def woerter(t):
    t = re.sub(r"\[[^\]]*\]", " ", t).lower()
    for e in ERLAUBT:
        t = t.replace(e, " ")
    return re.findall(r"[a-z0-9']+", t)

def ngrams(w):
    return {tuple(w[i:i + N]) for i in range(len(w) - N + 1)}

def letzte_filme(ziel, anzahl=5):
    ordner = []
    for d in glob.glob("films/[0-9]*-*/"):
        m = re.match(r"films/(\d+)-", d)
        vos = sorted(glob.glob(d + "skript/vo-v*.txt"), key=lambda p: int(re.findall(r"vo-v(\d+)", p)[0]))
        if m and vos and os.path.abspath(vos[-1]) != os.path.abspath(ziel) and os.path.dirname(os.path.dirname(os.path.abspath(ziel))) != os.path.abspath(d):
            ordner.append((int(m.group(1)), vos[-1]))
    return [p for _, p in sorted(ordner)[-anzahl:]]

def main():
    if len(sys.argv) < 2:
        print(__doc__); sys.exit(1)
    ziel = sys.argv[1]
    vergleich = sys.argv[2:] or [p for p in MASSSTAB if os.path.exists(p)] + letzte_filme(ziel)
    text = open(ziel, encoding="utf-8").read()
    w = woerter(text); g = ngrams(w)
    anfaenge = {tuple(woerter(s)[:6]) for s in re.split(r"(?<=[.!?])\s+", text) if len(woerter(s)) >= 6}
    hart = False
    for p in vergleich:
        t = open(p, encoding="utf-8").read()
        gv = ngrams(woerter(t))
        gemein = g & gv
        anteil = len(gemein) / max(1, len(g))
        av = {tuple(woerter(s)[:6]) for s in re.split(r"(?<=[.!?])\s+", t) if len(woerter(s)) >= 6}
        gleiche_anfaenge = anfaenge & av
        flag = anteil > 0.01 or gleiche_anfaenge
        hart |= bool(flag)
        print(f"{'HART' if flag else 'ok  '}  {anteil*100:4.1f} %  {p}")
        for a in sorted(gleiche_anfaenge)[:5]:
            print("      gleicher Satzanfang:", " ".join(a))
        for x in sorted(gemein)[:8]:
            print("      gemeinsam:", " ".join(x))
    sys.exit(2 if hart else 0)

if __name__ == "__main__":
    main()
