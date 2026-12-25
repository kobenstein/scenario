#!/usr/bin/env bash
# Film 111 · clips -> timeline -> mix -> subtitles, after a change to takes, clips or pauses.
# usage: rerun.sh <work_dir> <clips_dir>
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd)
mkdir -p "$1/clipwav" "$1/out"
python3 "$here/clips_wav.py" "$1/clipwav" "$2"
python3 "$here/timeline.py" "$1"
python3 "$here/mix.py" "$1"
python3 "$here/subs.py" "$1/out"
