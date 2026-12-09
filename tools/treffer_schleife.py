#!/usr/bin/env python3
"""Treffer-Schleife (REGELN.md §15): misst jeden Langfilm an festen Punkten
und rechnet den Punktestand jeder Themenfamilie.

Aufruf (aus dem Repo-Ordner, braucht YT_CLIENT_ID/SECRET/REFRESH_TOKEN):
  python3 tools/treffer_schleife.py            # Bericht: fällige Messungen + Familien
  python3 tools/treffer_schleife.py --alle     # zusätzlich jede Zeile pro Film

Messpunkte (Analytics-Tage, Tag 1 = Veröffentlichungstag, US-Zeit):
  48 h   = Summe Tag 1+2      ≥ 10.000 TREFFER · < 3.000 FLOP
  Tag 7  = Summe Tag 1–7      ≥ 17.500 Treffer · ≥ 50.000 großer Treffer
  Tag 14 / 21 = Schnitt der 7 Tage davor, nur Tage nach Woche 1  ≥ 1.000/Tag HALTER
Familie: zwei Flops in Folge → 3 Wochen Pause; großer Treffer → 2 Plätze nächste Woche.
Nur lesen, ändert nichts am Kanal. Analytics hinkt ~2 Tage nach.
"""
import datetime as dt
import json
import os
import statistics
import sys

sys.path.insert(0, os.path.dirname(__file__))
import yt_analytics as y  # noqa: E402

FAMILIEN = os.path.join(os.path.dirname(__file__), "..", "kanalanalyse", "familien.json")
H48_TREFFER, H48_FLOP = 10_000, 3_000
W1_TREFFER, W1_GROSS = 17_500, 50_000
HALTER = 1_000


def tagesaufrufe(token, vid, start, ende):
    r = y.get(y.ANALYTICS, {"ids": "channel==MINE", "startDate": start, "endDate": ende,
                            "metrics": "views", "dimensions": "day", "filters": f"video=={vid}"}, token)
    return {row[0]: row[1] for row in r.get("rows", [])}


def messe(film, tage, pub, letzter):
    reihe = []
    d = pub
    while d <= letzter:
        reihe.append(tage.get(d.isoformat(), 0))
        d += dt.timedelta(days=1)
    n = len(reihe)
    m = {"tage_daten": n}
    if n >= 2:
        h48 = sum(reihe[:2])
        m["48h"] = h48
        m["48h_urteil"] = "TREFFER" if h48 >= H48_TREFFER else ("FLOP" if h48 < H48_FLOP else "mittel")
    if n >= 7:
        w1 = sum(reihe[:7])
        m["tag7"] = w1
        m["tag7_urteil"] = "GROSSER TREFFER" if w1 >= W1_GROSS else ("Treffer" if w1 >= W1_TREFFER else "-")
    for t in (14, 21):
        if n >= t:
            schnitt = sum(reihe[t - 7:t]) / 7
            m[f"tag{t}"] = round(schnitt)
            m[f"tag{t}_urteil"] = "HALTER" if schnitt >= HALTER else "-"
    return m


def main():
    alle = "--alle" in sys.argv
    daten = json.load(open(FAMILIEN, encoding="utf-8"))
    token = y.access_token()
    ids = [f["video"] for f in daten["filme"]]
    meta = {}
    for i in range(0, len(ids), 50):
        r = y.get(y.DATA + "videos", {"part": "snippet,status", "id": ",".join(ids[i:i + 50])}, token)
        for v in r.get("items", []):
            pub = v["status"].get("publishAt") or v["snippet"]["publishedAt"]
            meta[v["id"]] = {"titel": v["snippet"]["title"], "pub": pub[:10],
                             "status": v["status"]["privacyStatus"]}
    heute = dt.date.today()
    letzter = heute - dt.timedelta(days=2)  # Analytics-Verzug
    ergebnisse = []
    for f in daten["filme"]:
        mt = meta.get(f["video"])
        if not mt or mt["status"] != "public":
            continue
        pub = dt.date.fromisoformat(mt["pub"])
        if pub > letzter:
            continue
        tage = tagesaufrufe(token, f["video"], mt["pub"], letzter.isoformat())
        ergebnisse.append({**f, **mt, **messe(f, tage, pub, letzter)})

    print(f"# Treffer-Schleife {heute.isoformat()} (Analytics bis {letzter.isoformat()})\n")
    print("## Fällige Messungen (Punkt in den letzten 2 Tagen erreicht)\n")
    faellig = False
    for e in ergebnisse:
        n = e["tage_daten"]
        for t, key in ((2, "48h"), (7, "tag7"), (14, "tag14"), (21, "tag21")):
            if n in (t, t + 1) and key in e:
                faellig = True
                print(f"- {e['titel']} ({e['familie']}): {key} = {e[key]:,} → {e[key + '_urteil']}")
    if not faellig:
        print("- keine")

    print("\n## Familien (letzte 3 Filme mit Tag-7-Wert)\n")
    print("| Familie | Woche 1 (letzte 3) | Median | Treffer/Flops 48 h | Halter | Folge |")
    print("|---|---|---|---|---|---|")
    for key, fam in daten["familien"].items():
        fe = sorted([e for e in ergebnisse if e["familie"] == key], key=lambda e: e["pub"])
        w1 = [e["tag7"] for e in fe if "tag7" in e][-3:]
        urteile = [e.get("48h_urteil") for e in fe if "48h_urteil" in e]
        treffer = urteile.count("TREFFER")
        flops = urteile.count("FLOP")
        halter = sum(1 for e in fe if e.get("tag14_urteil") == "HALTER" or e.get("tag21_urteil") == "HALTER")
        folge = ""
        frisch = fe and (heute - dt.date.fromisoformat(fe[-1]["pub"])).days <= 14
        if not frisch:
            pass
        elif len(urteile) >= 2 and urteile[-1] == urteile[-2] == "FLOP":
            folge = "PAUSE 3 Wochen"
        elif fe and fe[-1].get("tag7_urteil") == "GROSSER TREFFER":
            folge = "2 Plätze nächste Woche"
        elif fe and fe[-1].get("48h_urteil") == "TREFFER":
            folge = "Nachlege-Film in 7–10 Tagen"
        med = f"{statistics.median(w1):,.0f}" if w1 else "-"
        print(f"| {fam['name']} | {', '.join(f'{x:,}' for x in w1) or '-'} | {med} | "
              f"{treffer}/{flops} | {halter} | {folge} |")

    if alle:
        print("\n## Alle Filme\n")
        for e in ergebnisse:
            werte = " · ".join(f"{k} {e[k]:,}" for k in ("48h", "tag7", "tag14", "tag21") if k in e)
            print(f"- {e['pub']} {e['titel'][:50]} [{e['familie']}] {werte}")


if __name__ == "__main__":
    main()
