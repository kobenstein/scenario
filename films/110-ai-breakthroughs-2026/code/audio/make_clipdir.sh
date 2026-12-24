#!/usr/bin/env bash
# Film 110 · builds the CLIPDIR for `bash rerun.sh CLIPDIR` and `python3 tools/clipframes.py CLIPDIR` in a fresh container:
# the 8 interview clips (download windows dl_from..dl_to of clips.json, 1920x1080, checked by ear 24.12.2026), each checked against its sha256,
# plus C6.mov (clips_cfg.json C6 'edit'): two pieces of C6.mp4 cut on frames, picture and sound together,
#   1.006-1.882 s (Mary, up to the source's own cut to the laptop) + 3.884-7.971 s (the laptop with her decoded sentence, the chip voice).
# The clips are private (this repo is public): their addresses live only in the project folder, one line per clip: ID URL SHA256.
#   bash make_clipdir.sh [DIR=/tmp/f110/v4/clipsrc]      other list: F110_CLIPLIST=/path/clip-links.txt
set -euo pipefail
D="${1:-/tmp/f110/v4/clipsrc}"
LIST="${F110_CLIPLIST:-/mnt/project-files/scenario/film-110-ai-breakthroughs/clip-links.txt}"
[ -s "$LIST" ] || { echo "clip list missing: $LIST" >&2; exit 1; }
mkdir -p "$D"; cd "$D"
while read -r id url sha; do
  [ -n "$id" ] || continue
  [ -s "$id.mp4" ] || curl -sSfL -o "$id.mp4" "$url"
  echo "$sha  $id.mp4" | sha256sum -c --quiet
done < "$LIST"
ffmpeg -nostdin -v error -y -i C6.mp4 -filter_complex "[0:v]trim=start=1.000:end=1.870,setpts=PTS-STARTPTS[v0];[0:v]trim=start=3.880:end=7.960,setpts=PTS-STARTPTS[v1];[0:a]atrim=start=1.001:end=1.877,asetpts=PTS-STARTPTS[a0];[0:a]atrim=start=3.879:end=7.9665,asetpts=PTS-STARTPTS[a1];[v0][a0][v1][a1]concat=n=2:v=1:a=1[v][a]" \
  -map '[v]' -map '[a]' -r 24000/1001 -c:v libx264 -crf 10 -preset slow -pix_fmt yuv420p -c:a pcm_s16le C6.mov
echo "CLIPDIR $D: $(ls "$D" | tr '\n' ' ')"
