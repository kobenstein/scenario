#!/usr/bin/env bash
# Film 132 · die ganze Tonspur in einem Zug (Vorlage: Film 130). Vorher einmal fetch_work.sh.
#   bash rerun.sh        F132W = Arbeitsordner (Standard /tmp/f132/audio): dl/ Aufnahmen, clips/ Ausschnitte, music/ Musik
# Clipton schneiden (clips_wav.py) -> Zeitleiste (build_vo.py: timing.json, slots.json, vo_master.wav, vo_only.wav) -> Clip-Untertitel (clips_json.py: clips.json)
# -> Untertitel (subs.py). Mix und Geräusche: mix_film.py.
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"; W="${F132W:-/tmp/f132/audio}"
mkdir -p "$W/clipwav" "$W/out"
python3 "$HERE/make_segments.py" > /dev/null
python3 "$HERE/clips_wav.py" "$W/clipwav" "$W/clips"
python3 "$HERE/build_vo.py" "$HERE" "$W" "$W/clipwav"
python3 "$HERE/clips_json.py" "$HERE" "$W/clipwav"
[ -f "$HERE/subs.py" ] && python3 "$HERE/subs.py" "$HERE" "$W/out" || true
echo "fertig -> $W"
