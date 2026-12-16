# Film 97 · Ton (audio/)

Voice: ElevenLabs v4 (fal `elevenlabs/tts/eleven-v4`, voice akQnlreIUIoJxrTrosJj, stability 0.3, similarity 0.75, seed 4301, mp3_44100_192). No whisper tags. Only one direction tag, `[calm, conversational]`, on the first take. Music: Lyria 3.5 (`google/lyria-3.5`), one track per chapter block, mystical (drones, pads, piano, glass), no choir. The vocals stem is removed with Demucs (`fal-ai/demucs`). SFX come only from the sfx-bibliothek: sparse, and only in pauses between sentences. Template: the #95 pipeline.

## Pipeline
`make_segments.py` (skript/vo-v6.txt -> segments.json) -> takes via fal (fal_urls.txt: `key url`) -> `align_ps.py` (pocketsphinx, word times) -> `check_whisper.py` (fal-ai/wizper per take, whisper.json) + `check_takes.py` -> `clips_wav.py` -> `build_vo.py` (timing.json, slots.json, vo_master.wav) -> `clips_json.py` (clips.json) -> `mix.py` (-14 LUFS) -> `subs.py` (ASS + SRT) -> `checks.py`.

Rebuild everything: `bash rerun.sh CLIPDIR`. CLIPDIR holds C3.mp4 C1.mp4 C6.mp4 C5.mp4, local only (e.g. /tmp/claude-0/f97/clips): never in git, the repo is public. `bash rerun.sh none` builds with silent placeholders of C3 6.3 · C1 8.0 · C6 5.3 · C5 9.0 s. Each slot takes the real clip's own length; everything after a slot moves with it (mid-rolls, subscribe calls, course line, end screen). The clip sound is set to the voice's speech level, with 0.9 s of air before and after each clip. Clip subtitles use the exact words from clips_cfg.json (from skript/clips.json), aligned on the real cut. Work files live in /tmp/claude-0/f97/audio, not in the repo; `fetch_work.sh` downloads them from the fal URLs. The finals go to /mnt/project-files/scenario/film-97-job-2050/audio/ only when all four clips are real, or with `F97OUT_FORCE=1`.

**Fact-check edits:** one paragraph of vo-v6 is one take. The take's `key` is a hash of its text plus the voice settings, and the mp3 is stored as `dl/vo-<key>.mp3`. When a sentence changes, its key changes, and `rerun.sh` stops with the message from `render_missing.py`, which prints the ready-made fal request. To fix it:
1. Render only that take.
2. Add `key url` to fal_urls.txt.
3. Run wizper on the new take and add its transcript to whisper.json.
4. Run `rerun.sh` again.

**Pronunciation (TTS text only):** `RESPELL` in make_segments.py swaps a word for a phonetic spelling in the voice text (`tts` field of the take; it goes into the key and the fal request). `text` keeps the script word, so subtitles, word times and checks say the real name. Now: Hymer -> "Heemer" (/ˈhiːmɐ/, HEE-mer) in t27 and t42.

Markers: `[MID-ROLL]` (the take before it ends with the question; the next take follows 1.7 s later) · `[pause]` (0.8 s of silence, cut in at that word) · `[CLIP Cx]` (a slot, not voiced).

## Stand 16.12.2026 · Final run with the four real clips (`bash rerun.sh /tmp/claude-0/f97/clips`; the clips are never in git)
Re-rendered after the fact-check of 15.12.: t06 ("A man building robots has every reason to promise that."), t39 ("…owners give up profit, or prices rise." / "The floor needs a public share of what A.I. earns, and voters to agree."), and t27 + t42 (Hymer as "Heemer"). Shift against 15.12.: +0.62 s from row 1.01 on, +0.52 s from 4.01 on (t27 is 0.10 s shorter), +0.99 s from W.01, +1.20 s from N.05 / E.01 on.

Duration **640.515 s (10:40:15)**. Last VO word at 624.515 s. End screen **625.515–640.515 s (10:25:15–10:40:15, 15 s)**. Against the placeholder run (641.55 s): −0.028 s after C3, −0.828 s after C1, −1.115 s after C6, −1.035 s after C5.

### Mid-rolls (end of the question + 0.3 s; studio m:ss:frames @30 fps)
| No | Question | Question end | Seconds | Studio | Air after |
|---|---|---|---|---|---|
| 1 | So what does turn saved time into free time? | 148.03 | 148.33 | **2:28:10** | 1.81 s |
| 2 | Who decides whether A.I. pushes you out at all? | 298.93 | 299.23 | **4:59:07** | 1.75 s |
| 3 | …what if work is exactly what gives a life its worth? | 437.54 | 437.84 | **7:17:25** | 1.79 s |
Gaps: 150.9 s and 138.6 s. The last mid-roll is 187.7 s before the end screen. None falls inside a clip or a subscribe call. In code: `T.MR(1..3)` = `midrolls[i].studio_time`.

### Clip slots (real cuts; trim = 0 s to the last voiced moment + 0.25 s; gain = to the voice's speech level)
| ID | Speaker | Slot (s) | Studio | Length | Gain |
|---|---|---|---|---|---|
| C3 | Juliet Schor | 164.12–170.39 | 2:44:04–2:50:12 | 6.27 s | −8.8 dB |
| C1 | Daron Acemoglu | 313.66–320.86 | 5:13:20–5:20:26 | 7.20 s (of 7.49) | +10.1 dB (phone audio at −33.6 LUFS) |
| C6 | Duncan Crabtree-Ireland | 372.47–377.49 | 6:12:14–6:17:15 | 5.01 s | −7.8 dB |
| C5 | Michael Sandel | 451.39–460.47 | 7:31:12–7:40:14 | 9.08 s (of 9.24) | −4.1 dB |
Clip subtitle cues: forced alignment on the cut (pocketsphinx) for C3, C6, C5. C1's quiet phone audio does not align: its cue starts are measured by hand in clips_cfg.json (`starts`). C5 is cued as spoken without the slip ("I s—, I suggest" → "I suggest"). While LSE's own lower third shows (0.13–5.3 s), C5's cues sit higher (clips_cfg.json `sub_raise_until`, subs.py `RAISE_MV`).
timing.json: `slots` / `clips` (kind `clip`, `T.clip('C3')`). `quotes` is empty.

### Other spans (timing.json)
- Subscribe calls (`channel_calls`): t17 221.23–230.24 (3:41:07–3:50:07; "Then subscribe." from 229.40) and t46 593.35–602.20 (9:53:10–10:02:06; "Then subscribe." from 601.34).
- Course line (`course_line`): 603.01–609.25 (10:03:00–10:09:07).
- `sections` (one per take), `levels` (chapters H, 1–9), `words` (1423 words with s/e).

## Sound design (sound_plan.json)
- **Timesheet motif:** a soft stamp after each of the four lines: "no to the fifth day" 211.7, "no to being dropped" 291.7, "used against you" 388.0, "you'd rather leave" 426.0.
- **Mid-rolls:** a soft boom after each of the three questions.
- **Accents:** glass_hum after the first core line "afford to say no" (90.7). shimmer after "work you chose" (12.4) and after "Your Money in twenty fifty" (624.6, into the end screen).
- **Bed:** a very quiet kitchen bed under the Monday-morning picture, at the start (4.4–12.9) and at the end (609.7–617.0).

## Music (music/prompts.json, music/cues.json)
| Track | Chapters | Cue (time) |
|---|---|---|
| M0 | hook, Musk, timesheet | 0.0 |
| M1 | line 1 | "First no" 112.6 |
| M2 | lines 2+3 | 231.0 (the 141 s track is looped with a 3 s cross-fade, total 161 s) |
| M3 | line 4 + Sandel | 388.7 |
| M4 | price + path | 472.9 |
| M5 | close | 539.5; fades out over the end screen |

Every switch has a 3 s cross-fade, and no track was rejected by a content filter. Vocals stem level against the track: M0 -41.2 dB, M1 -42.3, **M2 -24.8**, M3 -40.5, **M4 -28.1**, **M5 -27.2**. All stems are subtracted.

## Checks (checks.py, out/checks.txt): all PASS
- Mid-rolls: MR1 2:28:10 ≥ 2:00 · gaps 2:31 / 2:19 (2–4 min) · last one 3:08 before the end screen (≥ 75 s) · none inside a clip or subscribe call.
- End screen: 15 s, starting 1.0 s after the last word.
- Mix: mix.wav -14.0 LUFS, true peak -1.4 dBTP, LRA 3.4 · mix.m4a -14.0 LUFS / -1.3 dBTP.
- **Whisper word check of every take** (`check_whisper.py`, fal-ai/wizper, 45 takes): 37 match word for word. All 8 differences are homophones or spellings, with no word missing or swapped:
  - t08 and t34 "box: hours" → "ours"
  - t12 Schor → "Shor"
  - t24 Nobel/Daron → "noble/Darren"
  - t27 camper-van → "campervan"
  - t27 and t42 Hymer (TTS "Heemer") → "HEMA"/"Hemers": Whisper's spelling of HEE-mer. Formants of the first vowel in all three Hymers: F1 ≈ 340–380 Hz, F2 ≈ 2250–2450 Hz, steady = a clear /iː/ (the old takes glided from F2 ≈ 2100 down to 1550, the "Huma"/"HIMA" sound)
  - t28 dockworkers → "dock workers"
  - t39 "A say slows" → "ASEI slows"
- check_takes.py (pocketsphinx) flags many CHECKs. This is normal for this voice; Whisper is the reference.
- Subtitles: 342 cues, at most 34 characters per line, ASS FontSize 19 / Outline 1.4 / MarginV 20 plus SRT. Numbers as digits (2027–2050, 10 to 20, 48, 40, 32-hour, 52, 55, 70,000, 62%, 12, 50s), AI.

## Ear check
- **Hymer** (t27, t42): re-rendered 16.12. as "Heemer"; measured /iː/ + m + schwa (HEE-muh ≈ /ˈhiːmɐ/). Still worth one listen.
- t39 "A say slows A.I. down": hard to follow aloud.
- Music: M2/M4/M5 have the strongest vocals residue; M2 is looped.
- SFX: chosen without listening.
- Clips in the mix (short-term loudness against the voice around them): C1 −13.8 LUFS (voice −14.1 / −13.7), C6 −13.2 (−13.8 / −12.7), C5 −13.3 (−14.1 / −14.5); C3 −12.6 (−14.4 / −14.2) is about 1.8 LU hot. The music sits 8 dB lower in the slots.
