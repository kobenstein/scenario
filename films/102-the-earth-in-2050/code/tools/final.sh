#!/usr/bin/env bash
# Film 102 · FINAL assembly: picture + mix + burned subtitles -> master, subtitle check, preview for the review room. Re-runnable.
#   tools/final.sh [PICTURE.mp4]            default picture: $ROOT/f102_picture.mp4 (tools/shards.sh renders it; length = the sound's)
# In:  $AUD/mix.m4a (AAC, the final mix) · $AUD/subtitles.ass (Inter, bottom centre)        AUD default: $ROOT/audio/out
# Out: $MASTER (x264 crf 18, the mix stream copied) · $SUBDIR/subcheck_*.jpg: 3 stills with speech (0:10, middle, just before the end
#      screen) + 1 still inside every real interview clip (its O-Ton cue running, lower third fully in; timing.json clips of kind
#      'clip'); the band y > 860 must differ from the raw picture by > 800 px at each · $PREV/ in the review room's format (16.12.2026,
#      as film #101): ONE fragmented film.mp4 (1280 px, crf 28, maxrate 680k, AAC 64k, keyframes every SEG s) + the byte-range HLS
#      playlist index.m3u8.txt (#EXT-X-MAP / #EXT-X-BYTERANGE into film.mp4) + poster.jpg; the playlist is decoded once with ffmpeg.
# Env: ROOT (/tmp/claude-0/f102) · AUD · MASTER ($ROOT/f102_master.mp4) · PREV ($ROOT/preview) · SUBDIR ($ROOT) · SEG (6)
#      POSTER_T (poster time in s, taken from the picture without subtitles; default 1 = the title frame) · TIMING (audio/timing.json)
set -euo pipefail
CODE="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
ROOT="${ROOT:-/tmp/claude-0/f102}"; AUD="${AUD:-$ROOT/audio/out}"; SEG="${SEG:-6}"; POSTER_T="${POSTER_T:-1}"
PIC="${1:-$ROOT/f102_picture.mp4}"; MASTER="${MASTER:-$ROOT/f102_master.mp4}"; PREV="${PREV:-$ROOT/preview}"; SUBDIR="${SUBDIR:-$ROOT}"
ASS="$AUD/subtitles.ass"; TIMING="${TIMING:-$CODE/audio/timing.json}"
[ -s "$PIC" ] && [ -s "$AUD/mix.m4a" ] && [ -s "$ASS" ] || { echo "missing picture, mix.m4a or subtitles.ass"; exit 1; }
# (1) master: one encode of the picture with the subtitles burned in; the AAC mix is copied
ffmpeg -v error -y -i "$PIC" -i "$AUD/mix.m4a" -map 0:v -map 1:a -vf "ass=$ASS" -c:v libx264 -crf 18 -preset medium -pix_fmt yuv420p \
  -c:a copy -shortest -movflags +faststart "$MASTER"
echo "master: $MASTER ($(ffprobe -v error -show_entries format=duration -of csv=p=0 "$MASTER") s; picture $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$PIC") s; mix $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$AUD/mix.m4a") s)"
# (2) subtitle check (REGELN §14.4): three times inside spoken cues (0:10, the middle, the last cue before the end screen) + one time in
#     every real clip: the cue running 3.5 s after the slot start (the lower third is fully in from slot start + 2.0 s)
read -r -a TS < <(python3 - "$ASS" "$TIMING" <<'PY'
import json, re, sys
ts = lambda s: (lambda h, m, x: int(h) * 3600 + int(m) * 60 + float(x))(*s.split(':'))
cues = [(ts(a), ts(b)) for a, b in re.findall(r'^Dialogue: [^,]*,([^,]+),([^,]+),', open(sys.argv[1], encoding='utf-8').read(), re.M)]
pick = lambda t: min(cues, key=lambda c: 0 if c[0] <= t <= c[1] else min(abs(c[0] - t), abs(c[1] - t)))
mid = (cues[0][0] + cues[-1][1]) / 2
out = [pick(10), pick(mid), cues[-1]]
try: clips = [c for c in json.load(open(sys.argv[2], encoding='utf-8')).get('clips', []) if c.get('kind') == 'clip']
except Exception: clips = []
out += [pick(c['start'] + 3.5) for c in clips]
print(' '.join(f'{min(max((a + b) / 2, a + .35), b - .2):.2f}' for a, b in out))
PY
)
mkdir -p "$SUBDIR"; rm -f "$SUBDIR"/subcheck_*.jpg
python3 "$CODE/tools/subcheck.py" "$PIC" "$MASTER" "$SUBDIR" "${TS[@]}"
# (3) preview for the review room: one fragmented MP4 + byte-range HLS playlist (ffmpeg hls single_file), keyframes exactly every SEG s
rm -rf "${PREV:?}"; mkdir -p "$PREV"
ffmpeg -v error -y -i "$MASTER" -map 0:v -map 0:a -vf "scale=1280:-2" -c:v libx264 -preset medium -crf 28 -maxrate 680k -bufsize 1360k \
  -pix_fmt yuv420p -force_key_frames "expr:gte(t,n_forced*$SEG)" -sc_threshold 0 -c:a aac -b:a 64k -ac 2 \
  -f hls -hls_time "$SEG" -hls_playlist_type vod -hls_segment_type fmp4 -hls_flags single_file \
  -hls_segment_filename "$PREV/film.mp4" "$PREV/index.m3u8"
mv "$PREV/index.m3u8" "$PREV/index.m3u8.txt"
ffmpeg -v error -y -ss "$POSTER_T" -i "$PIC" -frames:v 1 -vf "scale=1280:-2" -q:v 3 "$PREV/poster.jpg"
# the playlist must decode as the player reads it (byte ranges into film.mp4): probe + full decode through a temporary .m3u8 copy
cp "$PREV/index.m3u8.txt" "$PREV/_check.m3u8"
PD=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$PREV/_check.m3u8")
if ffmpeg -v error -xerror -i "$PREV/_check.m3u8" -f null -; then rm -f "$PREV/_check.m3u8"; echo "playlist decodes: $PD s ($(grep -c '^#EXT-X-BYTERANGE' "$PREV/index.m3u8.txt") byte ranges)"
else rm -f "$PREV/_check.m3u8"; echo "PLAYLIST DOES NOT DECODE"; exit 1; fi
echo "preview: $PREV (film.mp4 $(du -h "$PREV/film.mp4" | cut -f1), index.m3u8.txt $(du -h "$PREV/index.m3u8.txt" | cut -f1), poster.jpg $(du -h "$PREV/poster.jpg" | cut -f1))"
