#!/usr/bin/env bash
# Film 82 · rebuild the work dir (takes, vocal-free music, sfx) from the fal CDN URLs + sfx-bibliothek, so rerun.sh works in a fresh container.
# usage: bash fetch_work.sh [work_dir]   (default /tmp/claude-0/f82/audio).
# Takes: fal_urls.txt = "<hash> <url> <take id>" (hash = make_segments.py content hash) -> dl/take-<hash>.mp3, copied to dl/vo-<id>.mp3 (a re-voiced take = new hash line).
# Music = film 95's Lyria tracks (music_urls.txt, vocals stem subtracted). SFX: only the named files, copied (no search on the network drive). Also runs align_ps.py.
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"; W="${1:-/tmp/claude-0/f82/audio}"; LIB=/mnt/project-files/scenario/sfx-bibliothek
mkdir -p "$W/dl" "$W/music" "$W/sfx"
while read h u id; do [ -s "$W/dl/take-$h.mp3" ] || curl -sS -o "$W/dl/take-$h.mp3" "$u"; cp "$W/dl/take-$h.mp3" "$W/dl/vo-$id.mp3"; done < "$HERE/fal_urls.txt"
while read id u v; do [ -s "$W/music/$id.raw.mp3" ] || curl -sS -o "$W/music/$id.raw.mp3" "$u"; [ -s "$W/music/$id.vocals.wav" ] || curl -sS -o "$W/music/$id.vocals.wav" "$v"; done < "$HERE/music_urls.txt"
(cd "$W/music" && python3 "$HERE/strip_vocals.py" M0 M1 M2 M3 M4 M5)
for f in akzent/shimmer_rings akzent/boom_soft akzent/stamp akzent/phone_buzz; do [ -s "$W/sfx/$(basename $f).mp3" ] || timeout 120 cp "$LIB/$f.mp3" "$W/sfx/"; done
python3 "$HERE/align_ps.py" "$HERE" "$W/dl"
echo "work dir ready: $W"
