# Film 110 · "The 30 Biggest AI Breakthroughs of 2026" · picture code

Engine of film #115 (← #103 ← #95), plan in docs/MOTION.md, one row per sentence in docs/shots.md. Timing: `audio/timing.json` (real VO,
owned by the audio agent; read only), or `$TIMING`. `code/audio/` belongs to the audio agent: never write there.

    npm install
    python3 tools/shots110.py      # data/rows.json + docs/shots.md from audio/timing.json + docs/pictures.tsv (after any timing or picture change)
    node render.mjs --snap 0.3,15,35,57.6 --dir /tmp/f110/pic/snap --scale .5
    python3 tools/sheet.py /tmp/f110/pic/snap /tmp/f110/pic/sheet.jpg 6
    WORK=/tmp/f110/pic/full SHARD=1200 JOBS=4 tools/shards.sh /tmp/f110/pic/f110_picture.mp4     # whole film

Files: `lib/f110_kit.mjs` (shot DSL, carriers, the leitbild: `sternbild`, `constellation`, `sky`, `city`, `roof`; hook motifs) ·
`scenes/<chunk>.mjs` (one file per chunk, list in `film.mjs` CHUNKS; built so far: `h.mjs`, the hook) · `scenes/common.mjs` (PN, quoteShot,
questionShot, nameShot, toClip, lineOpen, skyBg) · `scenes/hud.mjs` (the star chart top right that counts the places) ·
`scenes/clips110.mjs` + `data/clips110.json` (interview slots C1–C8) · `docs/pictures.tsv` (what every row shows, type, marks).

Checks: `tools/textcheck.mjs` (type in the subtitle band or cut by the frame edge; header has the call for the whole film), `tools/calm.py`,
`tools/smooth.py`, `tools/seam.mjs`, `tools/balance_check.mjs`. Renders never go into the repo (work folder /tmp/f110/pic/).

Picture only: no subtitles burned in (the final mux does that), the bottom 18 % (y > 880) carries no type.
Interview clips (v4: all 8 in): `bash audio/make_clipdir.sh` (the 8 checked clips from the private list in the project folder + C6.mov) → `bash audio/rerun.sh /tmp/f110/v4/clipsrc`
(sound, timing) → `python3 -I tools/clipframes.py /tmp/f110/v4/clipsrc` → `python3 tools/shots110.py`. clipframes.py writes `$F110CLIPS/<id>/f00001.jpg …`
(default `/tmp/f110/pic/clipframes/<id>/`, 30 fps) from the same trim as the clip's sound (timing.json slots `file_in_s`/`file_out_s`): frame i shows
the source frame on screen at `in + (i + .5)/30` s, so the lips stay in sync whatever the source frame rate. Per clip (audio/clips_cfg.json):
`crop` = the speaker's tile of a call, scaled to full frame (C1, C2) · `card` = a portrait podcast tile, drawn by `scenes/clips110.mjs` as a framed
card on the night ground right of centre (C5, C8) · `picture: "audio"` = no frames, a quote card with the speaker's original sound, the tag
ORIGINAL AUDIO and the clip's waveform `wave.json` (C7: Bridson is never on screen in the source) · nothing = the whole frame (C3, C4, C6).
Over the footage: tag ORIGINAL FOOTAGE · SOURCE (top left, on a soft dark pill), lower third NAME · ROLE. Every clip opens out of a 16:9 window
of its lead-in shot (eC1 … eC8, `toClip` in the scenes; eC8 added in p01.mjs) and pulls back into the next shot.

## Status 2026-12-24, 10:46 UTC: paused, the picture will be rebuilt

- Done and kept: script (`skript/skript-v3.md`), voice, music, the 8 interview clips, timing, mix and subtitles (v4, 23:13.9, `audio/README.md`),
  the render / shard / mux tools.
- To be rebuilt from scratch: everything that draws. That is `engine.mjs` (sky, fog, glow, grain, figures, transitions; it comes from films 02,
  03 and 05), all of `lib/` (base_kit, kit, f10_editorial, f13_kit, f16_kit, f95_kit, f103_kit, f110_kit), all files in `scenes/`, and the camera
  float and carriers in `film.mjs`. The channel requires animation code written with Opus 5.6 at effort max; this film's code was written with
  Opus 5.5 (`../verbrauch.md`) on top of kits from earlier films. Do not carry any of it over; `docs/MOTION.md` and `docs/shots.md` are a record only.
- May stay (no influence on the picture): the row and anchor logic (`rowTimes`, `tools/shots110.py`), `render.mjs`, `tools/shards.sh`, the checks.
- The picture render of v4 (this code, with the clips) was stopped at 24 of 35 shards. There is no v4 master. The only finished master is the one
  below: v3, 21:19, without clips, in the old picture. Nothing is uploaded to YouTube.
- Start again only when the coordinator reopens the film; the new pipeline is tested on #113 first.

## Final master (Motion Director, 2026-12-24)

`/tmp/f110/out/f110_final.mp4`: 2,699,270,911 bytes, H.264 1920×1080 30 fps (38,384 frames, crf 18, preset medium) + AAC 320k 48 kHz,
21:19.48 (video 1279.467 s, audio 1279.48 s = `audio/out/mix.wav`), −14.1 LUFS integrated, −1.3 dBTP, LRA 3.6.
sha256 `0da769b164eae2646beca6e2c72519372259ab2429fcfccd55010a7e84f36042`.
Picture: `tools/shards.sh` (SHARD=1200, JOBS=4, about 59 min) → `/tmp/f110/f110_picture.mp4`. Mux (about 35 min):
`ffmpeg -i f110_picture.mp4 -i audio/out/mix.wav -map 0:v -map 1:a -vf subtitles=data/subtitles_md.ass -r 30 -c:v libx264 -crf 18
-preset medium -pix_fmt yuv420p -c:a aac -b:a 320k -ar 48000 -movflags +faststart f110_final.mp4` (REGELN §14.4).
`data/subtitles_md.ass` = `audio/out/subtitles.ass` unchanged, except that the 34 cues over bright pictures (cream pages, sky) get
`{\fad(120,160)\3a&H00&\bord2.3}` (opaque, slightly thicker outline) so they read on cream. Text and timing are the audio agent's.

fal CDN (a single PUT is capped at 90 MiB): 30 parts of 90,000,000 bytes (`split -b 90000000 -d -a 2`). The CDN refused six raw parts
as "Unsupported file format" (it sniffs the first bytes), so 22, 24, 26, 27, 28 and 29 are stored zips (`zip -0`) holding the raw part.
Reassembly checked end to end (download → unzip → cat → sha256 identical):

    mkdir f110 && cd f110 && curl -sS -O <each URL below>
    for z in *.zip; do unzip -q "$z" && rm "$z"; done
    for f in ./*part*; do b=$(basename -- "$f"); mv -- "$f" "p${b##*part}"; done
    cat $(ls p* | sort) > f110_final.mp4 && sha256sum f110_final.mp4   # 0da769b1…f36042

    https://v3b.fal.media/files/b/0ab7aca2/EL9FQGTtWp-6fszSckP4S_f110_final.mp4.part00
    https://v3b.fal.media/files/b/0ab7aca4/g8ILHAWbkXoS6KUnZncAU_f110_final.mp4.part01
    https://v3b.fal.media/files/b/0ab7aca4/kx5OtFXDucqrgulN4nbBY_f110_final.mp4.part02
    https://v3b.fal.media/files/b/0ab7aca5/qI_sgPVVAiJ7uaqxe1PTd_f110_final.mp4.part03
    https://v3b.fal.media/files/b/0ab7aca5/mynS5vs493J5eP7Lq9t2u_f110_final.mp4.part04
    https://v3b.fal.media/files/b/0ab7aca5/2tMaZbasZisp7B-qIMrJT_f110_final.mp4.part05
    https://v3b.fal.media/files/b/0ab7aca5/cpJz2SjEYy5O-vwef3ZmB_f110_final.mp4.part06
    https://v3b.fal.media/files/b/0ab7aca5/fYG0WAh-E6pC90YAfhpXN_f110_final.mp4.part07
    https://v3b.fal.media/files/b/0ab7aca5/jx-HRBwV3VdiJCKe8O-hg_f110_final.mp4.part08
    https://v3b.fal.media/files/b/0ab7aca5/RHE12m4csyn-IFIh4tGp5_f110_final.mp4.part09
    https://v3b.fal.media/files/b/0ab7aca5/edyrTvtYWA_7cM4CJdZ-d_f110_final.mp4.part10
    https://v3b.fal.media/files/b/0ab7aca9/8rUE-jn7BfHcZ4zi94jGO_f110_final.mp4.part11
    https://v3b.fal.media/files/b/0ab7aca9/8gakdNQM6FRIue2mnfQ4r_f110_final.mp4.part12
    https://v3b.fal.media/files/b/0ab7aca9/-BBoFSpguQWSmWN2AGNK5_f110_final.mp4.part13
    https://v3b.fal.media/files/b/0ab7aca9/e_J24y6dbNvbURr_7NYYV_f110_final.mp4.part14
    https://v3b.fal.media/files/b/0ab7aca9/466C7Eu5WkuDI8lrXf8pi_f110_final.mp4.part15
    https://v3b.fal.media/files/b/0ab7acaa/eJOdmVPDvXYtws2ECP4bF_f110_final.mp4.part16
    https://v3b.fal.media/files/b/0ab7acaa/jXxzGxMlEm3VOP6sqVskv_f110_final.mp4.part17
    https://v3b.fal.media/files/b/0ab7acaa/jIKzrRBKfb4V8_k-c4cpW_f110_final.mp4.part18
    https://v3b.fal.media/files/b/0ab7acaa/N5NQ3vEEyAVBVZqCpFszQ_f110_final.mp4.part19
    https://v3b.fal.media/files/b/0ab7acaa/ppQ-XHO05JszrF7DYg9XE_f110_final.mp4.part20
    https://v3b.fal.media/files/b/0ab7acb2/10F80-DqtK2BcJtOpOHh2_f110_final.mp4.part21
    https://v3b.fal.media/files/b/0ab7acb7/tLba7Pt_aWcG1sR7aj0s3_f110_final.mp4.part22.zip
    https://v3b.fal.media/files/b/0ab7acad/VpuNiQ-UNRs_WdnoUJTO7_f110_final.mp4.part23
    https://v3b.fal.media/files/b/0ab7acba/eZK2fqfXXk2R4nD1THZuo_f110_final.mp4.part24.zip
    https://v3b.fal.media/files/b/0ab7acad/rCku6sJaOfQEYD81LEi6-_f110_final.mp4.part25
    https://v3b.fal.media/files/b/0ab7acba/Z3VMP6tPCadRsyRdzDtPW_f110_final.mp4.part26.zip
    https://v3b.fal.media/files/b/0ab7acba/XOBfyEs4F7UsDlhiX0QsY_f110_final.mp4.part27.zip
    https://v3b.fal.media/files/b/0ab7acba/DnBv-wGW5CbPwgQhso6dr_f110_final.mp4.part28.zip
    https://v3b.fal.media/files/b/0ab7acba/FQyZ8lYX_hnYq_J_nTAqI_f110_final.mp4.part29.zip
