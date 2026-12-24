#!/usr/bin/env bash
# Film 110, voice V4 · fetches the interview clips into one folder, so that clips.py can cut their sound.
#
# The recordings are private and this repository is public: the addresses stand only in the project folder, one line per clip, "ID URL SHA256".
# Only the clips that clips.json names are loaded, and every file is checked against its sum. C6 is made of two pieces of its recording, cut on
# frames, picture and sound together: Mary up to the source's own cut to the laptop, then the laptop with her decoded sentence.
#
# usage: make_clipdir.sh [DIR]        default /tmp/f110/v4/clipsrc · another list: F110_CLIPLIST=/path/clip-links.txt
set -euo pipefail

here="$(cd "$(dirname "$0")" && pwd)"
dir="${1:-/tmp/f110/v4/clipsrc}"
list="${F110_CLIPLIST:-/mnt/project-files/scenario/film-110-ai-breakthroughs/clip-links.txt}"
[ -s "$list" ] || { echo "the private list of clips is missing: $list" >&2; exit 1; }
mkdir -p "$dir"

ids="$(python3 -c 'import json, sys; print(*(clip["id"] for clip in json.load(open(sys.argv[1], encoding="utf-8"))["clips"]))' "$here/clips.json")"
for id in $ids; do
  read -r url sum < <(awk -v id="$id" '$1 == id { print $2, $3 }' "$list") || { echo "$id is not in $list" >&2; exit 1; }
  [ -s "$dir/$id.mp4" ] || curl -sSfL --retry 3 -o "$dir/$id.mp4" "$url"
  echo "$sum  $dir/$id.mp4" | sha256sum -c --quiet
done

ffmpeg -nostdin -v error -y -i "$dir/C6.mp4" -filter_complex "
  [0:v]trim=1.000:1.870,setpts=PTS-STARTPTS[mary]; [0:a]atrim=1.001:1.877,asetpts=PTS-STARTPTS[mary_sound];
  [0:v]trim=3.880:7.960,setpts=PTS-STARTPTS[laptop]; [0:a]atrim=3.879:7.9665,asetpts=PTS-STARTPTS[voice];
  [mary][mary_sound][laptop][voice]concat=n=2:v=1:a=1[v][a]" \
  -map '[v]' -map '[a]' -r 24000/1001 -c:v libx264 -crf 10 -preset slow -pix_fmt yuv420p -c:a pcm_s16le "$dir/C6.mov"
echo "$dir: $(cd "$dir" && echo *)"
