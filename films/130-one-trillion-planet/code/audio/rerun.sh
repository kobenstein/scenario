#!/usr/bin/env bash
# Film 130 · ONE command to rebuild the audio (template: film 105 rerun.sh).
#   bash rerun.sh [CLIPDIR]   CLIPDIR = Ordner mit C1.mp4 … (nicht im Repo, privates Repo uebergabe/130/clips); ohne Clips stille Platzhalter
#   F130OUT=/mnt/project-files/scenario/film-130/audio-out bash rerun.sh …   also copies the finals there (no deletes).
# cut clip sound (clips_wav.py) -> timeline (build_vo.py -> timing.json, slots.json, vo_master.wav, vo_only.wav) -> clip subtitle cues (clips_json.py -> clips.json)
# -> mix to -14 LUFS / <= -1 dBTP (mix.py) -> subtitles (subs.py) -> finals in $W/out. Takes ~3 min. Needs ffmpeg, python3 + numpy + pocketsphinx.
# A fresh container: fetch_work.sh runs first (Stimme und Musik aus dem privaten Repo; Geräusche rechnet sfx.py).
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CLIPS="${1:-none}"
W=${F130W:-/tmp/f130/audio}
PY=${PY:-python3}
if [ ! -f "$W/dl/vo-t48.json" ] || [ ! -f "$W/music/M7.mp3" ]; then bash "$HERE/fetch_work.sh" "$W"; fi
rm -rf "$W/clipwav"; mkdir -p "$W/clipwav" "$W/out"
if [ "$CLIPS" != none ] && [ -d "$CLIPS" ]; then $PY "$HERE/clips_wav.py" "$W/clipwav" "$CLIPS"; else echo "no clips dir ($CLIPS): PLACEHOLDER = silent clip slots of the estimated length"; fi
$PY "$HERE/build_vo.py" "$HERE" "$W" "$W/clipwav"
$PY "$HERE/clips_json.py" "$HERE" "$W/clipwav"
(cd "$HERE/.." && $PY ../../../bausatz/shotliste.py)   # neue Zeiten auch ins Bild: data/rows.json. Ohne das kommen alle Bilder um die Clip-Längen verschoben (31.12.)
$PY "$HERE/mix.py" "$HERE" "$W"
$PY "$HERE/subs.py" "$HERE" "$W/out"; cp "$W/out/subtitles.ass" "$W/out/untertitel.ass"
cp "$W/mix.wav" "$W/mix.m4a" "$W/vo_master.wav" "$W/out/"; ffmpeg -v error -y -i "$W/vo_master.wav" -c:a pcm_s16le "$W/out/vo.wav"; ffmpeg -v error -y -i "$W/vo_master.wav" -c:a aac -b:a 192k "$W/out/vo.m4a"
cp "$HERE/timing.json" "$HERE/slots.json" "$HERE/clips.json" "$W/out/"
if [ -n "${F130OUT:-}" ]; then
  mkdir -p "$F130OUT" && for f in "$W"/out/*; do timeout 300 cp "$f" "$F130OUT/" || echo "COPY FAILED: $f -> $F130OUT (nothing deleted)"; done
fi
echo "done -> $W/out"
