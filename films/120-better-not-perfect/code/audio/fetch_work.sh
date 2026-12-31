#!/usr/bin/env bash
# Film 120 · Arbeitsordner neu aufbauen (Aufnahmen, Clip-Ausschnitte, Musik) aus dem privaten Repo good-takeoff-intern/uebergabe/120. Danach rerun.sh.
#   bash fetch_work.sh [arbeitsordner]     Standard: /tmp/f120/audio. F120INTERN = Ordner von good-takeoff-intern, falls er nicht neben scenario liegt.
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"; W="${1:-/tmp/f120/audio}"; SRC="${F120INTERN:-$HERE/../../../../../good-takeoff-intern}/uebergabe/120"
mkdir -p "$W/dl" "$W/clips" "$W/music"
cp -n "$SRC"/stimme/vo-t*.mp3 "$W/dl/" || true
cp -n "$SRC"/clips/*.mp4 "$W/clips/" || true
[ -d "$SRC/musik" ] && cp -n "$SRC"/musik/* "$W/music/" || true
python3 "$HERE/align_ps.py" "$HERE" "$W/dl"
echo "Arbeitsordner bereit: $W"
