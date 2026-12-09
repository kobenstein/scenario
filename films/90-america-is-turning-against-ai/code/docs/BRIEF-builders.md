# Film 90 · BRIEF for the three builders (B1 · B2 · B3)

**First load the skills (binding):** `anthropic-skills:scenario-motion` (wins on conflicts), `anthropic-skills:world-class-motion-design`,
`anthropic-skills:fluid-motion-design`, `anthropic-skills:motion-director-gates`, and `dataviz` for every number graphic. Then read, in this order:
1. `docs/MOTION.md` (leitbild, DNA, colour code, the three brakes, carrier map, gates, do-not-repeat list),
2. your rows in `docs/shots.md` (binding: one row = one sentence = one picture; column "zeigt wörtlich" is what is on screen),
3. `scenes/c01.mjs` (the quality bar and the code pattern),
4. `lib/f90_kit.mjs` + `lib/base_kit.mjs` (the kit; read the header comment of every function you use),
5. REGELN `/mnt/project-files/scenario/schreibraum/REGELN.md` §13 + §14,
6. the script `/mnt/project-files/scenario/film-90-sanders-notstand/skript-v3.md` (final after the fact check), `faktencheck.md`,
   `faktenzettel-2026-12-03.md`, `clips-update-2026-12-08.md`. They are the source of every number, name, date and quote on screen: **invent nothing**.
   Posts and documents are rebuilt with name, handle, date and the exact wording (no screenshots, no logos).

Release Wed 9.12. 17:00 Vienna. A clean, clear, well-paced chunk beats an ambitious unfinished one.

## 1 · The split (real VO `audio/timing.json`, 683.8 s, clip slots of 8.12.; `python3 tools/shots90.py` prints the starts, `data/rows.json` has every row time)
| builder | files you create | chunk · rows | film time | length |
|---|---|---|---|---|
| LEAD (done) | `scenes/c01.mjs` | c01 · H.01–H.16 + C1 | 0:00.0–1:04.0 | 64 s |
| **B1** | `c02.mjs` · `c03.mjs` · `c04.mjs` (+ `lib/f90_b1.mjs`) | c02 · 1.01–1.24 (MR 1) · c03 · 2.01–2.23 + C3 · c04 · 2.24–2.34 + C5 (MR 2) | 1:04.0–4:45.8 | 222 s |
| **B2** | `c05.mjs` · `c06.mjs` · `c07.mjs` (+ `lib/f90_b2.mjs`) | c05 · 3.01–3.20 · c06 · 4.01–4.19 + C4 · c07 · 4.20–4.34 (MR 3) | 4:45.8–8:26.2 | 220 s |
| **B3** | `c08.mjs` · `c09.mjs` · `c10.mjs` (+ `lib/f90_b3.mjs`) | c08 · 5.01–5.12 · c09 · 5.13–E.06 + C6 · c10 · E.07–E.20 + END | 8:26.2–11:23.8 | 178 s (the last 15 s are ONE calm end picture) |

Chunk starts: c02 1:04.0 · c03 2:27.0 · c04 3:46.2 · c05 4:45.8 · c06 6:12.2 · c07 7:28.6 · c08 8:26.2 · c09 9:22.8 · c10 10:25.5 (they move if the audio agent re-times: always take `python3 tools/shots90.py`).
The builder borders are the mid-roll cuts 2 and 3 (hard cuts with a rhyme, no shared frame needed except the one in §4).

You own ONLY your files. Never edit `lib/f90_kit.mjs`, `lib/base_kit.mjs`, `film.mjs`, `engine.mjs`, `render.mjs`, `scenes/c01.mjs`, `scenes/clips.mjs`,
`audio/` (the audio agent's), `tools/shots90.py`, `data/`. The one shared file you may APPEND to: `scenes/hud.mjs` → `TAGS` (your tag lines, in film
order, under your comment). Missing kit part → build it in your own `lib/f90_bN.mjs` on top of the kit and say so in your report. Row wording wrong
for a picture? Keep the row, build the closest honest picture, say so in the report.

## 2 · Code pattern (see c01)
```js
import * as K from '../lib/f90_kit.mjs';
export default async function c02(Tm, R) {
  const S1 = { id: '1.01',                       // the row this shot starts on (film.mjs anchors it on the VO)
    pre: .35,                                     // optional: start this many seconds BEFORE the row's first word
    out: { k: 'iris', lead: .5, dur: 1.05, c: (t, s) => [x, y, r0] },   // the carrier into the NEXT shot (portal | pull | iris | slide | fn | cut)
    draw(ctx, t, s) { /* pure function of t. s.a/s.b shot window · s.r('1.03') row start · s.w('Trenton') phrase start (searched from the
                         shot start; 2nd arg nth) · s.we(…) phrase end · s.T.clip('C3') → {start,end} · s.R all rows */ } };
  return [S1, …];
}
```
- **Anchor on row ids and phrases, never on seconds.** Every onset sits on its word: `K.span(t, s.w('word') - .1, s.w('word') + .35)`.
- **One picture per sentence; a zoom is not a new picture.** A shot may span several rows when ONE object changes (c01: the booth through H.02–H.06);
  a new shot when the place or graphic changes, and then the boundary has a carrier out of the old picture (§13.5a, column "Träger → nächstes").
  **Never invent a recurring object**: the carrier always comes from the picture before and turns into the next.
- Camera: `K.view(ctx, cam, depth, fn)` (parallax planes; cam `{x, y, z, fx, fy}`). **Never `ctx.setTransform` / `resetTransform`**; no
  `Math.random` / `Date.now`; no canvas, pattern or image created per frame. Everything drifts a little, always (no frozen frames).
- Subtitle band: nothing important below y 860. Tag line top left belongs to the HUD: keep x < 960, y < 100 free.
- Type: `K.big` (serif, mixed case, gold `warm .9` only for the ONE key word), `K.caps` (labels), `K.T` (plain), `K.wordsIn`, `K.quote`
  (original wording), `K.post` (rebuilt posts), `K.nameCard` (every person named on screen), `K.source` (source line bottom left, y 838).
- Colour code (MOTION.md): you = amber/yellow coat · machines, labs, data centers = cyan · public, ballots, votes = gold · state, law, courts = steel.
  BRAKE 1 amber dot ● · BRAKE 2 cyan step line · BRAKE 3 steel tick box. **No red, no party colours, no flags, no logos.**
- **Bild-Check §13.14 on every still:** figures upright (no lying, no tilted bodies), no overlapping paths or labels, palette strict.

## 3 · Kit API (`lib/f90_kit.mjs`; gallery `node tools/kit90.mjs /tmp/claude-0/f90/kit` → contact sheet `/tmp/claude-0/f90/kit.jpg`)
- World: `town(ctx,t,{cam,door,lights,dc,you,figures,lines,sign,a})` → `{door,station,dc,you}` (the leitbild: polling station + flat data center) ·
  `TOWN` · `dataCenter(ctx,x,y,w,h,t,{glow,vents})` · `booth(ctx,t,{cam,lamp,ballot:fn,pen:{lift,at,swing},hand})` → `{ballot,tip,shelf}` · `BOOTH` `BALLOT`.
- Paper: `ballotFace(ctx,t,w,h,{head,words,yes,no,strike,rewrite,wipe})` · `paperCard(ctx,x,y,w,h,t,fn,{u,rot})` · `card55` · `urn` ·
  `report(ctx,t,{x,y,w,h,open,title,org,date,u})` → `{page}` · `REPORT0` · base `doc`, `postCard`, `stamp`, `clipboard`.
- Washington: `senate(ctx,t,{cam,speaker,board})` → `{lectern,card,board}` · `senator` · `front(ctx,x,y,w,'court'|'white'|'capitol'|'cityhall',t,{lit,label})`.
- Time and brakes: `weekClock(ctx,t,{x,y,r,day,lit,levers,labels})` + `DAYS` · `lever(ctx,x,y,s,t,{pull,col,two,pull2})` · `brakeBar` ·
  `lanes(ctx,t,{x0,x1,y,gap,pos,r,brake})` · `BRAKES` · `brakeSign` · `chapterCard(ctx,t,i,u,{x,y,out,who})` · `chapterBar(ctx,t,cur,u)`.
- Text plates: `post` · `quote` · `titlePlate` · `labPlate(ctx,name,x,y,u)` (lab names in type only) · `locator(ctx,t,'TRENTON'|'PIQUA'|'CLARKSVILLE'|'MISSOURI'|'NEWYORK',{x,y,s,u,sub})` → `{dot}`.
- Figures: `you(ctx,x,y,h,o)` (yellow coat) · `others(ctx,t,x,y,n,h)` · base `du`, `person` · machine = base `machine(ctx,x,y,r,t,{think})` (cyan disc).
- Easing `rise expoOut sineIO quartIO back bump span lerp clamp drift` · carriers `portal pull iris slide` (via `out`).
- Clips: `import { clipPlate, CLIP_RECT } from './clips.mjs'` → `clipPlate(ctx, t, s.T, 'C3', fromRect, m)`; open the plate from the object
  named in the row (`m = K.span(t, s.r('C3') - .6, s.r('C3'))`), fold it back after the slot into the object in "Träger → nächstes". Nothing else
  moves during a clip. The slot shows footage, a placeholder, or (mode 'card' in `data/clips.json`) a quote card: you do nothing different.
  **Clip state 8.12.** (`clips-update-2026-12-08.md` incl. Nachtrag): slot lengths C1 12.2 · C3 4.5 · C4 7.8 · C5 12.1 · C6 5.7 s; all five are
  real footage. C3 "If we can't align it, we should not build it. It's pretty straightforward." (THE AXIOS SHOW logo stays visible) · C4 NEW
  sentence "… AI could escape human control and threaten the very existence of humanity." (on-screen line "…AI could escape human control…") ·
  C6 first sentence only · C2 Amodei stays a quote card in row 2.06.
  The slot lengths come from `audio/timing.json` (audio agent); never hard-code them.

## 4 · Seams (both sides draw the SAME call at the boundary)
| seam | at | shared frame | owner of the move |
|---|---|---|---|
| c01 → c02 | 1.01 − .35 s | `import { hookEnd } from './c01.mjs'` → `hookEnd(ctx, t)`: the three lab plates (ANTHROPIC · OPENAI · MICROSOFT AI) over their cyan discs with closed clamps, on the night ground, as at the end of H.16. c01 ends on exactly this (`out: cut`). c02's first shot `{ id: '1.01', pre: .35 }` starts with `hookEnd`, then slides the three discs to the left half and lets ONE ballot rise on the right (IN COMMON?). | B1 |
| MR 1 c02 → c03 | after 1.24 | HARD CUT: the brake lever beside the middle lane (`K.lever`, pivot ≈ 960, 560) → the week clock, its hand on MON (rhyme: lever handle = clock hand, same place and angle). | B1 |
| MR 2 c04 → c05 | after 2.34 | HARD CUT on the report: c04 ends on `K.report(ctx, t, { open: 0 })` at `REPORT0` (a plain closed cover in the light, a ? beside it); c05 `{ id: '3.01' }` starts on `K.report(ctx, t, { open: 0, org: 'ANTHROPIC', title: 'When AI builds itself', date: 'JUNE 2026' })` at the same place and opens it. | B2 (B1 must end exactly on REPORT0) |
| MR 3 c07 → c08 | after 4.34 | HARD CUT on the pivot: the two-handle lever of 4.33/4.34 has its pivot at (960, 520), a gold dot r 11. c08 `{ id: '5.01' }` draws `K.locator(ctx, t, 'PIQUA', { x, y, s })` with x, y chosen so the returned `dot` is (960, 520) (call once with `a: 0` to measure). | B3 (B2 must put the pivot at 960, 520) |
| c03 → c04, c05 → c06, c06 → c07, c08 → c09, c09 → c10 | inside one builder | your own carriers (column "Träger → nächstes"). | each builder |
| the end | END | c10 holds the end picture (booth lamp, the pen on its chain swinging slowly, the far data center line; left and right thirds free for the end cards) until `s.T.duration`; nothing new starts after E.20. | B3 |

Anchors (leitbild visits) use the kit, never a copy: 1.19 the booth with the pen (B1, `K.booth`), 5.04 your own town (B3, `K.town`), E.09 the booth
(B3), E.10–E.18 the leitbild again a little further back (B3, `K.town`; type AMERICA ISN'T TURNING AGAINST AI / IT'S TURNING AGAINST NOT BEING ASKED).

## 5 · Checks per chunk, before you report (MOTION.md gates)
```bash
cd /home/user/scenario/films/90-america-is-turning-against-ai/code
node render.mjs --snap <t1>,<t2>,… --dir /tmp/claude-0/f90/bN/snap && python3 tools/sheet.py /tmp/claude-0/f90/bN/snap /tmp/claude-0/f90/bN/sheet.jpg 4   # every 0.33 s + every boundary; LOOK at it
WORK=/tmp/claude-0/f90/bN/sh SHARD=640 JOBS=2 tools/shards.sh /tmp/claude-0/f90/bN/c02.mp4 <start> <end>   # 4 cores are SHARED: JOBS=2 at most, long renders in the background
python3 tools/calm.py /tmp/claude-0/f90/bN/c02.mp4 --sub 170 ; python3 tools/smooth.py /tmp/claude-0/f90/bN/c02.mp4 <start>
ffmpeg -v info -i /tmp/claude-0/f90/bN/c02.mp4 -vf freezedetect=n=-60dB:d=0.3 -f null - 2>&1 | grep freeze
node tools/seam.mjs --at <t of every shot boundary> --dir /tmp/claude-0/f90/bN/seam
```
While other chunks are missing the film keeps drawing the last built shot: render only your own range. Renders never into the repo, nothing > 1 MB in
git, nothing into /mnt/project-files. Commit only your files (`git add <paths>`) to `claude/project-thread-ut068d`; `git pull --no-edit` before every
commit; on a rejected push `git fetch && git merge`, never force.

**Acceptance question per section (answer it in your report, yes/no + one line):**
- c02 (Act 1, Trenton → the race): *Does a viewer who never heard of Trenton understand in pictures that the town was not asked, and why three labs racing is the problem?*
- c03 (Mon–Wed): *Can the viewer follow the week on the clock, day by day, and tell which lab did what (delay, post, quote) without reading a sentence?*
- c04 (the critical moment): *Does the doubt (stock price, money, mixed motives) read as fair, not as a verdict, and does the cover land clean on MR 2?*
- c05 (what they saw): *Is "> 4/5 of the code" and "the sealed box" understood as a picture, and is IN COMMON a clear rhyme with 1.01?*
- c06 (the three brakes): *Can the viewer name the three brakes after one viewing (sign + colour + name), and is each chapter card unmistakable?*
- c07 (none alone): *Is it clear why no brake works alone, and does the two-handle lever say "both parties" without words?*
- c08 (Piqua → your call): *Does the viewer see the ladder from their own town up to the state, and know the one thing they can do?*
- c09 (Washington reads results → Altman): *Do the votes visibly move both parties, and does C6 stand against Altman's own plan?*
- c10 (society is you → end): *Does the close return to the booth and the leitbild calmly, with the kernsatz readable and 15 s of clean end picture?*

Report back: chunks built, contact sheet paths, calm/smooth/freeze numbers, the acceptance answers, kit wishes, rows whose picture deviates and why.

## 6 · Notes per builder
- **B1:** 1.02 and 1.10 use `K.locator` (TRENTON, CLARKSVILLE); the Trenton site rises as cyan scaffold lines out of a field (no tower, no fence).
  The petition, the court and the vote share (79.68 %) are dataviz: one bar, one hue, direct label, source line. 1.19 is the booth anchor
  (`K.booth`, your hand lifts the pen, WHO DECIDES?). 1.21–1.24 the race: `K.lanes` (abstract, no podium), MR 1 on the lever. c03 is the week:
  `K.weekClock` throughout, the hand steps day by day (`back` + a small flash), ticker strip for +16 %, Altman's post with `K.post` (exact wording;
  the full line per the clip update: "I love technology, and I love technological acceleration, but I love people more."), the C2 quote card in
  2.06 (`K.quote`, Amodei, "We will slow down as much as necessary in order to make sure that every successive AI technology that we release is
  actually safe."), C3 Suleyman, Sanders in `K.senate`. The Anthropic delay: "by at least six weeks, from November to January", source
  DARIOAMODEI.COM. c04: the stock line, Sacks post, the $500M ring, `K.front(…'white')`, Kratsios + C5, Axios line (AXIOS, DEC 2; the headline
  "AI leaders beg: Stop us, please!"), end on REPORT0.
- **B2:** c05 the lab desk: one wide flat screen, code blocks written by a cyan cursor (> 4/5 OF THE NEW CODE · AS OF MAY 2026), the sealed box, the
  internet, 15 computers; subscribe 1 is a scene (S), quiet, no QR. c06 is the chapter part: `K.chapterCard` for BRAKE 1/2/3 (rows 4.07, 4.12,
  4.15, flag K) and `K.chapterBar` top right while inside a chapter (§13.12: the bar never covers the HUD tag, x ≥ 1380). 4.01 the speech page
  opens into C4. c07: signs side by side and tipping (4.20/4.21), the silo vs chips tile (flat top view, no hatch), 10^25 as ONE line on a log
  axis, the bill sheet with `K.doc`, the two-handle lever for MR 3 (pivot at 960, 520).
- **B3:** c08 Piqua (council table, three upright silhouettes, the recall), 5.04 your own town is the leitbild anchor (`K.town`), signature /
  meeting / vote as three small icons on one path, the ladder town → county → state → Washington (vertical, steel), 99-1, New York 3 days.
  c09: Hawley, the moratorium (≈ sign), VOTES move both parties (two blocks in neutral night tones, labels only), the president's post (Truth
  Social, Aug 31, 2026 per v3), the balance = a thin beam of light (not a scale object), Altman name card → C6. c10: the post (SOCIETY marked), the
  committee table folding away, E.09 the booth, E.10–E.18 the leitbild with the kernsatz and subscribe 2 / WAITLIST · PINNED COMMENT, E.19–E.20
  the empty booth, END 15 s.
