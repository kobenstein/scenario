# Film 108 · MOTION (picture plan)

**Through-line:** the LEITBILD of thumbnails A/C: a giant pen of gold light writes behind a long low wall (the page stays hidden), its
sound rises as gold rings, you stand tiny in the yellow coat, Astra's cyan eye listens from the sky. It opens the film (H.01), returns
for the question (H.12, 7.01), both subscribe calls (3.09, 7.23) and closes it ("Hello World", END = 15 s calm picture for the end screen).

**Colour code:** machine/Astra = CYAN (eye, waveforms it reads, tracking dots, its answers, its wireframes) · people, hands, human checks
= AMBER · the leitbild pen, sound and stamps = GOLD · documents = cream paper (verbatim excerpts only) · real X posts = their own
screenshots (official embed, dark), handle line above, the spoken key phrase marked on the word.

**Wow moment:** 7.09–7.12, THE BLUE OCEAN: the eye sweeps a night sea like a lighthouse, this film's uses light up as islands, the camera
pulls back to countless dark islands (EVERY TRADE · EVERY HOBBY), you reach one in a small boat with an amber lantern (AN AFTERNOON).

| chunk | rows | pictures | carriers out |
|---|---|---|---|
| c01 | H.01–H.21 | leitbild → desk, hand, viewfinder, "Hello World", F01 → question → timeline of posts → the list + F06/F04/F07 | portal · pull into eye · cut ON THE LINE (H.13's time line starts exactly on H.12's wall line, then glides) · slide · portal into eye |
| c02 | 1.01–1.04, K1/K1e | eye + W11 · transcript/frames vs streams · launch frame, 3 tracks | iris · portal · openFn (clip) or iris |
| c03 | 2.01–2.15 | car on the night road (thumb B) · F02 + CV joint · mechanic's warning · sound line/secret · typing test F06 · mute | iris · slide · slide · portal · slide · iris |
| c04 | 2.16–2.21 | gold guitar → Georgios + F04, Little Wing, live recording, tab · you film your song | slide · portal into phone |
| c05 | 3.01–3.11, K2/K2e | IT SEES eye · golf swing (IK arms, cyan trail), answers · knee · drone footage + inset zooms + F10 · subscribe | iris · cut/openFn · slide · pull into eye · iris |
| c06 | 4.01–4.07, K3/K3e/f | IT BUILDS house lines · F14 listing → floor plan, models ✗/✓ · spinner on screen → printer ×2 | portal · slide · slide/openFn · iris |
| c07 | 5.01–5.14 | ship sinks · chart (reported ×, copper, 1985 README quote, field lines, 18.44 → 1.26 km) + F18 (elided, never "found") · README · arms + cube + F19 → F19b | pull · slide · slide · iris |
| c08 | 6.01–6.15, K4/K4e–g | balance · help page · pitch + F11/G01 · Every title · two circles | slide · slide · slide · slide/openFn · iris |
| c09 | 7.01–7.22 | leitbild question · OpenAI asks · sonar glasses + F07 · blue ocean (wow) · your phone · the list, longer | slide · slide · iris · portal · slide · pull |
| c10 | 7.23–END | subscribe · waitlist · Hello World finale · END | portal · slide · cut (same camera) |

**Not to repeat:** stamps never red (gold/cyan/amber only) · no robot/brain/face for the machine · no type in the subtitle band (y > 860)
· HUD source tag top left (scenes/hud.mjs) · never "found" on screen for the Vedamore (stamp MAYBE THE VEDAMORE, list "points to a
lost ship"; the VO's "may have found" stays spoken only) · post cards show the embed as X renders it (truncated with "…"; left-out
lines become one "…" row via `elide`), never retyped text · two labels never share one spot at the same time (hand over, no overlap)
· names on the ocean drawn after the islands.

**Master:** `ffmpeg -i f108_picture.mp4 -i mix.m4a -vf "subtitles=subtitles.ass" -map 0:v -map 1:a -c:v libx264 -crf 18 -preset medium
-pix_fmt yuv420p -r 30 -c:a copy -t <duration> -movflags +faststart f108_master.mp4` (mix.m4a is AAC 48 kHz / 256k already), then the
§14.4 check (3 frames with speech, band y > 860; script used for #108: /tmp/claude-0/f108/subcheck.py, same logic as tools/final.sh subcheck).
