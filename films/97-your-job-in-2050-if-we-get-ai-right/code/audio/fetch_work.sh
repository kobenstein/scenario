#!/usr/bin/env bash
# Film 97 · rebuild the work dir (takes, vocal-free music, sfx) from the fal CDN URLs + sfx-bibliothek, so rerun.sh works in a fresh container.
# fal_urls.txt = "<key> <url>" per take (key = make_segments.py hash of the take text); music_urls.txt = "<Mx> <lyria url> <demucs vocals url>".
# usage: bash fetch_work.sh [work_dir]   (default /tmp/claude-0/f97/audio). Also runs align_ps.py (word times of the takes).
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"; W="${1:-/tmp/claude-0/f97/audio}"; LIB=/mnt/project-files/scenario/sfx-bibliothek
mkdir -p "$W/dl" "$W/music" "$W/sfx"
while read key u; do [ -s "$W/dl/vo-$key.mp3" ] || curl -sSfL -o "$W/dl/vo-$key.mp3" "$u"; done < "$HERE/fal_urls.txt"
while read id u v; do curl -sSfL -o "$W/music/$id.raw.mp3" "$u"; curl -sSfL -o "$W/music/$id.vocals.wav" "$v"; done < "$HERE/music_urls.txt"
(cd "$W/music" && python3 "$HERE/strip_vocals.py" M0 M1 M2 M3 M4 M5)
for f in akzent/boom_soft akzent/stamp akzent/shimmer_rings akzent/glass_hum atmo/kitchen; do timeout 120 cp "$LIB/$f.mp3" "$W/sfx/"; done
python3 "$HERE/align_ps.py" "$HERE" "$W/dl"
echo "work dir ready: $W"
