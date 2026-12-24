#!/usr/bin/env bash
# Film 110 · rebuild the work dir (takes, vocal-free music, sfx) from the fal CDN URLs + sfx-bibliothek, so rerun.sh works in a fresh container.
# usage: bash fetch_work.sh [work_dir]   (default /tmp/f110/audio). Takes: fal_urls.txt via takes.py (only takes whose text still matches);
# music: music_urls.txt ("id raw.mp3 vocals.wav", Lyria 3.5 + fal-ai/demucs vocals stem), vocals subtracted by strip_vocals.py; then align_ps.py.
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"; W="${1:-/tmp/f110/audio}"; LIB=/mnt/project-files/scenario/sfx-bibliothek
mkdir -p "$W/dl" "$W/music" "$W/sfx"
python3 "$HERE/takes.py" fetch "$W" || echo "WARNING: takes missing (see above): build_vo.py lays them as silent placeholders until they are voiced (takes.py todo -> fal -> takes.py add)"
ids=""
while read -r id u v; do
  [ -n "${id:-}" ] || continue
  [ -s "$W/music/$id.raw.mp3" ] || curl -sS --fail -o "$W/music/$id.raw.mp3" "$u"
  [ -s "$W/music/$id.vocals.wav" ] || curl -sS --fail -o "$W/music/$id.vocals.wav" "$v"
  ids="$ids $id"
done < "$HERE/music_urls.txt"
(cd "$W/music" && python3 "$HERE/strip_vocals.py" $ids)
for f in akzent/shimmer_rings akzent/gust akzent/pages akzent/stamp akzent/bloom; do timeout 120 cp "$LIB/$f.mp3" "$W/sfx/"; done
python3 "$HERE/align_ps.py" "$HERE" "$W/dl"
echo "work dir ready: $W"
