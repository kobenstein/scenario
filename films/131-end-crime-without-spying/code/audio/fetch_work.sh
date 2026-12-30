#!/usr/bin/env bash
# Film 131 · Arbeitsordner neu aufbauen (Aufnahmen, Clip-Ausschnitte, Musik) aus dem privaten Repo good-takeoff-intern/uebergabe/131. Danach rerun.sh.
#   bash fetch_work.sh [arbeitsordner]     Standard: /tmp/f131/audio. F131INTERN = Ordner von good-takeoff-intern, falls er nicht neben scenario liegt.
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"; W="${1:-/tmp/f131/audio}"; SRC="${F131INTERN:-$HERE/../../../../../good-takeoff-intern}/uebergabe/131"
mkdir -p "$W/dl" "$W/clips" "$W/music"
cp -n "$SRC"/stimme/vo-t*.mp3 "$W/dl/" || true
cp -n "$SRC"/clips/*.mp4 "$W/clips/" || true
[ -d "$SRC/musik" ] && cp -n "$SRC"/musik/* "$W/music/" || true
python3 "$HERE/align_ps.py" "$HERE" "$W/dl"
echo "Arbeitsordner bereit: $W"
