# Film 97 · Ton (audio/)

Voice: ElevenLabs v4 (fal `elevenlabs/tts/eleven-v4`, voice akQnlreIUIoJxrTrosJj, stability 0.3, similarity 0.75, seed 4301, mp3_44100_192). No whisper tags. Only one direction tag, `[calm, conversational]`, on the first take. Music: Lyria 3.5 (`google/lyria-3.5`), one track per chapter block, mystical (drones, pads, piano, glass), no choir. The vocals stem is removed with Demucs (`fal-ai/demucs`). SFX come only from the sfx-bibliothek: sparse, and only in pauses between sentences. Template: the #95 pipeline.

## Pipeline
`make_segments.py` (skript/vo-v6.txt -> segments.json) -> takes via fal (fal_urls.txt: `key url`) -> `align_ps.py` (pocketsphinx, word times) -> `check_whisper.py` (fal-ai/wizper per take, whisper.json) + `check_takes.py` -> `clips_wav.py` -> `build_vo.py` (timing.json, slots.json, vo_master.wav) -> `clips_json.py` (clips.json) -> `mix.py` (-14 LUFS) -> `subs.py` (ASS + SRT) -> `checks.py`.

Rebuild everything: `bash rerun.sh CLIPDIR`. CLIPDIR holds C3.mp4 C1.mp4 C6.mp4 C5.mp4 from branch `f97-clips`, at films/97-.../clips/. `bash rerun.sh none` builds with silent placeholders of C3 6.3 · C1 8.0 · C6 5.3 · C5 9.0 s. Each slot takes the real clip's own length; everything after a slot moves with it (mid-rolls, subscribe calls, course line, end screen). The clip sound is set to the voice's speech level, with 0.9 s of air before and after each clip. Clip subtitles use the exact words from clips_cfg.json (from skript/clips.json), aligned on the real cut. Work files live in /tmp/claude-0/f97/audio, not in the repo; `fetch_work.sh` downloads them from the fal URLs. The finals go to /mnt/project-files/scenario/film-97-job-2050/audio/ only when all four clips are real, or with `F97OUT_FORCE=1`.

**Fact-check edits:** one paragraph of vo-v6 is one take. The take's `key` is a hash of its text plus the voice settings, and the mp3 is stored as `dl/vo-<key>.mp3`. When a sentence changes, its key changes, and `rerun.sh` stops with the message from `render_missing.py`, which prints the ready-made fal request. To fix it:
1. Render only that take.
2. Add `key url` to fal_urls.txt.
3. Run wizper on the new take and add its transcript to whisper.json.
4. Run `rerun.sh` again.

Markers: `[MID-ROLL]` (the take before it ends with the question; the next take follows 1.7 s later) · `[pause]` (0.8 s of silence, cut in at that word) · `[CLIP Cx]` (a slot, not voiced).

## Stand 15.12.2026 · Placeholder run (no real clips yet)
Duration **640.35 s (10:40:11)**. Last VO word at 624.35 s. End screen **625.35–640.35 s (10:25:11–10:40:11, 15 s)**. These times move once the real clips are in.

### Mid-rolls (end of the question + 0.3 s; studio m:ss:frames @30 fps)
| No | Question | Question end | Seconds | Studio | Air after |
|---|---|---|---|---|---|
| 1 | So what does turn saved time into free time? | 147.41 | 147.71 | **2:27:21** | 1.81 s |
| 2 | Who decides whether A.I. pushes you out at all? | 298.34 | 298.64 | **4:58:19** | 1.75 s |
| 3 | …what if work is exactly what gives a life its worth? | 438.13 | 438.43 | **7:18:13** | 1.79 s |
Gaps: 150.9 s and 139.8 s. The last mid-roll is 186.9 s before the end screen. None falls inside a clip or a subscribe call. In code: `T.MR(1..3)` = `midrolls[i].studio_time`.

### Clip slots (silent placeholders)
| ID | Speaker | Slot (s) | Studio | Length |
|---|---|---|---|---|
| C3 | Juliet Schor | 163.50–169.80 | 2:43:15–2:49:24 | 6.3 s |
| C1 | Daron Acemoglu | 313.07–321.07 | 5:13:02–5:21:02 | 8.0 s |
| C6 | Duncan Crabtree-Ireland | 372.78–378.08 | 6:12:23–6:18:02 | 5.3 s |
| C5 | Michael Sandel | 451.98–460.98 | 7:31:29–7:40:29 | 9.0 s |
timing.json: `slots` / `clips` (kind `clip`, `T.clip('C3')`). `quotes` is empty.

### Other spans (timing.json)
- Subscribe calls (`channel_calls`): t17 220.64–229.65 (3:40:19–3:49:20; "Then subscribe." from 228.81) and t46 593.18–602.03 (9:53:05–10:02:01; "Then subscribe." from 601.17).
- Course line (`course_line`): 602.84–609.08 (10:02:25–10:09:02).
- `sections` (one per take), `levels` (chapters H, 1–9), `words` (1423 words with s/e).

## Sound design (sound_plan.json)
- **Timesheet motif:** a soft stamp after each of the four lines: "no to the fifth day" 211.1, "no to being dropped" 291.1, "used against you" 388.6, "you'd rather leave" 426.6.
- **Mid-rolls:** a soft boom after each of the three questions.
- **Accents:** glass_hum after the first core line "afford to say no" (90.0). shimmer after "work you chose" (12.4) and after "Your Money in twenty fifty" (624.5, into the end screen).
- **Bed:** a very quiet kitchen bed under the Monday-morning picture, at the start (4.4–12.9) and at the end (609.5–616.8).

## Music (music/prompts.json, music/cues.json)
| Track | Chapters | Cue (time) |
|---|---|---|
| M0 | hook, Musk, timesheet | 0.0 |
| M1 | line 1 | "First no" 112.0 |
| M2 | lines 2+3 | 230.5 (the 141 s track is looped with a 3 s cross-fade, total 162 s) |
| M3 | line 4 + Sandel | 389.3 |
| M4 | price + path | 473.5 |
| M5 | close | 539.5; fades out over the end screen |

Every switch has a 3 s cross-fade, and no track was rejected by a content filter. Vocals stem level against the track: M0 -41.2 dB, M1 -42.3, **M2 -24.8**, M3 -40.5, **M4 -28.1**, **M5 -27.2**. All stems are subtracted.

## Checks (checks.py, out/checks.txt): all PASS
- Mid-rolls: MR1 2:27:21 ≥ 2:00 · gaps 2:31 / 2:20 (2–4 min) · last one 3:07 before the end screen (≥ 75 s) · none inside a clip or subscribe call.
- End screen: 15 s, starting 1.0 s after the last word.
- Mix: mix.wav -14.0 LUFS, true peak -1.4 dBTP, LRA 3.6 · mix.m4a -14.0 LUFS / -1.2 dBTP.
- **Whisper word check of every take** (`check_whisper.py`, fal-ai/wizper, 45 takes): 37 match word for word. All 8 differences are homophones or spellings, with no word missing or swapped:
  - t08 and t34 "box: hours" → "ours"
  - t12 Schor → "Shor"
  - t24 Nobel/Daron → "noble/Darren"
  - t27 camper-van → "campervan"
  - t27 and t42 **Hymer → "Huma"/"HIMA"**
  - t28 dockworkers → "dock workers"
  - t39 "A say slows" → "ASEI slows"
- check_takes.py (pocketsphinx) flags many CHECKs. This is normal for this voice; Whisper is the reference.
- Subtitles: 342 cues, at most 34 characters per line, ASS FontSize 19 / Outline 1.4 / MarginV 20 plus SRT. Numbers as digits (2027–2050, 10 to 20, 48, 40, 32-hour, 52, 55, 70,000, 62%, 12, 50s), AI.

## Ear check
- **Hymer** (t27, t42): the TTS likely says "Huma/Heema". The German pronunciation is close to "Hee-mer". If it sounds wrong, re-render the take with the IPA `/ˈhiːmɐ/`.
- t39 "A say slows A.I. down": hard to follow aloud.
- Music: M2/M4/M5 have the strongest vocals residue; M2 is looped.
- SFX: chosen without listening.
- The placeholders are silent, so the music sits 8 dB lower in those slots.
