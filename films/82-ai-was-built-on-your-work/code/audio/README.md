# Film 82 "AI Was Built on Your Work" · Audio

Pipeline taken from film 103 (`films/103-anthropic-superhuman-ai-by-2028/code/audio/`), adapted to #82.
Work dir `/tmp/claude-0/f82/audio/` (env `F82W`), finished files in `/tmp/claude-0/f82/audio/out/`.

```
bash rerun.sh            # ERSATZ version (today): the voice reads the three [ERSATZ] lines
bash rerun.sh CLIPDIR    # clip version: CLIPDIR holds K1.mp4 / K2.mp4 / K3.mp4 (any subset)
CLIP_PLACEHOLDER=1 bash rerun.sh   # layout preview with silent slots (K1 9 s, K2 10 s, K3 8 s)
```
`rerun.sh` fetches whatever is missing (`fetch_work.sh`: takes from fal_urls.txt, music, sfx, align_ps), then
clips_wav → build_vo (timing.json, slots.json, vo_master.wav, vo_only.wav; timing.json is copied to out/ at once) → clips_json → mix → subs → out/. About 3 minutes.

## Steps
1. `make_segments.py`: `skript/vo-v4.txt` → `segments.json`. One take per script paragraph (52 takes, 8,690 characters). The lead sentences that name a clip speaker are split into their own takes. Each take has a content hash (sha1 of text and voice settings).
2. ElevenLabs v4 via fal (`elevenlabs/tts/eleven-v4`) with voice `akQnlreIUIoJxrTrosJj`, stability 0.3, similarity 0.75, seed 4301. The only direction tags are `[calm, conversational]` on t00 and `[thoughtful]` on t48 ("Now picture a morning"). There is no whispering. The script already writes "A.I." and amounts as words.
   `fal_urls.txt` = `<hash> <url> <take id>`.
3. `align_ps.py`: forced alignment with pocketsphinx, giving word times per take (`dl/vo-tNN.json`).
4. `check_takes.py`: speaking rate and alignment check. Then a Whisper check (`fal-ai/wizper`) of the whole voice track, compared with `whisper_diff.py`.
5. `build_vo.py`: builds the timeline. Gaps are 0.75 s within a chapter, 1.3 s between chapters and 1.7 s after each mid-roll question. There is a 0.35 s breath in both core lines ("…all of us. | So a piece…"). The end card is 15 s.
6. `mix.py`: music, SFX and voice, mixed to −14 LUFS with true peak ≤ −1 dBTP.
7. `subs.py`: `subtitles.ass` and `subtitles.srt`, one line of at most 34 characters, in the #103 style. Figures appear as digits ($3,000 · 200,000 · $100 · $1,200 · 5%) and "A.I." appears as AI.

### After a fact-check change
Edit `skript/vo-v4.txt` and run `python3 make_segments.py`. Only paragraphs whose text changed get a new hash: voice only those takes with the same settings and seed 4301, and add their `hash url id` lines to `fal_urls.txt`. Then run `bash rerun.sh`. The rest of the pipeline (mid-rolls, SFX, music) is anchored on phrases and moves along with the change.

## Clips (clips_cfg.json)
Film order: **K2 Altman** (sec 1), then **K1 Prince** (sec 1), then **K3 Miller** (sec 2). Each clip has a lead take, a slot and an ersatz take:

| Clip | Lead take (spoken in both versions) | Ersatz take (only without a clip) |
|---|---|---|
| K2 Sam Altman · OpenAI | t13 "And one of them has a big stake in the answer: Sam Altman runs OpenAI, one of the companies being sued." | t14 "His company's case, like Microsoft's, is fair use: …" |
| K1 Matthew Prince · Cloudflare | t18 "Cloudflare's chief, Matthew Prince, has a business interest here. But his point is hard to argue with." | t19 "In his words: The web has never been free. …" |
| K3 Marshall Miller · Wikimedia | t25 "Marshall Miller at the Wikimedia Foundation sees it up close." | t26 "In the foundation's own words: these declines …" |

The leads are the script's own naming sentences (`lead_mode: both`). In the clip version the original audio follows directly and the ersatz take is dropped. In the ersatz version the ersatz line follows the lead, which is why the ersatz lines can start with "His…" or "In his words…".
To build the clip version, put the cuts as `CLIPDIR/K1.mp4` etc. (`in` 0.0 = the cut starts on the first word, `out` null = automatic end), fill `transcript`/`cues` (≤ 34 characters)/`align` with the exact words, then run `bash rerun.sh CLIPDIR`. Everything after a clip moves with it.
Tested with a dummy K1.mp4 (6 s): K1 became a clip slot, K2 and K3 stayed ersatz, and everything after K1 moved +0.5 s.

## Music (music/cues.json)
The film 95 Lyria 3.5 tracks are reused as in #103 (`music_urls.txt`, vocals stem subtracted). They are mystical and calm, with no drums and no uplift. There is one track per chapter, with 3 s crossfades:
M0 hook · M1 sec 1 · M3 sec 2 (warm, then darker, under the doom loop) · M4 sec 3 Alaska (calm wonder) · M2 sec 4+5 (plans, catch; deliberate, unresolved) · M5 sec 6, fading out over the end card.
No new Lyria generation was needed.

## SFX (sound_plan.json)
Taken only from `sfx-bibliothek/akzent/` (copied file by file, without searching): boom_soft at the 3 mid-roll questions, shimmer_rings after both core lines, stamp after "promises, not contracts" (0.25 s, short gap) and phone_buzz after "a small payment arrives" (0.29 s). Each hit sits only in a gap. They were chosen without listening, so an ear check is still open.

## Times (ERSATZ version, mix 642.17 s = 10:42.17)
Studio values are m:ss:frames at 30 fps.

| | Question ends | Mid-roll (+0.3 s) | Studio |
|---|---|---|---|
| MR1 "Would it ever reach you?" | 201.89 | **202.19** | **3:22:06** |
| MR2 "…how do you pay everyone forever?" | 320.35 | **320.65** | **5:20:19** |
| MR3 "It decides whether you ever see a cent." | 479.66 | **479.96** | **7:59:29** |

There is about 1.75 s of air after each question.

| | Start | End | Studio start |
|---|---|---|---|
| Subscribe call 1 (t35 "This channel exists…") | 386.83 | 395.84 | 6:26:25 |
| Subscribe call 2 (t50 "That's why this channel exists…") | 608.26 | 619.13 | 10:08:08 |
| Course line (t51 "Want to learn how films like this are made?…") | 619.94 | 626.17 | 10:19:28 |
| End card (15 s) | 627.17 | 642.17 | 10:27:05 |

Clip slots (ersatz spans): K2 125.63–133.18 · K1 185.77–191.47 · K3 262.34–269.36.
In the clip version all times after the first clip move: `timing.json` has the current values (`midrolls`, `channel_calls`, `course_line`, `end_screen`, `slots`).

## Loudness
mix.wav: −14.0 LUFS integrated, true peak −1.4 dBTP, LRA 3.4. mix.m4a: −14.1 LUFS, −1.2 dBTP.

## Whisper check (fal-ai/wizper, whole vo_only)
- Word match 0.987. No sentence is missing or in the wrong order, and every take is complete.
- These deviations are only spelling (they sound the same): cheque/check, Anthropix/Anthropic's, Mercore/Mercor, machine's/machines, company's/companies'. Numbers came back as digits.
- t40 "there's a catch" was spoken as "there is a catch". Acceptable, but listen to it.
- **t00 (first sentence) "A.I. was built on your work."** Whisper hears "I was built…". Three versions were tried: the original, seed 4302, and "A. I." spaced. Whisper reads all three as "I" when they are transcribed alone, and their envelopes are almost the same ("A.I." ≈ 0.42 s). In the rest of the track Whisper recognizes every "A.I." correctly. This looks like Whisper's bias at the very start of a file, but the voice may also say it too fast. The original was kept. **Ear check:** if "A.I." sounds swallowed, re-voice t00 (for example "A.I.… was built on your work.").
- Pocketsphinx speaking rate: median 163 wpm. The fast takes are t07 (215 wpm) and t49 (217 wpm), the core line, which got a 0.35 s breath, plus t51 (207 wpm, course line).

## Costs (fal)
| Item | Cost |
|---|---|
| 52 takes eleven-v4, 8,690 characters × $0.08/1000 | ≈ $0.70 |
| 2 t00 variants | ≈ $0.01 |
| wizper, 4 runs | ≈ $0.02 |
| Music | $0 (reused) |
| **Total** | **≈ $0.73** |

## Files
Code: `make_segments.py align_ps.py check_takes.py build_vo.py clips_wav.py clips_json.py mix.py subs.py strip_vocals.py whisper_diff.py rerun.sh fetch_work.sh`
Data: `segments.json timing.json slots.json clips.json clips_cfg.json sound_plan.json music/cues.json music/prompts.json fal_urls.txt music_urls.txt`
out/: `mix.wav mix.m4a vo.wav vo.m4a subtitles.ass subtitles.srt timing.json slots.json clips.json segments.json`
