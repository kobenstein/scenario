#!/usr/bin/env bash
# Film 108 · rebuild the work dir (takes, vocal-free music, sfx) from the fal CDN URLs + sfx-bibliothek, so rerun.sh works in a fresh container.
# usage: bash fetch_work.sh [work_dir]   (default /tmp/claude-0/f108/audio). Music = film 95's Lyria tracks (music_urls.txt, vocals stem subtracted). Also runs align_ps.py.
# fal_urls.txt: '<take> <url>' per line; lines starting with # are notes (replaced takes, tests) and are skipped.
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"; W="${1:-/tmp/claude-0/f108/audio}"; LIB=/mnt/project-files/scenario/sfx-bibliothek
mkdir -p "$W/dl" "$W/music" "$W/sfx"
while read id u; do case "$id" in ''|\#*) continue;; esac; [ -s "$W/dl/vo-$id.mp3" ] || curl -sS -o "$W/dl/vo-$id.mp3" "$u"; done < "$HERE/fal_urls.txt"
while read id u v; do [ -s "$W/music/$id.raw.mp3" ] || curl -sS -o "$W/music/$id.raw.mp3" "$u"; [ -s "$W/music/$id.vocals.wav" ] || curl -sS -o "$W/music/$id.vocals.wav" "$v"; done < "$HERE/music_urls.txt"
(cd "$W/music" && python3 "$HERE/strip_vocals.py" M0 M1 M2 M4 M5)   # film 108 uses M0 M1 M4 M2 M5 (music/cues.json); M3 is not used
for f in akzent/pencil akzent/shimmer_rings akzent/teletype akzent/eye_open akzent/foghorn akzent/boom_soft akzent/rail_ping; do timeout 120 cp "$LIB/$f.mp3" "$W/sfx/"; done
python3 "$HERE/align_ps.py" "$HERE" "$W/dl"
echo "work dir ready: $W"
