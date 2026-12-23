#!/usr/bin/env bash
# Film 105 · FINAL assembly: picture + mix + burned subtitles -> master, subtitle check (REGELN §14.4), small preview (template: film 102).
#   bash tools/final.sh [PICTURE.mp4]          default picture: /tmp/claude-0/f105/picture.mp4 (tools/shards.sh renders it; length = the sound's)
# In:  $AUD/mix.m4a (AAC, the final mix) · $AUD/subtitles.ass (Inter, bottom centre)            AUD default: /tmp/claude-0/f105/audio/out
# Out: $OUT/master.mp4 (1920x1080 30 fps, x264 crf 18, the mix stream copied, faststart) · $OUT/subcheck_*.jpg (3 stills with speech: 0:10,
#      the middle, the last cue before the end screen; the band y > 860 must differ from the raw picture by > 800 px) ·
#      $OUT/preview/film.mp4 (ONE file: 1280 px, crf 28, maxrate 680k, AAC 64k, faststart) + $OUT/preview/poster.jpg
# Env: ROOT (/tmp/claude-0/f105) · AUD · OUT ($ROOT/out) · POSTER_T (poster time in s, from the picture without subtitles; default 3.47 =
#      the first picture with its thesis HINTON: AI WILL BREAK THE BANKS)
set -euo pipefail
CODE="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
ROOT="${ROOT:-/tmp/claude-0/f105}"; AUD="${AUD:-$ROOT/audio/out}"; OUT="${OUT:-$ROOT/out}"; POSTER_T="${POSTER_T:-3.47}"
PIC="${1:-$ROOT/picture.mp4}"; MASTER="$OUT/master.mp4"; PREV="$OUT/preview"; ASS="$AUD/subtitles.ass"
[ -s "$PIC" ] && [ -s "$AUD/mix.m4a" ] && [ -s "$ASS" ] || { echo "missing picture ($PIC), mix.m4a or subtitles.ass in $AUD"; exit 1; }
mkdir -p "$OUT" "$PREV"
dur() { ffprobe -v error -show_entries format=duration -of csv=p=0 "$1"; }
# (1) master: one encode of the picture with the subtitles burned in; the AAC mix is copied
ffmpeg -v error -y -i "$PIC" -i "$AUD/mix.m4a" -map 0:v -map 1:a -vf "ass=$ASS" -c:v libx264 -crf 18 -preset medium -pix_fmt yuv420p \
  -r 30 -c:a copy -shortest -movflags +faststart "$MASTER"
echo "master: $MASTER ($(dur "$MASTER") s; picture $(dur "$PIC") s; mix $(dur "$AUD/mix.m4a") s)"
# (2) subtitle check (REGELN §14.4): three times inside spoken cues (0:10, the middle, the last cue before the end screen)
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
python3 "$CODE/tools/subcheck.py" "$PIC" "$MASTER" "$OUT" "$T1" "$T2" "$T3"
# (3) preview: ONE small mp4 for the review (1280 px, crf 28, maxrate 680k, AAC 64k stereo, moov atom first)
ffmpeg -v error -y -i "$MASTER" -map 0:v -map 0:a -vf "scale=1280:-2" -c:v libx264 -preset medium -crf 28 -maxrate 680k -bufsize 1360k \
  -pix_fmt yuv420p -c:a aac -b:a 64k -ac 2 -movflags +faststart "$PREV/film.mp4"
ffmpeg -v error -y -ss "$POSTER_T" -i "$PIC" -frames:v 1 -vf "scale=1280:-2" -q:v 3 "$PREV/poster.jpg"
echo "preview: $PREV/film.mp4 ($(dur "$PREV/film.mp4") s, $(du -h "$PREV/film.mp4" | cut -f1)) · poster $PREV/poster.jpg"
