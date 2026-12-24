#!/usr/bin/env bash
# Film 111 · rebuild the work dir (takes, vocal-free music, sfx) from the fal CDN URLs + sfx-bibliothek, so rerun.sh works in a fresh container (template: film 113 / 105).
# usage: bash fetch_work.sh [work_dir]   (default /tmp/claude-0/f111/audio).
# The fal URLs are NOT in the repo (public): URL list = $F111URLS, else /home/user/f111/audio-urls.txt, else <work_dir>/fal_urls.txt. Lines:
#   vo-tNN <url>                 the chosen take per id (retakes included; t37 = the same file as t17)
#   music Mn <url> <vocals_url>  the Lyria 3.5 track (music/prompts.json) and its demucs vocals stem ('-' = none); strip_vocals.py subtracts the stem.
# Also runs align_ps.py (word times for build_vo.py).
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"; W="${1:-/tmp/claude-0/f111/audio}"; LIB=/mnt/project-files/scenario/sfx-bibliothek
U="${F111URLS:-}"; [ -n "$U" ] || { [ -s /home/user/f111/audio-urls.txt ] && U=/home/user/f111/audio-urls.txt; } || true; [ -n "$U" ] || U="$W/fal_urls.txt"
[ -s "$U" ] || { echo "no URL list ($U): copy audio-urls.txt (kept outside the repo) to /home/user/f111/"; exit 1; }
mkdir -p "$W/dl" "$W/music" "$W/sfx"
grep '^vo-' "$U" | while read id u; do [ -s "$W/dl/$id.mp3" ] || curl -sS -o "$W/dl/$id.mp3" "$u"; done
grep '^music ' "$U" | while read _ id u v; do [ -s "$W/music/$id.raw.mp3" ] || curl -sS -o "$W/music/$id.raw.mp3" "$u"; [ "$v" = "-" ] || [ -s "$W/music/$id.vocals.wav" ] || curl -sS -o "$W/music/$id.vocals.wav" "$v"; done
(cd "$W/music" && python3 "$HERE/strip_vocals.py" M0 M1 M2 M3 M4 M5 M6)
for f in akzent/boom_soft akzent/glass_hum akzent/pages akzent/pencil akzent/shimmer_rings; do [ -s "$W/sfx/$(basename $f).mp3" ] || timeout 120 cp "$LIB/$f.mp3" "$W/sfx/"; done
python3 "$HERE/align_ps.py" "$HERE" "$W/dl"
echo "work dir ready: $W"
