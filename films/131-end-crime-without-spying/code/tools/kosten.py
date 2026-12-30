#!/usr/bin/env python3
"""Kostengrenze fal für #131 (Lino 30.12.: höchstens 20 Euro, und nur für das Befragen von ChatGPT und Gemini; Stimme, Musik und Bilder zählen nicht dazu).
buchen: kosten.py add <schritt> <usd>     prüfen vor jeder Anfrage: kosten.py check <höchstkosten_usd>
Die Grenze steht in Dollar (20), das liegt unter 20 Euro, solange ein Euro mehr als ein Dollar kostet."""
import json, sys, pathlib
P = pathlib.Path(__file__).resolve().parent.parent / "docs" / "kosten.json"
d = json.loads(P.read_text()) if P.exists() else {"grenze_usd": 20, "posten": []}
s = lambda: round(sum(p["usd"] for p in d["posten"]), 4)
if sys.argv[1] == "add":
    d["posten"].append({"schritt": sys.argv[2], "usd": float(sys.argv[3])})
    P.write_text(json.dumps(d, indent=1, ensure_ascii=False) + "\n")
elif sys.argv[1] == "check":
    frei = d["grenze_usd"] - s()
    print(f"bisher {s()} $, frei {frei:.2f} $")
    sys.exit(0 if float(sys.argv[2]) <= frei else "STOPP: nächste Anfrage könnte über die Grenze gehen")
print("bisher", s(), "$")
