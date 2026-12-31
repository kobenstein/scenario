#!/bin/bash
# alles.sh <stimme> <musik> <ausgabe> : Geräusche, Mischung, Untertitel, Prüfung in einem Zug. Bricht beim ersten Fehler ab.
# Mit SLOT="bash /pfad/slot.sh" läuft jeder Schritt durch eine Schleuse.
set -euo pipefail
stimme=$(realpath "$1"); musik=$(realpath "$2"); mkdir -p "$3"; aus=$(realpath "$3")
cd "$(dirname "$0")"
export PYTHONDONTWRITEBYTECODE=1 OPENBLAS_NUM_THREADS=1
${SLOT:-} python3 subs.py "$aus"
${SLOT:-} python3 sfx/all.py "$aus"
${SLOT:-} python3 mix.py "$stimme" "$musik" "$aus"
${SLOT:-} python3 check.py "$aus" "$aus/tabelle.md"
