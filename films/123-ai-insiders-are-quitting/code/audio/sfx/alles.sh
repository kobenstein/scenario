#!/usr/bin/env bash
# Alles neu: Geräusche -> Mischung -> Prüfung (rund 5 Minuten).   bash alles.sh TON_ORDNER [ARBEITS_ORDNER]
# TON_ORDNER: vo_master.wav, vo_only.wav, music/M*.mp3; bekommt mix.wav und mix.m4a (die alten kommen nach alt/).   ARBEITS_ORDNER: gut 2 GB frei, danach entbehrlich.
set -euo pipefail
hier=$(cd "$(dirname "$0")" && pwd); ton=${1:?Ton-Ordner fehlt}; arbeit=${2:-$(mktemp -d)}
export PYTHONDONTWRITEBYTECODE=1 OPENBLAS_NUM_THREADS=1
mkdir -p "$ton/alt"
for f in mix.wav mix.m4a; do if [ -f "$ton/$f" ] && [ ! -f "$ton/alt/$f" ]; then cp -p "$ton/$f" "$ton/alt/$f"; fi; done
python3 "$hier/render.py" "$arbeit/foley"
python3 "$hier/../mix_film.py" "$ton" "$arbeit/foley" "$arbeit/stems"
python3 "$hier/pruefen.py" "$ton" "$arbeit/foley" "$arbeit/stems" "$arbeit/tabelle.md"
echo "Tabelle: $arbeit/tabelle.md"
