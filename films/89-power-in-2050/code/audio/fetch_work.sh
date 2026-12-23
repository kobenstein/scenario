#!/usr/bin/env bash
# Film 89 (from 102) · rebuild the work dir (takes, vocal-free music, sfx) from the fal CDN URLs + sfx-bibliothek, so rerun.sh works in a fresh container.
# usage: bash fetch_work.sh [work_dir]   (default /home/user/f89build/audio). Music = film 95's Lyria tracks (music_urls.txt, vocals stem subtracted; also used by #102/#103). Also runs align_ps.py.
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"; W="${1:-/home/user/f89build/audio}"; LIB=/mnt/project-files/scenario/sfx-bibliothek
mkdir -p "$W/dl" "$W/music" "$W/sfx"
while read id u; do [ -s "$W/dl/vo-$id.mp3" ] || curl -sS -o "$W/dl/vo-$id.mp3" "$u"; done < "$HERE/fal_urls.txt"
while read id u v; do [ -s "$W/music/$id.raw.mp3" ] || curl -sS -o "$W/music/$id.raw.mp3" "$u"; [ -s "$W/music/$id.vocals.wav" ] || curl -sS -o "$W/music/$id.vocals.wav" "$v"; done < "$HERE/music_urls.txt"
(cd "$W/music" && python3 "$HERE/strip_vocals.py" M0 M1 M2 M3 M4 M5)
for f in akzent/shimmer_rings akzent/boom_soft akzent/glass_hum akzent/gavel akzent/paper_slide akzent/stamp akzent/pencil atmo/dawn_birds; do timeout 120 cp "$LIB/$f.mp3" "$W/sfx/"; done
python3 "$HERE/align_ps.py" "$HERE" "$W/dl"
echo "work dir ready: $W"
