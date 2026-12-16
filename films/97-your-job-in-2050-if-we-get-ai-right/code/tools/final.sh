#!/usr/bin/env bash
# Film 97 · FINAL: real interview clips in -> master out. ONE command, re-runnable (port of film 95's tools/final.sh):
#   tools/final.sh CLIPDIR [OUT.mp4]
#   CLIPDIR = folder with C3.mp4 (Schor) · C1.mp4 (Acemoglu) · C6.mp4 (Crabtree-Ireland) · C5.mp4 (Sandel) (local only, e.g. /tmp/claude-0/f97/clips: never in git, the repo is public).
#             clips_wav.py trims each to its voiced span; the slot takes the clip's own length and everything after it moves (audio/timing.json).
#   CLIPDIR = none -> placeholder master (silent slots C3 6.3 · C1 8.0 · C6 5.3 · C5 9.0 s, placeholder plates; the audio is rebuilt in placeholder mode).
#   OUT default: /tmp/claude-0/f97/out/f97-master.mp4 (with clips) · /tmp/claude-0/f97/out/f97-master-placeholder.mp4 (none)
# Steps: (a) bash audio/rerun.sh CLIPDIR (clip sound -> timing.json/slots.json -> mix -14 LUFS / <= -1 dBTP -> subtitles incl. the clip cues; with all four real
#   clips it copies the finals to /mnt/project-files/scenario/film-97-job-2050/audio/), (b) the clip frames (30 fps, 1920x1080, same trim as the sound)
#   -> $F97CLIPS/<id>/f#####.jpg (scenes/clips97.mjs shows them full frame instead of the placeholder plate), (c) render: only the shards that touch a clip
#   slot (±3 s) or lie behind a timing shift (tools/affected.mjs) are re-rendered when REUSE shards of the same code exist in $WORK, else the whole film,
#   (d) mux mix.wav (AAC 256k) + burn subtitles.ass (x264 crf 18) + checks: 3 frames with speech must show subtitles in the band y > 860; clip share <= 10 %
#   (tools/clip_check.py of the repo root).
# Env: WORK (shards, default /tmp/claude-0/f97/full) · F97W (audio work dir, /tmp/claude-0/f97/audio) · F97CLIPS (frames, /tmp/claude-0/f97/clipframes)
#   · JOBS (parallel renders, 4) · SKIP_AUDIO=1 (reuse the last audio run in $F97W/out) · WINDOWS="62:76 179:200" (TEST: render, mux, burn and check
#   only these windows, each -> $ROOT/out/win-<a>-<b>.mp4; no full render)
# Full film on 4 cores: ~35-40 min.
set -euo pipefail
CODE="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"; REPO="$(cd "$CODE/../../.." && pwd)"
CLIPDIR="${1:?usage: tools/final.sh CLIPDIR|none [OUT.mp4]}"
ROOT=/tmp/claude-0/f97; export F97W=${F97W:-$ROOT/audio}; export WORK=${WORK:-$ROOT/full}; export F97CLIPS=${F97CLIPS:-$ROOT/clipframes}; export JOBS=${JOBS:-4}
if [ "$CLIPDIR" = none ]; then OUTF="${2:-$ROOT/out/f97-master-placeholder.mp4}"; else OUTF="${2:-$ROOT/out/f97-master.mp4}"; fi
mkdir -p "$ROOT/out" "$WORK"; cd "$CODE"
[ "$CLIPDIR" = none ] || [ -d "$CLIPDIR" ] || { echo "no clip dir $CLIPDIR"; exit 1; }
cp "$CODE/audio/timing.json" "$ROOT/timing.prev.json"
# (a) audio
if [ "${SKIP_AUDIO:-0}" != 1 ]; then bash "$CODE/audio/rerun.sh" "$CLIPDIR"; fi
# (b) frames of the real clips (same in/out as the sound: $F97W/clipwav/<id>.json)
rm -rf "$F97CLIPS"; mkdir -p "$F97CLIPS"; got=0
for id in C3 C1 C6 C5; do
  [ "$CLIPDIR" != none ] || break
  j="$F97W/clipwav/$id.json"; [ -f "$j" ] || { echo "$id: no real clip -> placeholder plate"; continue; }
  read -r file a b < <(python3 -c "import json;d=json.load(open('$j'));print(d['file'],d['file_in_s'],d['file_out_s'])")
  src="$CLIPDIR/$file"; [ -f "$src" ] || src=$(ls "$CLIPDIR"/${id}.* "$CLIPDIR"/${id}[-_]*.mp4 2>/dev/null | grep -v wide | head -1)
  mkdir -p "$F97CLIPS/$id"
  IFS=x read -r vw vh < <(ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=s=x:p=0 "$src")
  if [ "$vh" -gt "$vw" ]; then   # a vertical source (C1): frames at their own size + a tiny blurred copy b#####.jpg; scenes/clips97.mjs PIC.crop picks the part shown (above its burned-in captions) and lays it on the night ground over that soft fill
    ffmpeg -v error -y -ss "$a" -t "$(python3 -c "print($b-$a)")" -i "$src" -an -filter_complex "[0:v]fps=30,split[p][f];[f]scale=108:192,gblur=sigma=3[fo]" -map "[p]" -q:v 2 "$F97CLIPS/$id/f%05d.jpg" -map "[fo]" -q:v 3 "$F97CLIPS/$id/b%05d.jpg"
  else
    ffmpeg -v error -y -ss "$a" -t "$(python3 -c "print($b-$a)")" -i "$src" -an -vf "fps=30,scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080" -q:v 2 "$F97CLIPS/$id/f%05d.jpg"
  fi
  echo "$id frames: $(ls "$F97CLIPS/$id" | grep -c "^f") (slot $(python3 -c "import json;print([c['dur'] for c in json.load(open('$CODE/audio/timing.json'))['slots'] if c['id']=='$id'][0])") s)"; got=1
done
ASS="$F97W/out/subtitles.ass"; AUDIO="$F97W/out/mix.wav"; AC=(-c:a aac -b:a 256k -ar 48000)
[ -f "$ASS" ] && [ -f "$AUDIO" ] || { echo "no audio run in $F97W/out (run without SKIP_AUDIO)"; exit 1; }
# subtitle check (REGELN §14.4): 3 frames with speech must show burned-in text in the band y > 860 (compared with the unsubtitled picture)
subcheck() {   # subcheck RAW MASTER OFFSET_S [WINDOW_A WINDOW_B]
python3 - "$1" "$2" "$ASS" "$ROOT/out" "$3" "${4:-0}" "${5:-1e9}" <<'PY'
import re, subprocess, sys
import numpy as np
raw, mst, ass, od, off, wa, wb = sys.argv[1:8]; off, wa, wb = float(off), float(wa), float(wb)
ts = lambda s: (lambda h, m, x: int(h) * 3600 + int(m) * 60 + float(x))(*s.split(':'))
cues = [(ts(m[0]), ts(m[1])) for m in re.findall(r'^Dialogue: [^,]*,([^,]+),([^,]+),[^,]*,[^,]*,[^,]*,[^,]*,([^,]*),', open(ass, encoding='utf-8').read(), re.M) if int(m[2] or 0) == 0]   # lifted cues (MarginV > 0: above a clip's own lower third, C5) sit above the band on purpose
cues = [c for c in cues if c[1] - c[0] > 1.2 and c[0] >= wa and c[1] <= wb]
if len(cues) < 3: print('subtitle check: fewer than 3 cues in the window'); sys.exit(0 if cues else 1)
picks = [cues[len(cues) // 20], cues[len(cues) // 2], cues[-3]] if len(cues) > 20 else [cues[0], cues[len(cues) // 2], cues[-1]]
def band(f, t):
    b = subprocess.check_output(['ffmpeg', '-v', 'error', '-ss', f'{t:.2f}', '-i', f, '-frames:v', '1', '-vf', 'scale=1920:1080,format=gray', '-f', 'rawvideo', '-'])
    return np.frombuffer(b, np.uint8).reshape(1080, 1920)[860:1080].astype(float)
ok = True
for i, (a, b) in enumerate(picks):
    t = (a + b) / 2 - off; d = np.abs(band(mst, t) - band(raw, t)); n = int((d > 60).sum())
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{t:.2f}', '-i', mst, '-frames:v', '1', '-q:v', '3', f'{od}/subcheck_{int(off)}_{i + 1}.jpg'])
    print(f'subtitle check film t={t + off:.1f}s: {n} px changed in the band y>860 -> {"BURNED IN" if n > 800 else "MISSING"}'); ok &= n > 800
print('SUBTITLES OK (3/3)' if ok else 'SUBTITLES MISSING: do not upload'); sys.exit(0 if ok else 1)
PY
}
clipcheck() { python3 "$REPO/tools/clip_check.py" "$CODE/audio/clips.json" "$CODE/audio/timing.json"; }
# ---- TEST mode: only some windows
if [ -n "${WINDOWS:-}" ]; then
  rc=0
  for w in $WINDOWS; do
    a=${w%:*}; b=${w#*:}; raw="$ROOT/out/win-$a-$b.raw.mp4"; out="$ROOT/out/win-$a-$b.mp4"
    node --expose-gc render.mjs --out "$raw" --from "$a" --to "$b" | tail -1
    ffmpeg -v error -y -i "$raw" -ss "$a" -t "$(python3 -c "print($b-$a)")" -i "$AUDIO" -map 0:v -map 1:a -vf "setpts=PTS+$a/TB,ass=$ASS,setpts=PTS-STARTPTS" -c:v libx264 -crf 18 -preset medium -pix_fmt yuv420p "${AC[@]}" -shortest "$out"
    echo "window $out ($(ffprobe -v error -show_entries format=duration -of csv=p=0 "$out") s)"
    subcheck "$raw" "$out" "$a" "$a" "$b" || rc=1
  done
  clipcheck || rc=1; exit $rc
fi
# (c) render (re-render only what changed when shards of the same code exist and REUSE=1)
if [ "${REUSE:-0}" = 1 ] && ls "$WORK"/s*.mp4 >/dev/null 2>&1; then
  if [ $got = 1 ] || ! cmp -s "$ROOT/timing.prev.json" "$CODE/audio/timing.json"; then
    for i in $(node tools/affected.mjs "$ROOT/timing.prev.json" "$CODE/audio/timing.json"); do rm -f "$WORK/s$(printf %03d "$i").mp4"; done
  fi
fi
tools/shards.sh "$ROOT/out/video-full.mp4"
# (d) mux + burn subtitles (one encode: the picture is re-encoded once with the subs)
ffmpeg -v error -y -i "$ROOT/out/video-full.mp4" -i "$AUDIO" -map 0:v -map 1:a -vf "ass=$ASS" -c:v libx264 -crf 18 -preset medium -pix_fmt yuv420p "${AC[@]}" -shortest -movflags +faststart "$OUTF"
echo "master: $OUTF ($(ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUTF") s; timing $(python3 -c "import json;print(json.load(open('$CODE/audio/timing.json'))['duration'])") s)"
rc=0; subcheck "$ROOT/out/video-full.mp4" "$OUTF" 0 || rc=1; clipcheck || rc=1
python3 -c "import json;T=json.load(open('$CODE/audio/timing.json'));[print('MID-ROLL',i+1,m['studio_time'],m['studio_tc']) for i,m in enumerate(T['midrolls'])];[print('CLIP',c['id'],c['start'],c['end'],'PLACEHOLDER' if c['placeholder'] else 'real') for c in T['slots']]"
exit $rc
