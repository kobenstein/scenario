#!/usr/bin/env bash
# Film 95 · rebuild the work dir (takes, vocal-free music, sfx) from the fal CDN URLs + sfx-bibliothek, so rerun.sh works in a fresh container.
# usage: bash fetch_work.sh [work_dir]   (default /tmp/claude-0/f95/audio). Also runs align_ps.py (word times of the takes).
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"; W="${1:-/tmp/claude-0/f95/audio}"; LIB=/mnt/project-files/scenario/sfx-bibliothek
mkdir -p "$W/dl" "$W/music" "$W/sfx"
while read id u; do curl -sS -o "$W/dl/vo-$id.mp3" "$u"; done < "$HERE/fal_urls.txt"
while read id u v; do curl -sS -o "$W/music/$id.raw.mp3" "$u"; curl -sS -o "$W/music/$id.vocals.wav" "$v"; done < "$HERE/music_urls.txt"
(cd "$W/music" && python3 "$HERE/strip_vocals.py" M0 M1 M2 M3 M4 M5)
for f in akzent/lever_switch akzent/boom_soft akzent/train_door akzent/bulb akzent/shimmer_rings akzent/glass_hum atmo/kitchen; do timeout 120 cp "$LIB/$f.mp3" "$W/sfx/"; done
python3 "$HERE/align_ps.py" "$HERE" "$W/dl"
echo "work dir ready: $W"
