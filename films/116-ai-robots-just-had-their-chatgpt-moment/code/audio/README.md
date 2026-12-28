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
| `sound_plan.json`, `music/prompts.json`, `music/M0–M4.mp3` | music plan (which track, from which of its seconds, from where to where); Lyria 3.5 tracks. `music/cues.json` is gone |
| `sfx/*.json`, `sfx/kit*.py` | repo only: the sounds, computed (see „Sounds and mix“) |
| `subtitles.srt` / `subtitles.ass` | 616 cues, ≤34 chars, style identical to #123 (Inter 19 on 384x288, cream, outline 1.4) |
| `mix.m4a` | final mix VO + clips + music + sounds, AAC 256k, values under „Sounds and mix“ |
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

## Sounds and mix (28 Dec 2026)
Every sound is computed, nothing is sampled or generated on the net. Tool from film 110 in `sfx/`: `synth.py` and `foley.py` (basics), `kit.py` (what the whole film shares), `kit_<part>.py` (what one part needs), `<part>.json` (the list: when, what, how loud, which side), `render.py`, `bus.py` (fits a part under the voice), `check.py`, `level.py`.

**Mix again** (about 8 minutes, two cores; only what has changed is rendered again):
```
python3 -B mix.py WORK_DIR --material DIR      # DIR: vo_master and vo_only as .wav or .m4a, music/M0–M4.mp3 (= the project folder audio/). Without --material they lie in WORK_DIR
python3 -B mix.py WORK_DIR --material DIR --only-sounds      # sounds alone, after one full run
python3 -B sfx/check.py sfx/s2.json [picture folder] [id …]      # looks at every sound of a list (clicks, DC, inaudible, twins), draws spectrograms
```
It writes `mix.wav`, `mix.m4a` and `sfx/report.json` (level of every sound in the mix, distance of the voice for every phrase) into WORK_DIR. `rerun.sh` does the same after a new voice. Every `sfx/<part>.json` is taken by itself; a missing or broken list is reported and the mix runs without it. Times in the lists hang on spoken words where the picture does (`"tear@203.50+0.16"`), so they follow the voice; the others are seconds taken from the preview pictures.

**Music** (`sound_plan.json`): 12 dB below the voice, 7 dB more while somebody speaks. `give_way` in `mix.py` lowers it further where a swell comes closer than 14 dB to a phrase (15 dB between 1 and 5 kHz). Under the five clips there is silence, neither music nor sounds. Before each ad break it rings out after the last word and starts anew with the new picture. M1, M2 and M4 are shorter than their stretch, so after a clip, a break or a new chapter they go on from another place, chosen on a beat. M0 is played 14 % slower at the end (same pitch) and comes in once more under the end screen.

Notes that fit the music (for tuned sounds, `mind_on`, `spring_out`, `warm` …):
| film | track | key | notes |
|---|---|---|---|
| 0:00–1:47 | M0 | C major | C D E F G A |
| 1:47–6:43 | M1 | A♭ major | C D# F G G# |
| 6:43–9:28 | M2 | F minor | F G G# A# C D# |
| 9:28–11:20 | M3 | B♭ minor | F A# C# D# C |
| 11:20–15:16 | M4 | F# minor / A | F# G# A B C# E |
| 15:16–17:31 | M0 | C major | C D E F G A |

**Shared sounds, always the same (do not change them any more):** `plate_down`, `pop` (popcorn), `never_drop` (the same wave every time), `spring_out`, `mind_on` (the disc in the robot's ear), `robot_step`, `giant_hand`, `lunchbox_latch`, `lunchbox_down`, all in `kit.py`. `cork` is the old `pop` of film 110. In station 3 `comb_tone` is one and the same wave for AGAIN AGAIN AGAIN and MON = TUE = WED.

**Measured** (ffmpeg ebur128; distances in LU, K-weighted, voice against the rest, per phrase):
- `mix.m4a`: −14.1 LUFS, true peak −1.1 dBTP, range 3.6 LU, 1050.56 s; no shift against `vo_master` at 0:05, 5:00, 11:40, 17:00.
- the mix of 24 Dec: −14.0 LUFS, −0.9 dBTP.

| part | seconds | sounds | voice over the sounds, lowest | over the loudest single sound, lowest | over sounds + music, lowest / median | the same at 1–5 kHz, lowest |
|---|---|---|---|---|---|---|
| hook | 0.0–107.6 | 179 | 14.5 | 9.5 | 11.8 / 14.3 | 11.4 |
| s1 | 107.6–193.4 | 138 | 16.1 | 11.0 | 12.8 / 15.0 | 14.5 |
| s2 | 193.4–272.9 | 128 | 15.6 | 11.0 | 11.8 / 14.1 | 15.6 |
| s3 | 272.9–402.7 | 189 | 15.6 | 9.4 | 12.0 / 14.0 | 15.7 |
| s4 | 402.7–520.8 | 122 | 17.1 | 11.3 | 12.3 / 15.2 | 14.2 |
| s5 | 520.8–568.4 | 60 | 17.2 | 11.7 | 12.7 / 14.6 | 15.4 |
| s6 | 568.4–680.3 | 95 | 16.9 | 10.9 | 12.9 / 15.6 | 13.4 |
| s7 | 680.3–729.1 | 62 | 17.1 | 11.7 | 13.0 / 15.1 | 15.7 |
| s8 | 729.1–853.7 | 90 | 17.1 | 11.0 | 12.4 / 15.5 | 12.7 |
| s9 | 853.7–916.2 | 50 | 17.4 | 11.8 | 12.5 / 14.9 | 15.1 |
| s10 | 916.2–1050.6 | 107 | 17.1 | 11.7 | 12.3 / 15.2 | 12.5 |

- music under the clips: none; in the last tenth of a second before each break more than 20 dB below its level under speech.
- M3 against the four cleaned tracks: vibrato of the partials 2.7 cents (the others 2.4–2.7), level changes at the pace of syllables 1.7 dB (the others 1.3–1.7, our narrator 8). So nobody sings a line in it.

**Nobody has listened to it.** All of this is measured or looked at. Worth a human ear: the hook (0:00–1:48) as a whole · 3:29.6 (BA!, a toy glockenspiel instead of a child's voice, because computed voices sound uncanny) · 4:25–4:28 (computed violin) · 4:47–4:56 (dance beat out of phones) · 4:58–5:09 and 5:56–6:00 (computed party and children far away) · 5:48–5:50 (the two eggs) · 9:44–10:12 (M3, choir?) · the five breaks 3:13 · 6:43 · 9:28 · 12:09 · 15:16 and the five clips (does the silence feel right?) · 17:14–17:31 (end screen).

## Open
1. Clips: done (24 Dec 2026).
2. Ear checks: t25 "toward" (both ASRs hear "towards"; d+s cluster, kept), t31/t46 re-takes, course lines t26/t51 at ~205 wpm (same pace as #123's course line).
3. Music: Lyria declined the M5 prompt (content policy) → the close uses M0 again; demucs declined M3 → M3 is unstripped. Measured 28 Dec 2026: no sung line (see below), a choir-like pad cannot be ruled out → listen at 9:44–10:12. New M5 only on request.
4. midroll_punkte.py would put mid-roll 2 at 6:33.6 (after "…on that ChatGPT path?"); the script marks it after the whole t20 take (6:42) – kept the script.
5. Project storage adds a C2PA manifest to media files (md5 differs from the local file; audio/video identical).
