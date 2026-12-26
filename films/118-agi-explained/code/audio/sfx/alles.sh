#!/usr/bin/env bash
# Alles neu: Geräusche -> Mischung -> Prüfung (rund 4 Minuten).   bash alles.sh TON_ORDNER [ARBEITS_ORDNER]
# TON_ORDNER: vo_master.wav, vo_only.wav, music/M0.mp3 bis M6.mp3; bekommt mix.wav und mix.m4a.   ARBEITS_ORDNER: gut 2 GB frei, danach entbehrlich.
# Der längste Schritt läuft gut eine Minute, jeder lässt sein Ergebnis im Arbeitsordner; nach einer Änderung reichen die Schritte ab dort (siehe README.md).
set -euo pipefail
hier=$(cd "$(dirname "$0")" && pwd); ton=${1:?Ton-Ordner fehlt}; arbeit=${2:-$(mktemp -d)}
export PYTHONDONTWRITEBYTECODE=1 OPENBLAS_NUM_THREADS=1
python3 "$hier/render.py" "$arbeit/foley"
for schritt in voice music effects master encode; do python3 "$hier/../mix_film.py" "$schritt" "$ton" "$arbeit/foley" "$arbeit/stems"; done
python3 "$hier/pruefen.py" "$ton" "$arbeit/foley" "$arbeit/stems" "$arbeit/tabelle.md"
echo "Tabelle aller Geräusche: $arbeit/tabelle.md"
