# Film 116 · "AI Robots Just Had Their ChatGPT Moment" · audio package (24 Dec 2026)

**State 24 Dec 2026, 10:46 UTC: all five interview clips are real, the audio is final. Total runtime 17:30.6 (1050.56 s)** = VO until 17:14.6 + 16 s tail (15 s end screen from 17:15.6). Script skript-final-v7.md, wording unchanged.
The picture is on hold (Jakob, 24 Dec 2026): it will be rewritten with Opus 5.6 max after the pipeline test on film 113. See `film-116-roboter/STAND-2026-12-24.md` in the project folder.

## Files (project folder `film-116-roboter/audio/`)
| file | what |
|---|---|
| `dl/vo-tNN.mp3` + `dl/vo-tNN.json` | 52 ElevenLabs v4 takes (fal `elevenlabs/tts/eleven-v4`, voice akQnlreIUIoJxrTrosJj, stab 0.3, sim 0.75, seed 4301; t31 + t46 re-rendered with seed 4302) + word timestamps `{"words":[[w,s,e]]}` (pocketsphinx forced alignment, format as #126) |
| `fal_urls.txt` | source URL of every take |
| `segments.json` | 52 takes + 5 clip slots (lead / ersatz / midroll / cta / course / loesung / pause flags) |
| `vo_only.m4a` | concatenated VO track with all gaps (the five clip slots silent) |
| `vo_master.m4a` | VO + the sound of all five clips in their slots (loudness-matched to the voice) |
| `timing.json` | #123 format + `channel_calls` (both subscribe calls + both course lines, `kind`/`n`), `course_lines`, `loesung`, `sentences` (282), `midrolls` (5), `slots`/`clips` (clip in/out), `levels`, `words`, `end_screen` |
| `slots.json` | slot overview (#123 format) |
| `clips.json` / `clips_cfg.json` | clip metadata (#123 format); clips.json lists the real clips (all five) |
| `sound_plan.json`, `music/cues.json`, `music/prompts.json`, `music/M0–M4.mp3` | music + SFX plan; Lyria 3.5 tracks |
| `subtitles.srt` / `subtitles.ass` | 616 cues, ≤34 chars, style identical to #123 (Inter 19 on 384x288, cream, outline 1.4) |
| `mix.m4a` | final mix VO + clips + music + SFX, −14.0 LUFS, −0.9 dBTP, AAC 256k |
| `../clips/C1, C3, C5, C8, C13.mp4` | the cut clips with 1 s margin (`src-*.mp4` = uncut downloads); NOT in git |

Code + scripts: repo `films/116-ai-robots-just-had-their-chatgpt-moment/code/audio/` (`rerun.sh`, `fetch_work.sh`, `deliver.sh`, build_vo / clips_wav / clips_json / mix / subs, all from #123). No media in the repo.

## Key times (all clips real)
- Mid-rolls (studio time = question end + 0.3 s): **3:13.5 · 6:42.7 · 9:28.4 · 12:09.1 · 15:16.3** (t08, t20, t28, t36, t45)
- Subscribe calls: t25 8:17.8–8:32.3 · t50 16:54.3–17:07.5 · Course lines: t26 8:33.2–8:39.4 · t51 17:08.3–17:14.6
- LÖSUNG ("Trust the skeptics on the timing.") t35 at **11:20.3 = 64.8 % of runtime** (limit 65 %)

## Clips (all real, wording checked with Scribe v2 + Whisper on the cut; details in clips_cfg.json 'status')
| id | slot | length | words |
|---|---|---|---|
| C1 PI π1 film | 0:58.3–1:04.7 | 6.40 s | "The robot wasn't explicitly trained for this prompt, and it has never seen this kitchen or these specific items before." (music bed removed) |
| C3 Pathak | 4:17.5–4:20.6 | 3.12 s | "We have no data. There is no internet of robotics data." |
| C13 Brooks | 5:30.7–5:37.0 | 6.30 s | "some of the companies are saying we're doing deployments in the home. Oh, and by the way, they're being teleoped remotely." |
| C5 Parada | 10:49.7–10:53.1 | 3.46 s | "and that's not the case today. Today we're very much in research land." (her own tile only, baked layout: 960x960 at x 920, y 60 on #05070f) |
| C8 Levine | 13:45.2–13:53.1 | 7.97 s | "Right now we're going to see … and then it takes off." |

`tools/clip_check.py`: 5 clips, 27.3 s = 2.6 %, all more than 45 s apart → GELB only because C3 and C5 are shorter than 4 s (the quotes themselves are that short).

## Open
1. Clips: done (24 Dec 2026).
2. Ear checks: t25 "toward" (both ASRs hear "towards"; d+s cluster, kept), t31/t46 re-takes, course lines t26/t51 at ~205 wpm (same pace as #123's course line).
3. Music: Lyria declined the M5 prompt (content policy) → the close uses M0 again; demucs declined M3 → M3 is unstripped (prompt: no voices) – listen for voices. New M5 only on request.
4. midroll_punkte.py would put mid-roll 2 at 6:33.6 (after "…on that ChatGPT path?"); the script marks it after the whole t20 take (6:42) – kept the script.
5. Project storage adds a C2PA manifest to media files (md5 differs from the local file; audio/video identical).
