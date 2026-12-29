#!/usr/bin/env bash
# Film 117 · rebuild the work dir (takes, vocal-free music, sfx) from the private repository (good-takeoff-intern/uebergabe/117-ton: addresses, accents), so rerun.sh works in a fresh container (template: film 105).
# usage: bash fetch_work.sh [work_dir]   (default /tmp/claude-0/f117/audio). Takes = fal_urls.txt (the chosen take per id, retakes included). Music = eight existing Lyria tracks
# of films 98 / 87 / 88 (music_urls.txt "id url vocals_url"; the vocals stem is subtracted by strip_vocals.py). Also runs align_ps.py (word times for build_vo.py).
# Clip cuts are NOT fetched: they live only locally in films/117-…/clips/ (gitignored, no fal addresses).
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"; W="${1:-/tmp/claude-0/f117/audio}"; SRC="${F117INTERN:-$HERE/../../../../../good-takeoff-intern}/uebergabe/117-ton"   # addresses and accents live in the private repository
mkdir -p "$W/dl" "$W/music" "$W/sfx"
while read id u; do [ -s "$W/dl/vo-$id.mp3" ] || curl -sS -o "$W/dl/vo-$id.mp3" "$u"; done < "$SRC/fal_urls.txt"
while read id u v; do [ -s "$W/music/$id.raw.mp3" ] || curl -sS -o "$W/music/$id.raw.mp3" "$u"; [ -s "$W/music/$id.vocals.wav" ] || curl -sS -o "$W/music/$id.vocals.wav" "$v"; done < "$SRC/music_urls.txt"
(cd "$W/music" && python3 "$HERE/strip_vocals.py" M0 M1 M2 M3 M4 M5 M6 M7)
cp -n "$SRC"/sfx/*.mp3 "$W/sfx/"
python3 "$HERE/align_ps.py" "$HERE" "$W/dl"
echo "work dir ready: $W"
