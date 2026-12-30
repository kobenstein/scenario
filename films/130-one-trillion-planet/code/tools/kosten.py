#!/usr/bin/env python3
"""Kostenbuch fal für #130. buchen: kosten.py add <schritt> <usd>
Die 20 Euro von Lino galten nur für die Befragung von ChatGPT und Gemini über fal, nicht für den Bau (Stimme, Musik, Geräusche, Bilder). Klargestellt am 30.12.2026."""
import json, sys, pathlib
P = pathlib.Path(__file__).resolve().parent.parent / "docs" / "kosten.json"
d = json.loads(P.read_text()) if P.exists() else {"posten": []}
s = lambda: round(sum(p["usd"] for p in d["posten"]), 4)
if sys.argv[1] == "add":
    d["posten"].append({"schritt": sys.argv[2], "usd": float(sys.argv[3])})
    P.write_text(json.dumps(d, indent=1, ensure_ascii=False) + "\n")
print("bisher", s(), "$")
