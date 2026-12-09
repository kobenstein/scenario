# Film 87 · audio (VO, music, SFX, mix, subtitles)

"Why AI Is Creating a K-Shaped Society" · ported from the #88 workflow (`films/88-when-ai-breaks-encryption/code/audio`).
Rules: REGELN §5.4, §14; voice: `/mnt/project-files/scenario/stimme/STANDARD-STIMME.md`.

## What the build agents need

| what | where |
|---|---|
| word/sentence timing, chapters, clip slots, mid-rolls, end screen | `timing.json` (this dir) |
| slots only (clips, mid-rolls, CTAs, end screen) | `slots.json` (this dir) |
| final mix (−14 LUFS, TP ≤ −1 dBTP) | `/tmp/claude-0/f87/audio/mix.wav`, `mix.m4a` (work dir, rebuild with `rerun.sh`) |
| VO + clip slots only (no music) | `/tmp/claude-0/f87/audio/vo_master.wav` |
| subtitles (§14.4: Inter, FontSize 19 on 384×288, Outline 1.4, MarginV 20, ≤ 34 chars/line) | `/tmp/claude-0/f87/audio/out/subtitles.ass`, `subtitles.srt` |
| preview for listening (mp3 128k, placeholder clips) | `/mnt/project-files/hoerfassungen/87-why-ai-k-shaped-society-elevenlabs-v1.mp3` |

Work files (wav/mp3/m4a) live only in `/tmp/claude-0/f87/audio/`, never in the repo or on the mount.
In a fresh container `rerun.sh` re-fetches everything from the fal CDN URLs (`fetch_work.sh`).

`timing.json`: `duration`, `sections` (per take: start/end/sec, `cta`), `slots` (clips: start/end/dur, `placeholder`),
`clips`, `midrolls` (`after` take, `question`, `at` = end of the question, `next_start`), `channel_calls`, `end_screen`
(15 s after the last word + 1 s), `words` (every word with `s`/`e`/`sec`, script spelling, e.g. `A.I.`).

## Rerun when the real clips arrive

1. Cut clips go to `/mnt/project-files/scenario/film-87-k-shaped/clips/` as `C1*.mp4`, `C3*.mp4`, `C2*.mp4`, `C5*.mp4`.
2. Optional: set `in`/`out` (seconds inside the file) and the heard wording (`cues` ≤ 34 chars per line, `align`) in `clips_cfg.json`.
3. `bash rerun.sh [clips_dir]` → clip wavs → `build_vo.py` (timeline with the REAL clip lengths, new `timing.json`/`slots.json`)
   → `clips_json.py` → `mix.py` → `subs.py`. About 4 min.
   `F87OUT=<dir> bash rerun.sh` also copies `mix.m4a`, `vo.m4a`, `subtitles.ass`, `f87.srt` and the JSONs to `<dir>`.
4. Every time after a clip change: rebuild the picture from the new `timing.json` (all times after a slot move with it).

Without clips the slots stay silent placeholders: C1 9 s, C3 10 s, C2 10 s, C5 8 s (order in the film: C1, C3, C2, C5).

## Pipeline (first build)

1. `make_segments.py` → `segments.json`: `skript/vo-v4.txt` (authoritative) split into 41 takes `t00`–`t40` + 4 clip slots, chapters
   H A B S C D E F G T, sparse director tags (calm/conversational, curious, thoughtful, warm; never softly/whispers/quietly/hushed), "A.I." spelled.
   `VOICE_FIX` sends only to the voice: `Rachel Schuh` → `Rachel Shoo`, `SK Hynix` → `S.K. Hynix`.
2. Voice: fal `elevenlabs/tts/eleven-v4`, voice `akQnlreIUIoJxrTrosJj`, stability 0.3, similarity_boost 0.75, seed 4301; take URLs in `fal_urls.txt`.
3. Check: `align_ps.py <this dir> <work>/dl` (pocketsphinx forced alignment → `vo-<id>.json`). `check_takes.py` gives false alarms on the letter "K";
   the real check was `fal-ai/wizper` (Whisper v3) on every take: all 41 complete. t23/t24 retaken with seed 4302 for a phrasing check;
   same reading ("The pay stub, you know") → seed-4301 takes kept.
4. `build_vo.py <this dir> <work> <work>/clipwav` → `vo_master.wav`, `vo_only.wav`, `timing.json`, `slots.json`. Gaps between takes, the
   breaths (`BREATH`), longer gaps at chapter seams (`GAP_AFTER`) and the three MID-ROLL pauses (~1.9 s after the question, `MIDROLL`) are set here.
5. Music: Lyria 3.5 (`google/lyria-3.5`), prompts in `music/prompts.json` (mystical, one track per chapter M0–M7), vocals stem removed with
   `fal-ai/demucs` (htdemucs, stems vocals) + `strip_vocals.py`; URLs in `music_urls.txt`; cue points in `music/cues.json`.
6. SFX: `sound_plan.json`, library sounds only (`/mnt/project-files/scenario/sfx-bibliothek`: coin, chime, stamp, shimmer_rings, atmo/dc).
   Hits only in gaps (title line, chapter seams, the three mid-roll questions, "The K follows the paycheck", the last line); one quiet hum bed under the data-centre passage.
7. `mix.py <this dir> <work>` → `mix.wav`, `mix.m4a` (music ducked −7 dB under speech, −8 dB more under clips; −14.0 LUFS, TP ≤ −1 dBTP).
8. `subs.py <this dir> <work>/out` → `subtitles.ass` + `subtitles.srt` (spoken numbers as digits, A.I. → AI; clip cues from `clips.json` once clips are cut).
