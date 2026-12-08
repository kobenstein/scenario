# audio/ (owned by the audio agent)
Only the audio agent writes here (`timing.json` = real VO word timing, mix, subtitles). film.mjs reads `audio/timing.json` as soon as it
exists; until then `data/provisional_timing.json` (tools/provisional_timing.py). Picture builders never touch this folder.
