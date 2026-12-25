# Film 101 · "Spirituality in 2050 If We Get AI Right" (The Good Takeoff) · code

Script: `../skript/vo-v3.txt` + `../skript/skript-v3.md`. Facts: `../skript/faktenzettel.md`, `../skript/faktencheck.md` (the fact check wins;
only the corrected wording goes on screen, e.g. "At today's pace…", Bhutan "in a single day", SB 243 = how often chatbots referred people to help).
Engine = film #95's (Canvas 2D via @napi-rs/canvas, every frame a pure function of t, frames piped into ffmpeg).
- Plan: `docs/MOTION.md` (binding: leitbilder A = the hill under the stars with the golden "?", B = candle beside the chip; the calendar mark as the
  film's clock; colour code; seams table §6; gates §8) · shot list `docs/shots.md` (from `tools/shots101.py`, one row = one sentence = one
  picture; rows with real times in `data/rows.json`, `python3 tools/words.py ROW…` for word times).
- Chunks `scenes/c01`–`c10` (c01–c07 by the lead; c08–c10 by the B3 continuation run after the lead hit its usage limit); `film.mjs` loads them.
  HUD (TAGS top left with date/place, CLOCK = calendar mark top right) `scenes/hud.mjs`. Interview clips C1 Musk / C2 Hassabis / C3 Lennox
  (real footage, full frame, ORIGINAL FOOTAGE tag + lower third): `scenes/clips101.mjs`, frames from `$F101CLIPS/<id>/`.
- Kit: `lib/f101_kit.mjs` (lead: Sunday table, hill scene, bubble, family AI disc, candle + chip, library / oracle, lanterns, quote cards…) on
  `lib/f95_kit.mjs`, `lib/base_kit.mjs`, `lib/f10_editorial.mjs`; `lib/f101_lead.mjs` (kf camera, caption, icons, answer bubble);
  `lib/f101_b3.mjs` (c08–c10: world strip, louder scene, seesaw, state house, track, globe, hill world with returning stars + Milky Way
  `skyStars101` / `milky101`, `warmLight`, `seatedBack101` with a look-up, `girlWalk`, `poseMix`, `crest2050`). Gallery: `node tools/kit101.mjs`.
- Edits outside the B3 files (all marked `B3:` in the code): `scenes/c06.mjs` exports `cam3, P3, V_END, square3, arrived` (c07 → c08 seam)
  and a closing quote card's text fades out (0.3 s) before the next card overtakes it (was a 1-frame pop at 378.4 s); `scenes/c01.mjs` the
  "1 SECOND" arc sweep is capped at .9999·2π (@napi-rs/canvas draws nothing for an exact 2π arc from −π/2); `scenes/c04.mjs` the Pew source
  line comes with the 73 % panel (THE CASE FOR NO at y 846 ran over it, 210.3–212.1 s), the case reports clear (0.35 s, a small drop) before
  the Altman card Q3 lands, so no text sits over text, panel 3 is drawn from cx 1000 (its first slip popped in mid-screen at 218.2 s), and the
  library uses `library101` (b3: one random stream per shelf row, so the rows no longer reshuffle and flicker while the shelf widens,
  256–257 s); `scenes/c05.mjs` the night ground of 6.10 fades in (was a hard jump at 284.1 s) and the three words of 6.05 (TO BELIEVE ·
  TO DOUBT · TO SEARCH) stand as a column over the ribbon's crest (the kit's placement let the ribbon run through two of them);
  `scenes/c07.mjs` the Kyba source sits under the star counter in 9.05 (the roof edge and the child's legs ran over it at y 838) and is gone
  in 9.06 (the rising hill covered it); `scenes/hud.mjs` the B3 TAGS.
- Timing: `audio/timing.json` (real VO + clips, 691.3 s, last word 675.3 s, calm end picture 676.3–691.3 s; mid-rolls 192.18 / 337.81 / 503.62 s
  = hard cuts with form rhyme). The audio agent owns `audio/` (see `audio/README.md`; finished mix and subtitles in /tmp/claude-0/f101/audio/out).
- Setup: `npm install` in this folder. Stills: `node render.mjs --snap 1,2 --dir /tmp/claude-0/f101/snap --scale 0.5` +
  `python3 tools/sheet.py DIR sheet.jpg 4`.
- Final: `tools/final.sh [OUT]` (clip frames from /home/user/f101/clips, 26 shards on 4 cores ≈ 25 min, ONE encode (≈ 16 min) with mix.m4a copied and
  subtitles.ass burned in, .srt beside it; checks: duration = audio, 1920x1080, 30 fps, subtitles visibly burned, clip share). Re-render only
  broken ranges: delete those shards `s###.mp4` (= frames 800·###…) in `$WORK` and run with `REUSE=1`. Single range: `WORK=… tools/shards.sh
  OUT.mp4 FROM TO`. Checks: `tools/calm.py`, `tools/smooth.py`, `tools/seam.mjs` (each chunk border and mid-roll), ffmpeg freezedetect.
- Deliverables (not in git): /tmp/claude-0/f101/out/f101-master-1080p.mp4 + `.srt` + `sheet.jpg` (contact sheet every 10 s).
- Renders never into the repo; no media > 1 MB in git.
