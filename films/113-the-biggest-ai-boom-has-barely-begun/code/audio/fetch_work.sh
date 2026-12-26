#!/usr/bin/env bash
# Film 113 · rebuild the work dir (takes, vocal-free music, sfx) from the fal CDN URLs + sfx-bibliothek, so rerun.sh works in a fresh container (template: film 105).
# usage: bash fetch_work.sh [work_dir]   (default /tmp/claude-0/f113/audio). Takes = fal_urls.txt (the chosen take per id, retakes included). Music = seven new Lyria 3.5 tracks
# (music/prompts.json; music_urls.txt "id url vocals_url"; the vocals stem is subtracted by strip_vocals.py). Also runs align_ps.py (word times for build_vo.py).
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"; W="${1:-/tmp/claude-0/f113/audio}"; LIB=/mnt/project-files/scenario/sfx-bibliothek
mkdir -p "$W/dl" "$W/music" "$W/sfx"
while read id u; do [ -s "$W/dl/vo-$id.mp3" ] || curl -sS -o "$W/dl/vo-$id.mp3" "$u"; done < "$HERE/fal_urls.txt"
while read id u v; do [ -s "$W/music/$id.raw.mp3" ] || curl -sS -o "$W/music/$id.raw.mp3" "$u"; [ "$v" = "-" ] || [ -s "$W/music/$id.vocals.wav" ] || curl -sS -o "$W/music/$id.vocals.wav" "$v"; done < "$HERE/music_urls.txt"
(cd "$W/music" && python3 "$HERE/strip_vocals.py" M0 M1 M2 M3 M4 M5 M6)
for f in akzent/boom_soft akzent/coin akzent/drop akzent/tick akzent/shimmer_rings akzent/glass_hum akzent/dial akzent/phone_tap; do [ -s "$W/sfx/$(basename $f).mp3" ] || timeout 120 cp "$LIB/$f.mp3" "$W/sfx/"; done
python3 "$HERE/align_ps.py" "$HERE" "$W/dl"
echo "work dir ready: $W"
