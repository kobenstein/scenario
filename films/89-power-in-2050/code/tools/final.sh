#!/usr/bin/env bash
# Film 89 · FINAL assembly: picture + mix + burned subtitles -> master, subtitle check, small HLS preview. Re-runnable.
#   tools/final.sh [PICTURE.mp4]            default picture: $ROOT/f89_picture.mp4 (tools/shards.sh renders it; length = the sound's)
# In:  $AUD/mix.m4a (AAC, the final mix) · $AUD/subtitles.ass (Inter, bottom centre)        AUD default: $ROOT/audio/out
# Out: $ROOT/f89_master.mp4 (x264 crf 18, the mix stream copied) · $ROOT/subcheck_*.jpg (3 stills with speech: 0:10, middle, just before
#      the end screen; the band y > 860 must differ from the raw picture by > 800 px) · $ROOT/preview/ (1280 px, crf 30, maxrate 380k (film.mp4 must stay < 32 MiB, the publish limit per file),
#      AAC 64k, ONE fragmented film.mp4 + byterange playlist index.m3u8.txt + poster.jpg = 3 files for the Vorschau-Raum, as #101/#102)
# Env: ROOT (/home/user/f89build) · AUD · SEG (6, keyframe and part length in s) · POSTER_T (poster time in s, from the picture without
#      subtitles; default 1 = the title frame)
set -euo pipefail
CODE="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
ROOT="${ROOT:-/home/user/f89build}"; AUD="${AUD:-$ROOT/audio/out}"; SEG="${SEG:-6}"; POSTER_T="${POSTER_T:-1}"
PIC="${1:-$ROOT/f89_picture.mp4}"; MASTER="$ROOT/f89_master.mp4"; PREV="$ROOT/preview"; ASS="$AUD/subtitles.ass"
[ -s "$PIC" ] && [ -s "$AUD/mix.m4a" ] && [ -s "$ASS" ] || { echo "missing picture, mix.m4a or subtitles.ass"; exit 1; }
# (1) master: one encode of the picture with the subtitles burned in; the AAC mix is copied
ffmpeg -v error -y -i "$PIC" -i "$AUD/mix.m4a" -map 0:v -map 1:a -vf "ass=$ASS" -c:v libx264 -crf 18 -preset medium -pix_fmt yuv420p \
  -c:a copy -shortest -movflags +faststart "$MASTER"
echo "master: $MASTER ($(ffprobe -v error -show_entries format=duration -of csv=p=0 "$MASTER") s; picture $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$PIC") s; mix $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$AUD/mix.m4a") s)"
# (2) subtitle check (REGELN §14): three times inside spoken cues (0:10, the middle, the last cue before the end screen)
read -r T1 T2 T3 < <(python3 - "$ASS" <<'PY'
import re, sys
ts = lambda s: (lambda h, m, x: int(h) * 3600 + int(m) * 60 + float(x))(*s.split(':'))
cues = [(ts(a), ts(b)) for a, b in re.findall(r'^Dialogue: [^,]*,([^,]+),([^,]+),', open(sys.argv[1], encoding='utf-8').read(), re.M)]
pick = lambda t: min(cues, key=lambda c: 0 if c[0] <= t <= c[1] else min(abs(c[0] - t), abs(c[1] - t)))
mid = (cues[0][0] + cues[-1][1]) / 2
out = [pick(10), pick(mid), cues[-1]]
print(' '.join(f'{min(max((a + b) / 2, a + .35), b - .2):.2f}' for a, b in out))
PY
)
python3 "$CODE/tools/subcheck.py" "$PIC" "$MASTER" "$ROOT" "$T1" "$T2" "$T3"
# (3) preview for the review room: HLS fmp4, keyframes exactly every SEG s so every part has the same length
rm -rf "${PREV:?}"; mkdir -p "$PREV"
ffmpeg -v error -y -i "$MASTER" -map 0:v -map 0:a -vf "scale=1280:-2" -c:v libx264 -preset medium -crf 30 -maxrate 380k -bufsize 760k \
  -pix_fmt yuv420p -force_key_frames "expr:gte(t,n_forced*$SEG)" -sc_threshold 0 -c:a aac -b:a 64k -ac 2 \
  -f hls -hls_time "$SEG" -hls_playlist_type vod -hls_segment_type fmp4 -hls_flags single_file \
  -hls_segment_filename "$PREV/film.mp4" "$PREV/index.m3u8"
mv "$PREV/index.m3u8" "$PREV/index.m3u8.txt"
ffmpeg -v error -y -ss "$POSTER_T" -i "$PIC" -frames:v 1 -vf "scale=1280:-2" -q:v 3 "$PREV/poster.jpg"
echo "preview: $PREV (film.mp4 $(du -h "$PREV/film.mp4" | cut -f1), $(grep -c EXTINF "$PREV/index.m3u8.txt") parts of $SEG s)"
[ "$(stat -L -c%s "$PREV/film.mp4")" -lt 33554432 ] || echo "WARNING: film.mp4 >= 32 MiB, too big for one publish_files call: raise crf or lower maxrate"
