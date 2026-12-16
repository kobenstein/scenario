#!/usr/bin/env bash
# Film 100 · ONE command to rebuild the audio with the real interview clips (or with silent placeholders):
#   bash rerun.sh CLIPDIR      CLIPDIR = the clips folder of branch f100-clips (films/100-the-day-poverty-ends/clips/, cut info in clips-100.md -> clips_cfg.json):
#                              C1 Lawson · C3 Rajan · C4 Mottley are real clips (clips_cfg 'file' = the *-wide.mp4 with in/out);
#                              C2 Blumenstock is a real AUDIO-ONLY clip since 16.12.2026 (clips_cfg 'audio_only': C2-wide.wav from The Borgen Project Podcast;
#                              no footage, the picture is a speaker shot). Until 15.12. C2 was a QUOTE CARD (clips_cfg 'card': true, narrator take t13).
#   bash rerun.sh none         placeholder mode: silent slots C1 · C2 · C3 · C4, length = quote words / 2.6 + 0.3 s (build_vo.py CLIP_DUR)
#   QUOTE_CARDS=1 bash rerun.sh none   old fallback: the narrator voices all four quote cards as plain VO takes (t05 t13 t18 t24; t05/t18/t24 still say the
#                              pre-clip fallback wording, and there are no clip slots, so film.mjs cannot anchor rows C1-C4: not for the picture)
# cut clip sound (clips_wav.py: auto trim to the voiced span, the slot takes the clip's own length) -> timeline (build_vo.py -> timing.json, slots.json,
# vo_master.wav; everything after a slot moves: mid-rolls, subscribe calls, course line, end screen) -> clip subtitle cues (clips_json.py -> clips.json; aligned
# on the real cut) -> mix to -14 LUFS / <= -1 dBTP (mix.py) -> subtitles (subs.py, incl. the clip cues) -> finals in $W/out.
# The finals always land in $W/out. Delivery copy is opt-in (15.12.2026: /mnt/project-files was full, and tools/final.sh calls this script):
#   F100OUT=/mnt/project-files/scenario/film-100-armut-endet/audio bash rerun.sh CLIPDIR   copies them there, but ONLY when every slot that is not a
#   quote card holds a real clip (F100OUT_FORCE=1 copies anyway).
# Takes ~3 min. Needs: ffmpeg, python3 with numpy + pocketsphinx (pip install pocketsphinx).
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CLIPS="${1:-none}"
W=${F100W:-/tmp/claude-0/f100/audio}
OUT=${F100OUT:-}   # empty = no delivery copy (see above)
PY=${PY:-python3}
if [ ! -d "$W/dl" ] || [ ! -f "$W/music/M0.mp3" ]; then bash "$HERE/fetch_work.sh" "$W"; fi
# spliced takes (splices.json: t14 = the new first sentence of t14.v2 + the approved rest of t14.v1, 16.12.2026), rebuilt and re-aligned on every run
sp=$($PY "$HERE/splice_takes.py" "$HERE" "$W/dl"); if [ -n "$sp" ]; then $PY "$HERE/align_ps.py" "$HERE" "$W/dl" $sp; fi
rm -rf "$W/clipwav"; mkdir -p "$W/clipwav" "$W/out"
if [ "$CLIPS" != none ] && [ -d "$CLIPS" ]; then $PY "$HERE/clips_wav.py" "$W/clipwav" "$CLIPS"; else echo "no clips dir ($CLIPS): C1-C4 stay silent placeholders"; fi
[ "${QUOTE_CARDS:-0}" = 1 ] && echo "QUOTE_CARDS=1: narrator quote cards instead of clip slots"
$PY "$HERE/build_vo.py" "$HERE" "$W" "$W/clipwav"
$PY "$HERE/clips_json.py" "$HERE" "$W/clipwav"
$PY "$HERE/mix.py" "$HERE" "$W"
$PY "$HERE/subs.py" "$HERE" "$W/out"
cp "$W/mix.wav" "$W/mix.m4a" "$W/out/"; ffmpeg -v error -y -i "$W/vo_master.wav" -c:a aac -b:a 192k "$W/out/vo.m4a"
cp "$W/out/subtitles.srt" "$W/out/f100.srt"
cp "$HERE/timing.json" "$HERE/slots.json" "$HERE/clips.json" "$W/out/"
need=$($PY -c "import json;print(sum(1 for k, c in json.load(open('$HERE/clips_cfg.json')).items() if k.startswith('C') and not c.get('card')))")
real=$(find "$W/clipwav" -maxdepth 1 -name "C[1-4].json" | wc -l)   # clips_wav.py writes <id>.json for real clips only (a quote card has a wav, no json)
if [ -z "$OUT" ]; then echo "F100OUT not set: finals stay in $W/out ($real/$need real clips)"
elif [ "$real" = "$need" ] || [ "${F100OUT_FORCE:-0}" = 1 ]; then
  if timeout 30 mkdir -p "$OUT" 2>/dev/null && timeout 300 cp "$W/out/mix.wav" "$W/out/mix.m4a" "$W/out/vo.m4a" "$W/out/subtitles.ass" "$W/out/subtitles.srt" "$W/out/f100.srt" "$HERE/timing.json" "$HERE/slots.json" "$HERE/clips.json" "$OUT/"; then
    echo "finals copied to $OUT"
  else echo "copy to $OUT failed (mount full or missing?)"; fi
else echo "placeholder run ($real/$need real clips): finals NOT copied to $OUT"; fi
echo "done -> $W/out"
