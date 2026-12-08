#!/usr/bin/env bash
# Film 90 · rebuild the work dir (takes, vocal-free music, sfx) from the fal CDN URLs + sfx-bibliothek, so rerun.sh works in a fresh container.
# usage: bash fetch_work.sh [work_dir]   (default /tmp/claude-0/f90/audio). Then: python3 align_ps.py <this dir> <work>/dl   (word times of the takes)
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"; W="${1:-/tmp/claude-0/f90/audio}"; LIB=/mnt/project-files/scenario/sfx-bibliothek
mkdir -p "$W/dl" "$W/music" "$W/sfx"
while read id u; do curl -sS -o "$W/dl/vo-$id.mp3" "$u"; done < "$HERE/fal_urls.txt"
while read id u v; do curl -sS -o "$W/music/$id.raw.mp3" "$u"; curl -sS -o "$W/music/$id.vocals.wav" "$v"; done < "$HERE/music_urls.txt"
(cd "$W/music" && python3 "$HERE/strip_vocals.py" M0 M1 M2 M3 M4 M5 M6)
while read id u; do curl -sS -o "$W/sfx/$id.wav" "$u"; done < "$HERE/sfx_urls.txt"
cp "$LIB/atmo/dc.mp3" "$LIB/akzent/key.mp3" "$LIB/akzent/shimmer_rings.mp3" "$W/sfx/"
ffmpeg -v error -y -ss 0.8 -t 1.7 -i "$W/sfx/unlock_a.wav" "$W/sfx/unlock_a_t.wav"; ffmpeg -v error -y -ss 0.45 -t 1.6 -i "$W/sfx/unlock_b.wav" "$W/sfx/unlock_b_t.wav"; ffmpeg -v error -y -ss 0.4 -t 1.4 -i "$W/sfx/key.mp3" "$W/sfx/key_t.wav"
python3 "$HERE/align_ps.py" "$HERE" "$W/dl"
echo "work dir ready: $W"
