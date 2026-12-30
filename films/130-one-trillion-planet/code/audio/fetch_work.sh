#!/usr/bin/env bash
# Film 130 · Arbeitsordner aus dem privaten Repo füllen, damit rerun.sh auf einer frischen Maschine läuft.
#   bash fetch_work.sh [ordner]     Standard /tmp/f130/audio
# Stimme: good-takeoff-intern/uebergabe/130/stimme/vo-*.mp3 · Musik: uebergabe/130/musik/M0…M7.mp3 (schon ohne Gesang), sonst der Projektordner film-117/musik
# Geräusche rechnet sfx.py selbst. Clips holt niemand automatisch: Ordner an rerun.sh geben (uebergabe/130/clips).
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"; W="${1:-/tmp/f130/audio}"
SRC="${F130INTERN:-$HERE/../../../../../good-takeoff-intern}/uebergabe/130"; MUSIK="${F130MUSIK:-$SRC/musik}"
[ -f "$MUSIK/M7.mp3" ] || MUSIK=/mnt/project-files/film-117/musik
mkdir -p "$W/dl" "$W/music"
cp -n "$SRC"/stimme/vo-*.mp3 "$W/dl/"
for i in 0 1 2 3 4 5 6 7; do [ -s "$W/music/M$i.mp3" ] || cp "$MUSIK/M$i.mp3" "$W/music/"; done
python3 "$HERE/align_ps.py" "$HERE" "$W/dl"
echo "fertig: $W"
