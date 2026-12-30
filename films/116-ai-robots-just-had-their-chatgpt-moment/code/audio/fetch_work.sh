#!/usr/bin/env bash
# Film 116 · restore the work dir (takes, word times, music; the sounds are computed) from the project folder after a fresh container.
set -euo pipefail
W="${1:-/tmp/f116}"; P=/mnt/project-files/scenario/film-116-roboter/audio
mkdir -p "$W/dl" "$W/music"
cp "$P"/dl/vo-t*.mp3 "$P"/dl/vo-t*.json "$W/dl/"
cp "$P"/music/M*.mp3 "$W/music/" 2>/dev/null || echo "music tracks missing in $P/music"
echo "work dir ready: $W"
