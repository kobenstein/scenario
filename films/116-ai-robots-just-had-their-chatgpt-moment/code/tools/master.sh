#!/usr/bin/env bash
# Delivery master in one pass: render all shards at delivery settings with the subtitles burned in (REGELN §14.4),
# concat, mux the mix. Usage: tools/master.sh OUT.mp4   (env: AUDIO=dir with mix.m4a + subtitles.ass, default the project folder;
# JOBS=4, SHARD=2000, CRF=23, MAXRATE=3200k (keeps 17.5 min under ~450 MB, project folder drops files > ~500 MB), WORK=/tmp/f116v/master)
set -euo pipefail
CODE="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
OUT="$1"; AUDIO="${AUDIO:-/mnt/project-files/scenario/film-116-roboter/audio}"; WORK="${WORK:-/tmp/f116v/master}"
mkdir -p "$WORK"; cp "$AUDIO/subtitles.ass" "$WORK/subtitles.ass"; cp "$AUDIO/mix.m4a" "$WORK/mix.m4a"
export WORK
# v2: 2000-frame shards (was 800): each shard starts with an I-frame after which x264 drops the grain for ~8 frames (near-static in calm.py)
export SHARD="${SHARD:-2000}"
RARGS="--subs $WORK/subtitles.ass --crf ${CRF:-23} --maxrate ${MAXRATE:-3200k} --tune none" "$CODE/tools/shards.sh" "$WORK/video.mp4"
ffmpeg -v error -y -i "$WORK/video.mp4" -i "$WORK/mix.m4a" -map 0:v -map 1:a -c copy -movflags +faststart -shortest "$OUT"
ffprobe -v error -show_entries format=duration,size,bit_rate -of default=nw=1 "$OUT"
