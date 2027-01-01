# Film 126 · Die festen Figuren und wie man sie benutzt

Bögen zum Ansehen: `docs/robot.jpg`, `docs/hands.jpg`, `docs/home.jpg`. Unter jedem Bild dort stehen die Angaben, die es erzeugen. Zahlen in Klammern sind Zeilen der Bildliste. Nichts davon neu zeichnen, die Figuren sehen im ganzen Film gleich aus.

## A · Die Maschinen · `lib/robot.mjs`
Einheiten: 1000 = seine Höhe, Füße bei y = 0, y nach unten. Größen: du 250, er 780, Stange 210. Alles hängt nur an `t` und den Angaben.

**`giant(ctx, x, y, h, {…})`**: x, y = Boden unter ihm, h = Höhe im Stehen.
- Drehung `yaw` in Grad: 0 von vorn, 90 nach rechts, 180 von hinten, −90 nach links. Nur der Kopf: `turn, nod, tilt` −1..1.
- Körper: `bow, lean, tip` im Bogenmaß (`tip` 1.5 = liegt) · `crouch, sit, fours, wide` 0..1 · `seat` Sitzhöhe (175, Stuhl 83, Bordstein 25) · `sway` in Einheiten.
- Gang: `amp` 0..1, `ph = Weg / (GIANT_STRIDE * h)`. Dann rutscht kein Fuß.
- Gesicht: `eyes` 0..1 **nur mit einem Menschen darin**, `think` 0..1 = drei Punkte in Cyan, sonst dunkel.
- Licht: `l, r` 0..1 an der linken und rechten Kante, `shade` (.55 Tag, 1 Gegenlicht), Farbe `light`, `ground` 0..1 = kurzer Schatten an den Sohlen, weg vom Licht, `cast: [x, z]` von Hand.
- `mode`: 'solid' · 'flat' (`tint`, `eyes`) · 'blueprint' (`power` 0..1 von den Füßen zum Kopf, `heart` 0..1, `paper`) · 'glass' (`level` 0..1, `inside(ctx)`).
- `chest`: Angaben von `chestDoor` oder `fn(ctx)`, die auf das Brustfeld malt. `only: ['head','torso','legs','left','right']`.
- Objektiv: `eye` (430), `far` (3400, kleiner = steiler), `pitch`.

**Haltungen** `...POSE.name`, dazwischen `...mixPose(POSE.a, POSE.b, u)` (u etwas unter 0 holt aus, etwas über 1 schwingt über): stand · brush (H.01) · wave · hello (4.67) · offer · hip · behind (1.42, yaw 180) · level (5.47) · clipboard (1.40) · bowl (1.07, 1.11) · scrub (1.14, yaw 50–90) · sink (5.45) · stoop (5.48, 5.53) · press (5.57, 5.58, `right.on` = Punkt der Klingel) · sit (3.19) · lap (5.40) · kerb (derzeit in keiner Zeile, yaw 180) · shoulder (5.13) · fallen (3.47) · waagrecht in der Luft (3.35) mit `tip` um 1.4.

**Arme** `left`/`right` = Seite im Bild, wenn er uns ansieht. `ARM`: brush, wave, offer, stop, hip, behind, carry, chest, hug, show, board, note, lapSide. Wischen: `right: wipe(u)`. Eigener Arm: `{ at | to | on: [x, y, z], fingers, palm, elbow, loose, hand, holds(ctx) }` (`at` hängt an der Brust, x nach außen; `to` am Boden; `on` ein Bildpunkt in seinen Einheiten). `hand`: rest, flat, open, fist, grip, point, pinch. `{ mix: [a, b, u] }` schwingt um die Schulter. `holds`: Ursprung im Griff, Stiel entlang y, Kopf bei −y. Klobürste aus `things.mjs`: `(c) => brush(c, 0, -75, 235, { roll: -90, loose: .35 })`.

**Punkte** `giantAt(x, y, h, dieselben Angaben)`: `hands.left/right { grip, palm, tips[5], wrist, elbow, shoulder, angle, scale }` · `shoulders.left/right` (dort sitzt eine kleine Figur) · `eyes`, `head { x, y, r }` · `chest { x, y, scale, seen, spot(x, y, out) }` (Faden, Tür, Schild) · `feet { heel, toe, ankle }`, `knees`, `waist`, `back`, `joints`.

**Nah**
- `giantBelow(ctx, x, y, h, {…})` H.09, H.10, 4.65: x, y = Gürtel, h = Gürtel bis Scheitel, gibt `giantAt` zurück. Der Hook (H.09) stellt ihn seit der Kritik über `stillThere()` auf, siehe Abschnitt D.
- `giantHead(ctx, x, y, w, { …, reflect(ctx, { w, h }) })` 2.65, 5.08.
- `giantBack(ctx, { vents, screw 0..1, text, sweep -1..1 })` H.08, immer bildfüllend, `LAST_SCREW` = Startpunkt.
- Socken H.11, 1.28, 5.31: `giant` mit h 1900–5200, `only: ['legs'], eye: 60, far: 1100`; Ferse `yaw 125, eye 120`.
- Fahrt auf die Tür H.21: `a = giantAt(0, 0, h, o).chest`, dann `giant(ctx, 960 - a.x, 560 - a.y, h, o)`.

**`chestDoor(ctx, x, y, w, {…})`**: x, y = Mitte, Höhe = w * 1.73. `seam` 0..1 · `open, handle, light, shoes` 0..1 · `hinge` 'left'|'right' · `inside(ctx, { w, h })`, Ursprung Mitte der Schwelle · `sign` Text oder `[[Text, 0..1], …]` · `label` Name mit kleiner Lampe · `intercom` 0..1.

**`pilot(ctx, x, y, h, {…})`**, der Mensch am Steuer: `pose` stand, steer, walk, climb, wave, point, lean, sit, wall, open, hush, glide oder `{ mix: [a, b, u] }`; `yaw, sit, seat, glow, glasses, hair 'short'|'bun', tint`. Gang mit `PILOT_STRIDE`. Leiter: yaw 180 oder 90, `y = Fuß - 2 * RUNG * h * ph`. Punkte `pilotAt`.

**`thread(ctx, von, nach, {…})`**, der Faden: `slack` 0 = straff, `sway` px, `pulse` 0..1 oder Liste, `glow, grown` 0..1, `width`. `nach = null` mit `length` = abgeschnitten. `threadAt(von, nach, u, {…})` = `{ x, y, angle }`.

**`pole(ctx, x, y, h, {…})`**, die Stange: `yaw, lift, out, twist, droop` 0..1, `grip` −1..1, `look, nod, screen(ctx, { w, h }), shine, light, lamp, tag, spin, hat(ctx), door, note, roll, holds, tint, ground, tone`. Punkte `poleAt`. Der Hut ist nur bei yaw 90–120 zu sehen.

**Vorsicht:** H.01 nicht mit yaw −8 (blaue Bürste verschwindet vor blauer Wand), sondern `yaw 40, turn -.95` · kein Oval unter den Füßen: `ground` plus `castShadow`/`floorShadow` mit derselben Figur in `mode: 'flat'` · `kerb` nicht bei yaw 120–150 und 210–240, `fours` nicht von hinten.
**Schwach:** 51–72 ms bei 900 px, bildfüllend 170–290 ms · kleine Sprünge beim Drehen im Sitzen (etwa 50, 86, 233, 273°), von unten bei 255, `behind` bei 336, Kippen und Gehen auf allen vieren unruhig · clipboard, level, lap, stoop, kerb nur als Standbild geprüft · in H.09 verschmelzen die Finger im Gegenlicht, für echte Nahaufnahmen `hands.mjs` nehmen · das Ungeschickte muss aus der Bewegung kommen.

## B · Hände und Dinge
**`hand(ctx, x, y, size, {…})`** aus `lib/hands.mjs`: x, y = Handteller, size = Handgelenk bis Spitze des Mittelfingers in px.
- `kind`: 'human' (Standard, mit `look: WHO.you.look`), 'robot', 'glove' (Glas in Cyan; `limp`, `glass` 0..1), 'soft' (hell, ohne Gelenke), 'light' (Bernstein, der Mensch am Steuer), 'pilot' (nachtblauer Stoffhandschuh), 'child' (kurze runde Finger, size etwa 0,6 einer Erwachsenenhand).
- `side` 'right'|'left' · `yaw` 0 Handteller, 90 Daumenseite, 180 Rücken · `roll` im Uhrzeigersinn · `pitch` −40..40. Finger nach links, Teller nach unten = yaw 90–112, roll −84..−92. `elbow: [x, y]`. `t` in Sekunden = lebendige Finger.
- `l, r, top, under, shade` 0..1. `tips: { colour, index: 1, … }` färbt Fingerkuppen (2.23, 2.25). `look: flatLook('#…')` = Schattenriss.

**`POSE.`** open spread flat relaxed bowl pat rest hover reach fist knock thumb point knuckle scissors press snap snapped grip mic bottle mug hook knife pinch pinch3 fine fold phone phoneUp phoneFar clasp limp. Mischen `mixPose(a, b, 0..1)`; Finger nacheinander `roll(a, b, t, { from, dur, lag, first: 'index' })`; Winken `...wave(t)`. H.03 Knopf drücken: `kind: 'robot', pose: mixPose(POSE.press, POSE.point, .45), yaw: 104, roll: -84`.

**Helfer** (alle mit `kind`): `handPath(x, y, size, o)` Umriss · `handAt(…)` Fingerpunkte · `aim([x, y], 'index'|'middle'|'grip'|…, size, o)` wo die Hand stehen muss · `changeHand(ctx, x, y, size, u, { from: { look }, pose })` Haut wird von den Kuppen her Roboter, ganze Hand bei u ≈ .35 · `handInHand(ctx, x, y, size, { holder: { kind }, held: { look } })` (5.10, 5.11; nicht mit 'child', nicht für 2.56).

**Halten:** `hand(…, { pose: POSE.grip, holds: brush.held({ loose: 1 }) })`, allein `brush(ctx, x, y, size, { roll, tilt, turn, l, r, top, under, shade, flat })`. Hängendes `yaw: 120, roll: 170, pose: POSE.pinch3, grip: { way: [0,-1,0], front: [0,0,1] }`. Koffer `POSE.hook, yaw: 180, roll: 180, grip: { way: [1,0,0], front: [0,0,1] }`. Zwei Hände an einem Ding: beide mit `only: 'behind'`, dann das Ding, dann beide `only: 'before'`. Fallen lassen `letGo(ctx, x, y, size, t, { from: .2, pose, open, holds, aside, spin })`, die Hand bleibt still (2.55): `...LYING, open: LYING.pose`.

**Dinge** `lib/things.mjs`: brush {loose, off, tape} · brushHead · sock {foot 15..90, wet, fat, sway} · socks · goggles {glass(q, i), glow, strap 'none'|'slack'|'hung'} · pillBottle {fill, cap, label(q)} · bucket {handle 0..90, water, foam} · clipboard {page(q), lift}.
`lib/hands_props.mjs`: knife · match {lit, burnt, t, up} · matchbox {open, sticks, face} · phone {screen(q), tint} · microphone {foam} · keys {sway} · tile {face, dots} · lever {foot: [x, y]} · chain (allein `chain(ctx, punkte, size)`) · note {size, colours, face, behind} · controller {sticks} · suitcase · sponge (turn 180 = grüne Seite) · plateDish (tilt 70..90 = von oben) · mango {cut}.

**Falten** `lib/hands_fold.mjs`: `foldAndPat(ctx, x, y, w, t, { robot: 0|1, look, second, elbows })` (x, y = Mitte der Tischkante unter dem flachen Tuch, w Breite des flachen Tuchs, gefaltet liegt es zwischen x − w/2 und x; Zeiten `FOLD`: hebt .3, liegt 1.9, Klapse 2.72 und 3.30, fertig 4.1; derselbe Aufruf mit `robot: 1` ist deckungsgleich, Werte dazwischen = der Wechsel läuft den Arm hinauf) · `patTowel(ctx, x, y, w, t, { robot, look, alone, elbow })` ganz nah, berührt bei .22 und .80, ruht ab 1.5 (2.15, 5.46), `alone: true` = nur das Tuch gibt nach. `lib/hands_cloth.mjs`: `towel(ctx, x, y, w, { layers })`, `label(…)`.

**Zusammen** `lib/hands_together.mjs`: 2.56 `layInto(ctx, x, y, size, u, { squeeze, yours, open })`, u 0..1 über etwa 2,4 s, dann `squeeze: .6 * Math.sin(t * 1.6)`, die helle Hand bewegt sich nie · 2.52 `hand(ctx, x, y, size, { ...LYING, yaw, roll })`, nur yaw 75→38, roll 60→90 · H.15 `puppets(ctx, x, y, size, t, { act, apart: .66, below: 1.4, grown, pulse })`, am stärksten bei t ≈ .26 · 3.23 `playing(ctx, x, y, w, { sticks: [[x, y], [x, y]], roll, look })` · H.14, 5.30 `worn(ctx, x, y, size, { way: 'table'|'nail', fill: 0..1, into: 'light'|'robot'|'glove', sway })`.

**Vorsicht:** Mensch in fist/point nicht langsam durch yaw 225–255, grip nicht durch 66–76, sonst sind robot, soft, glove und child rundum sauber · blaue Dinge gehen auf blauem Grund unter, sie brauchen warmes Licht · Finger, die `holds` ganz verdeckt, können eine körnige Naht zeigen. **Tempo:** 28–56 ms bei size 600, soft 61, `puppets` 65–89, `layInto` 80–92.

## C · Dein Zuhause · `import * as home from '../lib/home.mjs'`
Immer `const D = home.frontDoor({…}); D.back(ctx, t); /* Figuren */ D.front(ctx, t);`. Alles unter `D.at` ist in Pixeln, Kamera schon eingerechnet: `const G = D.at.giant; giant(ctx, G.x, G.y, G.h, …)`, `at.you` für `personF`. `light`: 'dawn'|'day'|'evening'|'night'|'cold' oder `['night','dawn',0..1]`; `glow`: 'gold'|'amber'|'moon'|'cyan'|'dark'. `cam: { x, h, d }` in Metern (d: −1 näher; nur kleine Fahrten, 220 px Rand). Schatten `D.shadow(…)` mit derselben Figur als `{ mode: 'flat', tint: '#070b2a', eyes: 0, chest: null, ground: 0 }`.

- **`frontDoor({ view, open 0..1, handle, press, rung, inside 0..1, glow, lamp 0..1, number: '2027', plant })`**, Standard Abend. 'front' (H.20): Tür x 487–898, Boden y 866, Klingel (1011, 686), Riese (670, 884, h 780), du (556, 967), Titel rechts x 1130–1720, y 60–600 (dort steht 2027 mit `number`) · 'middle': Tür x 754–1166 · 'door': Türblatt bildhoch x 656–1264 · 'mat': Matte x 208–1712, y 805–890 · 'bell' (H.03, 5.57, 5.58): Klingel (1360, 480), Radius 224, `press: 1`, `rung` = Sekunden seit dem Drücken. `back(ctx, t, through)`: `through(c)` malt, wer hinter der Schwelle steht. `shadow(ctx, D.at.giant, draw)` ins Licht der offenen Tür; geschlossene Tür `castShadow` mit `tip: [120, 1040]`.
- **`doorAbove({ view: 'swing'|'mat', open −1..1, inward, outward, pool })`**: Matte x 637–1283, y 664–975. **`doorWall({ cam: { x, y, size 80..620 }, open, bell })`**: Zahl oder `(col, row) → 0..1`, Tür (0,0) ist deine, `at(col, row)`, `light` nur als Name. Einzeln `smallDoor(ctx, x, y, h, { style, open, bell })`.
- **`hall({ view, open, glow, chain, swing −1..1, handle, rim 0..1, ray 0..1, rayTo, jacket, rung })`**, Standard Nacht. 'hall': Tür x 706–1118, Boden y 866, Treppe links, Haken (1236, 629), du (724, 883), ruhige Wand x 1180–1860, y 60–560 · 'door': Spion (1180, 430) · 'gap': Kette, Spalt ab x 932, Schiene (1249, 674) · 'hooks': Jacke (1094, 443). `chain`: 1 = vor, .35 = zurückgeschoben, 0 = hängt (ab .35 hält sie die Tür bei .3, zum Öffnen 0). Der Riese ist nur bei `open: 1` ganz zu sehen, der Kopf hinter dem Sturz.
- **`bath({ view, curtain 0..1|null })`**, Standard Morgen. 'eye' (H.01): Fenster x 1037–1544, y 60–847, Riese (1302, 884, h 780), du (920, 967), Titel auf den Kacheln `onWall(ctx, c => type(c, …))` x 64–980, y 80–560 · 'floor' (H.09, 4.65): Fenster x 783–1292, Riese (1034, 899), du (600, 914) · 'tub': `at.rim(u)`, `front(ctx, t, inTub)` · 'shelf': (789, 769). `mirror(ctx, at.giant, draw, .5)`; Bodenschatten `home.floorShadow(ctx, D.S, [2.2, 7.5, 9], at.giant, draw)`. `tubAbove({ x, y, zoom })`: `at.cat` (1019, 690), `at.rim(u)`. Vorhang `drape(ctx, 0, 1920, -40, 1150, { closed })`.
- **`corridor({ view, open .16, glow 'amber', sign, swing })`**, Nacht. 'far' (H.06, H.18): Kindertür x 989–1203, y 241–748 · 'near': x 751–1112, y 56–909. **`stairway({ view: 'side'|'foot' })`**, Abend: `at.step(i)`, `at.pictures[i]`, `at.you` (1538, 895).
- **`homeStreet({ view, lamp, window, open, glow, number })`**, Nacht. 'street' (2.46, 3.44): Haus rechts, First (1340, 73), Fenster (1336, 330), Tür (1309, 652), Riese (591, 876, h 842), du (1076, 871) · 'gate': Haus mittig, Tür (919, 742) · `shadow(ctx, at.giant, fig)`, fig 1000 hoch, Füße bei 0,0. **`homeValley({ x, y, zoom, … })`**: Haus (1150, 655, h 150), Titel im Himmel x 64–1300, y 60–300, `at.crest(x)`; näher `{ zoom: 2.2, x: -300 }`. **`homeAbove({ x, y, zoom, … })`**: Titel x 64–620, y 80–460, Riese (1261, 734, h 149). `house(ctx, x, y, h 20..1000, { from: 'front'|'corner'|'above', light, lamp, window, open, number })`, `houseAt(x, y, h, { from })`.
- **`lounge({ view, lamp 0..1, tv 0..1, screen(ctx), curtain })`**, Abend ('under' Nacht). 'front' (derzeit in keiner Zeile): Riese hinter dem Sofa `at.behind`, nach `front` sitzend mit `sit: 1` (`at.giant`, `at.you`), davor `shadow(ctx, draw)`, Titel x 560–1130, y 60–480 · 'back' (derzeit in keiner Zeile): Fernseher x 521–1399, y 158–629, `screen` in 16×9 Einheiten, Riese `yaw: 180`, du `back: 1` · 'under' (1.61, 3.22): Spalt x 160–1760, y 433–697. **`kerb({ light, worn 0..1, home, lamp })`** (5.40), Morgen: back → `shadow(ctx, draw)` → Riese `sit: 1` (872, 849) → front, Titel y 60–180. `sofa(ctx, x, y, k = px je Meter, { from: 'front'|'back', worn })`, `floorLamp(ctx, x, y, k, { on, tilt })`; Sitzhöhe 0,94 m, Breite 6,3 m.
- **Kleines:** `bell`, `rings`, `peephole(ctx, x, y, r, { through })`, `jacketOnHook`, `umbrellaStand`, `beam`, `childSign`, `rabbit`. **`cat(ctx, x, y, h, { pose: 'sit'|'sleep'|'above'|'leap' mit u, t, flip, l, r, ear, eyes })`**, **`dog(ctx, x, y, h, { pose: 'run'|'skid'|'stand'|'sit'|'up'|'sleep', ph, wag, tilt, pant })`**, Lauf `ph = Weg / (h * DOG_STRIDE)`.

**Schwach:** Räume 8–127 ms (H.20 etwa 180, H.01 etwa 250 ms mit Riese und Schatten) · viele Räume in einem Prozess brauchen viele GB, deshalb Szenen in Stücken rendern, `doorAbove` wächst um 1,6 MB je Bild · `homeAbove` am Morgen ist am schwächsten · 2027 ist in `homeStreet` klein und nah an der Lampe · H.03, H.06, H.18, Treppe und `doorAbove` hat noch niemand mit Figuren gesehen · Lichtwechsel sind nur gerechnet, nicht angesehen.

## D · Hinweise aus dem Bau des Hooks (30.12.)
- **Tempo beim Rendern:** `giant()` kostet 50 bis 100 ms. Für Spiegelbild und Schatten einmal malen und wiederverwenden. `messyBed` braucht in Bewegung rund 170 ms, stehend `art()` nehmen. Das erste Bild von Flur und `frontDoor` dauert 2 bis 4 s.
- **Speicher:** `render.mjs` und `pruefen.mjs` nacheinander laufen lassen, nie zugleich. `pruefen.mjs` über einen ganzen Teil bricht ab, also in Stücken von 5 bis 11 s mit `--from/--to`.
- **Klein gemalt wird es körnig:** `giant()` und `personF()` nie in stark verkleinerten Einheiten malen (Spiegelung in der Klingel, Blick durch den Spion). Erst auf eine eigene Seite, dann verkleinern. `art(..., density)` vergröbert das Korn, also innen `withUnit(density, …)`. `orbIn` über das ganze Bild wird grob, dort `vignette`.
- **Canvas-Fehler:** `destination-out` nach `translate` löscht nur ein Viertel. Vorher `setTransform(1,0,0,1,0,0)` und absolute Koordinaten.
- **Übergänge:** In `out.fn` gehören die Helfer noch zum alten Shot. Wörter mit `s.T.G(wort, undefined, s.r(zeile) - 0.3)` suchen.
- **Bürste in seiner Faust:** `holds: (c) => brush(c, 0, -92, 318, { roll: -90 })`, nicht `brush.held()`. Hängendes zeichnet man bei `giantAt(...).hands.left.grip`. `microphone.held()` geht.
- **Riese von oben:** hohes `eye` 2800, `far` 2100, pitch 0. Bis h 8900 sauber. Nah: `only: ['torso','left','right']`, Punkte auf der Brust mit `giantAt(...).chest.spot(x, y)`.
- **Lichthandschuhe** aus `worn` in `hand({ kind: 'light' })` überführen: `elbow` mischen, `t` weglassen. Fingerspitze mit `aim()`, fertige Hand mit `art()`.
- Eigene `view`-Objekte für `frontDoor` und `bath` brauchen `memo`. `bell()` setzt einen runden weißen Fleck in die Kuppel.
- `stillThere()` aus `lib/hook_parts.mjs` ist das Bild von H.09 und wird in 4.65 wieder gebraucht. **Neu seit der Kritik (31.12.):** Die Kamera liegt auf dem nassen Boden hinter dir. Er ragt links auf und sieht auf dich herab, seine Faust mit der Bürste steht bei etwa (1300, 470) frei vor dem Fenster. Fenster: oben von x 712 bis 1404 bei y 184, die rechte Kante läuft schräg nach (1490, 1080). Du stehst rechts unten. Für den Faden aus seinem Rücken (4.65) gibt es `behind: (c) => …`: Das malt zwischen Raum und Riese, in seiner Tiefe.
- `doorOn(…, { lever })`: Größe der Klinke, Standard 1. Das Türblatt blendet sich beim Herauswachsen über drei Bilder ein. `darkness()` kann `by: 'multiply'` und `except`.
- `onTheTable()` und `lightHands()` in `lib/hook2_parts.mjs` zeigen, wie Brille und leere Handschuhe jetzt aussehen (gebraucht in 5.30).
- Der Lichtpunkt auf `thread()` schwillt seit dem 31.12. weich an und sinkt weich ein.

## E · Fallen im Bausatz (aus der Kritik am Hook, 31.12.)
- `sh()` mit halber Deckkraft zieht eine Haarlinie, wenn die Startlinie in der Form liegt: Startlinie nach außen legen.
- `destination-out` schneidet falsch ab, wenn dazu ein gedrehtes `sh()` oder ein `clip()` auf derselben Seite kommt: Maske auf einer eigenen Seite malen.
- `giant(… mode: 'flat')` zeichnet nicht, was er hält.
- `castShadow()` wird zum dünnen Strich, wenn das Licht von der Seite kommt.
- `freeze()` auf einer Seite, die je Bild nur einmal gezeichnet wird, kostet nur Zeit (100 bis 150 ms).
- Der Schlüssel von `pixels()` und `memo()` darf nichts enthalten, was sich mit der Kamera ändert, sonst wird das Bild jedes Mal neu gemalt.
- Ein Lauf über weit verstreute Einzelbilder aus vielen Szenen wuchs auf 14 GB. Höchstens zehn solcher Bilder je Lauf, nie zwei Läufe zugleich.
- Kandidaten für den gemeinsamen Bausatz, liegen in `lib/hook_parts.mjs` und `lib/hook2_parts.mjs`: flyer, lensOf, darkness, lightCone, bent, once, beams, outOfFocus.

## F · Bausteine aus den fertigen Stationen (31.12.)
Neu heißt hier immer: eine Option, ohne die alles aussieht wie vorher.
- **Riese:** `giant({ close: true })` gibt jedem Fingerglied Licht und Schatten, die Arme werfen Schatten auf die Beine. Für jede Nahaufnahme nehmen. `bedroom({ thump })`. In seinem Visier bei `stillThere()` winkt dein Spiegelbild mit `wave` und `sway`.
- **Menschen am Steuer:** `pilot({ wear, knit, wash, peeks })`: eigene Kleidung mit Kragen und Nähten statt nackter Rücken.
- **Dinge:** `goggles({ big: true, hands: 0..1 })` (für 5.30) · `mango({ ripe, leaf })` · `foldAndPat({ freeHand })` · `patTowel({ alone: 'shadow' })`.
- **Schilder** `lib/s1a_parts.mjs`: `productSign` (WASHES · FOLDS · SCRUBS, 5.50) · `nameTag` (4.66 bis 4.69, 5.27) · `garland`, `foam`, `step16`, `through`, `tipOver`.
- **Kindertuch mit Ohren** `lib/s2a_parts.mjs`: `childTowel(ctx, x, y, w, { hood })` liegt da · `childHood(ctx, x, y, h, { t, part: 'behind'|'front', lift, shine, back })` auf dem Kopf (4.72 bis 4.79) · `childCurtain(ctx, x, y, w, h, { t, open })` als Vorhang der Höhle (5.04) · `goldenWindow(ctx, t)` und `closeTowel` für das Milchglasfenster (5.45, 5.46).
- **Berggrat** `lib/ridge.mjs`: `ridge, crest, slope, peak, sign`, Ausgangslage `HOME` (5.12, 5.13).
- **Gussrahmen** `lib/sprue.mjs`: `sprue(ctx, x, y, w, { parts: FIVE, gone, snip, grown })`, `sprueAt()` (5.36).
- **Weiche Hand** `lib/s2b_parts.mjs`: `softHandScene(ctx, t, { yours, squeeze, lamp, cam, extra, her })`. Haltung und Blick von 2.56: `softHandScene(ctx, t, { yours: 1, squeeze: 0.6 * Math.sin(t * 3.4), lamp: 1, cam: [0, -10, 1.03] })`, `SOFT_AT` = { x: 800, y: 742, size: 800 } (5.10, 5.11).
- **Türenwand** `lib/doorwall.mjs`: `endlessWall({ cam: { x, y, size, yaw, px }, hour: 'dusk'|'morning'|0..1, open, bell, rung, who })` gibt `{ at, flat, draw }`, Tür (0,0) ist deine blaue. `open`, `bell`, `rung`, `who` sind Zahl oder `(i, j) => …`. Klingel nah: `bellPlate(ctx, x, y, w, { text, lit, press })`, `plateButton` (5.54 bis 5.58).
- **Henrys Zimmer** `lib/henry.mjs`: `henryRoom({ view: 'side'|'room'|'floor'|Kamera, hour, lamp, door, him, nod, inDoor, sun })` gibt `{ S, at, back, bed, dark }`. 5.01: `view: lampCamera([930, 425, 60])`, `dark(ctx, 1)` lässt nur die Lampe übrig, `betweenViews(a, b, u)` fährt zwischen zwei Kameras. Platz für die Höhle aus Decken: `at.cave`. Dazu `henryPillow, henryCeiling, henryLamp`.
- **Rollstühle** `lib/s4a_parts.mjs`: `chairSide, chairBack, chairAbove` mit `kind: 'brenda'|'georgena'`.
- **Eigene Seite:** `onItsPage(ctx, draw)`, `framed(ctx, umriss, draw)`, `cornered(ctx, draw, dunkel)`, `asPicture(ctx, [x, y, w, h], alpha, draw)` in `lib/s2b_parts.mjs`.

## G · Fallen aus Bau und Kritik der Stationen (31.12.)
**Im Code**
- `sh()` deckt an und hinter seiner Startlinie voll, zwei übereinander addieren sich.
- `destination-out` nach Verschieben oder Vergrößern löscht nur ein Viertel: auf einer eigenen Seite malen.
- Eine Zeichnung aus mehreren Schichten mit `globalAlpha` ausblenden macht sie grau. Erst alles auf eine Seite, dann die Seite ausblenden.
- `trace()` hat kein `beginPath` · `blob()` macht Schleifen, wenn zwei Punkte fast aufeinander liegen · `form()` gibt kein Licht, wo sich ein Umriss verkehrt herum selbst überdeckt.
- Die Zeichenfläche verliert manchmal für ein einziges Bild den inneren von zwei verschachtelten `clip()`, dann ist eine Fläche falsch gefüllt. Figuren in Rahmen, Fenstern und Spiegeln zuerst auf eine eigene Seite (`framed`, `onItsPage`). Suchen mit `/tmp/claude-0/f126/s3/blitz.py film.mp4 <Start>`.
- Der häufigste Grund für einen Helligkeitssprung an der Naht ist die fehlende Vignette in einem der beiden Bilder (`cornered`).
- Kleines, das in einem Bild da ist und im nächsten fehlt, finden `pruefen.mjs` und `pruefen.py` nicht. Dafür `plopp.py`, `plopp3.py` in `/tmp/claude-0/f126/kritik/s2a-r1/` und `zurueck.py`, `einmal.py` in `/tmp/claude-0/f126/kritik/s1a-r1/ansicht/`.
- `z.rect()` und danach `z.arc()` ohne `moveTo` zieht einen Keil. Durchsichtige Striche aus Einzelstücken bekommen Perlen, wo sie sich überdecken: `ribbon()` in `lib/hook2_parts.mjs`.
- Was wegfliegt und wieder ansetzt, muss in Ort und Größe genau zum festen Teil passen. `film.mjs` vergrößert jedes Bild ein wenig: Koordinaten aus `at` nehmen, nicht aus einem Standbild ablesen. Eine Kamerafahrt gehört in `asOne`.
- Eine Option, die erst ab einem Schwellenwert etwas zeichnet (`open > 0.05 ? light : 0`, `if (!holding) shadow(…)`), lässt es aufblitzen. Immer über eine kurze Strecke einblenden.
- Vorschauen nur mit gleich kodierten Vorschauen vergleichen. Stückweise gerenderte Vorschauen an ganzen Bildnummern schneiden, sonst laufen sie um einige Bilder weg.

**Im Bild: Das haben die Kritiker in jedem Teil beanstandet. Geh deine Bilder damit durch, bevor du abgibst.**
1. **Übergang als Doppelbild.** Zwei Räume liegen durchsichtig übereinander, ein Mensch oder der Riese steht als Geist da. Richtig: Ein Ding aus dem alten Bild wächst, klappt, dreht sich oder wird weggezogen und deckt dabei immer. Oder die Kamera fährt wirklich dorthin.
2. **Kreisblende als Notlösung.** Höchstens zwei in einem Teil.
3. **Etwas ist von einem Bild aufs andere da oder weg:** Hand, Bürste, Schrift, Faden, Schatten. Alles kommt von irgendwoher und geht irgendwohin.
4. **Mehrere Bilder fast schwarz oder leer** mitten im Übergang.
5. **Der Satz steht nur auf einem Schild.** Ohne Schrift muss man ihn am Hauptding sehen: Es tut, was der Satz sagt, genau auf dem Wort.
6. **Die falsche Farbe.** Gelb ist immer du. Bernstein ist der Mensch im Roboter, Cyan die Software. Ein gelber Ärmel an fremden Händen gibt eine falsche Antwort.
7. **Dinge schweben** auf einer Farbfläche ohne Ort, Tisch, Hand oder Schatten.
8. **Hände:** zwei rechte Hände ineinander, Ärmel als Stümpfe, ein Arm als Stab ohne Ellbogen, ein Werkzeug quer zur Schnittebene, die wichtige Hand vom Bildrand abgeschnitten.
9. **Größen:** Mango so groß wie ein Kürbis, das Wichtigste nur 30 px klein, Schrift unter den Untertiteln (unter y 930 nichts Wichtiges).
10. **Zu kurz:** ein Bild unter 1,5 s Ruhe, Schrift unter 0,8 s frei lesbar.

## H Schnittstellen zwischen 4b, 5a und 5b (31.12., entstehen gerade)

4b schreibt diese Dateien **als Erstes**, in der ersten halben Stunde, mit genau diesen Namen und Optionen. 5a und 5b lesen sie nur und bauen die Bilder, die sie brauchen (5.04, 5.37), zuletzt. Fehlt dann noch etwas: nicht nachbauen, sondern in der Abgabe melden.

- `lib/tokyo.mjs`, der kleine helle Roboter aus Tokio
  - `little(ctx, x, y, h, { yaw, turn, nod, tilt, eyes, wave, sway, look, sign, l, r, shade, flat, only })`: `x, y` ist die Mitte seiner Unterseite, `h` die ganze Höhe. `eyes` 0 bis 1 (dunkel bis wach), `wave` 0 bis 1 (Flossenarm grüßt).
  - `littleAt(x, y, h, options)` gibt `{ eyes: [[x, y], [x, y]], eyeSize: [rx, ry], chest: { x, y, scale } }` zurück, damit andere darauf zielen können.
  - `twoEyes(ctx, x, y, w, { glow, inside(ctx, i) })`: nur seine zwei Augen, groß. `x, y` ist die Mitte zwischen ihnen, `w` der Abstand ihrer Mitten. In 4.57 ist `w` 680, also Mitten bei (620, 460) und (1300, 460). `inside` malt in das Auge `i`.
- `lib/s4b_parts.mjs`
  - `girl(ctx, x, y, h, { pose, yaw, reach, hood, t, l, r, shade, flat })`: das Mädchen in Flieder, `pose` ist 'stand', 'sit', 'push', 'hide' oder 'hold'. `hood` 0 bis 1 ist das Tuch mit den Ohren aus `lib/s2a_parts.mjs`. `face: true` gibt ihm Augen, Wangen und Lächeln, auch von der Seite (für alle Einstellungen, in denen der Kopf groß wird).
  - `toys(ctx, x, y, s, { t, which, fall })`: die drei Stofftiere. `ball(ctx, x, y, r, { turn })`: der Ball.
- `lib/joins.mjs`: `joins['5.29']` schreibt 5b (Kette wird Faden), 5a benutzt es. Pixel in `MOTION.md`, „Nähte“.
