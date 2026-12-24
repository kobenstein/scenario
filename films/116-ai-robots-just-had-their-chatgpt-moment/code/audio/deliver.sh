#!/usr/bin/env bash
# Film 116 · copy the audio package to the project folder (network mount: re-read after ~10 s).
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"; W=${F116W:-/tmp/f116}; P=/mnt/project-files/scenario/film-116-roboter/audio
mkdir -p "$P/dl" "$P/music"
cp "$W"/dl/vo-t*.mp3 "$W"/dl/vo-t*.json "$P/dl/"
cp "$HERE"/{segments.json,timing.json,slots.json,clips.json,clips_cfg.json,sound_plan.json,subtitles.srt,subtitles.ass} "$P/"
cp "$HERE"/music/cues.json "$HERE"/music/prompts.json "$P/music/"; cp "$W"/music/M?.mp3 "$P/music/"
cp "$W/fal_urls.txt" "$P/"
ffmpeg -v error -y -i "$W/vo_only.wav" -c:a aac -b:a 160k "$P/vo_only.m4a"
ffmpeg -v error -y -i "$W/vo_master.wav" -c:a aac -b:a 160k "$P/vo_master.m4a"
cp "$W/mix.m4a" "$P/mix.m4a"
echo delivered to "$P"
