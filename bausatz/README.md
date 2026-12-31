# Der Zeichen-Bausatz

Der Stil von Film #123 („AI Insiders Are Quitting to Warn You“), für jeden Film. Jakob am 24.12.2026: „f123 strich is der beste stil - wie können wir den replizieren?“

Große flache Formen ohne Umrisslinie, jeder Körper von **einem** Licht geformt, der Schatten als gestempeltes Korn. Alles ist in Canvas 2D gezeichnet.
Kein Film baut eine eigene Engine, und keiner nimmt 3D.

**Gemeinsam ist das Handwerk, nie das Motiv.** Hier liegen Licht, Formen, Kamera, Schrift, Figuren, Zeitleiste und Prüfung. Dinge, Räume, Tiere und Maschinen
zeichnet jeder Film neu, passend zu seinem Satz.

## Ein Film in fünf Schritten

```bash
npm ci --prefix bausatz                                    # einmal je Rechner. Filme installieren @napi-rs/canvas nicht selbst
cd films/NN-titel/code
python3 ../../../bausatz/shotliste.py --neu                # aus audio/timing.json: docs/pictures.tsv mit jedem Satz, dort Typ und Bild eintragen
python3 ../../../bausatz/shotliste.py                      # daraus docs/shots.md und data/rows.json
node ../../../bausatz/render.mjs --snap all --sheet bogen.jpg      # jedes Bild auf einem Bogen
node --expose-gc ../../../bausatz/render.mjs --out vorschau.mp4 --scale .5 --jobs 4   # ganzer Film, klein, mit --from 60 --to 90 nur ein Stück
```

Ist alles gebaut und benotet, folgen [Endrender und Master](#endrender-und-master).

```js
// films/NN-titel/code/film.mjs
import { createFilm } from '../../../bausatz/index.mjs';
export const build = () => createFilm({ dir: import.meta.url, chunks: ['hook', 's1', 's2'] });

// films/NN-titel/code/scenes/hook.mjs
import { form, personF, plate, sh, stage /* … */ } from '../../../../bausatz/index.mjs';
export default (T) => [
  { id: 'H.01', draw(ctx, t, s) { /* ganzes Bild, 1920 × 1080 */ }, out: { k: 'fn', lead: .4, dur: 1.3, fn(ctx, u, before, after, t, s) { /* Verwandlung */ } } },
  { id: 'H.02', draw(ctx, t, s) { /* … */ } },
];
```

Ein vollständiger kleiner Film liegt in [`beispiel/`](beispiel/scenes/licht.mjs): drei Bilder, zwei Verwandlungen. Er zeigt die Bauweise. Seine Bilder gehören ihm.

## So entsteht ein Bild

```js
const S = stage({ x: .6, h: 1.25, d: 8.6, yh: 610 });               // 1 · Kamera in Metern: wo stehen wir, wie hoch
const wall = () => memo('hall wall', () => plate(2120, 700, (x, y) => /* 0..1, hell beim Licht */, [[0, P.ink], [.5, '#2b2560'], [1, '#e79a4c']]));   // 2 · Fläche, vom Licht aus gerechnet

ctx.drawImage(wall(), -100, -100);
castShadow(ctx, S, 0, 0, { light: [.4, 1.5, 1], tip: [500, 1030], fig: (q) => personF(q, 0, 0, 1000, { t, look: flatLook('#120f33') }) });   // 3 · Schatten vor der Figur
personF(ctx, ...S.pt(0, 0, 0), 1.75 * S.k(0), { t, look: LOOK.yellow, arms: 'hold', thing: laterne, l: .1, r: 1 });                         // 4 · Figur, Lichtkante zur Laterne hin
form(ctx, [[0, 0], [330, 0], [330, 1300], [0, 1300]], '#05071a', sh(330, 0, 250, 0, '#8a5230', .9));                                        // 5 · Form + Licht als Korn
words(ctx, t, spoken(s.T, 'one', 'light', s.a), 850, 262, { size: 200 });                                                                    // 6 · Schrift im Takt der Stimme
```

1. **Zuerst das Licht.** Eine Quelle pro Bild, am besten ein Ding aus der Geschichte: Laterne, Türspalt, Fenster, Bildschirm. Wand, Boden, Lichtkanten und Schatten richten sich nach ihr.
2. **Dann der Maßstab.** Etwas ist riesig, etwas winzig. Mindestens drei Ebenen, vorn gern etwas Dunkles direkt vor der Linse (`soft()`).
3. **Dann die Form.** `form(ctx, umriss, grundton, …schritte)`: Grundton, helle Seite mit `sh()`, dunkle Seite mit `sh()`, Rundung mit `orb()`. Zwei bis vier Schritte reichen.
4. **Zuletzt die Schrift**, und zwar auf etwas: Wand, Schild, Tafel, Papier, Bildschirm. Nicht auf leerem Grund.

Korn, Vignette und der Atem der Kamera kommen von `createFilm`.

**Zwischenbilder gehören nie dem Bild, das zufällig zuerst kommt.** `memo` und `art` malen je Schlüssel einmal, so groß und so dicht wie beim ersten Aufruf. Wird dasselbe Ding groß und klein gebraucht, gehört die Dichte in den Schlüssel, und die Fläche hat eine feste Größe. Sonst sieht das Korn anders aus, je nachdem, bei welcher Sekunde ein Rechner anfängt, und im Endrender springt es zwischen zwei Teilen (#111: 3 von 103 Nähten).

## Was es gibt

| Datei | Inhalt |
|---|---|
| `base` | `W H canvas loadImage` · `clamp lin mix prng` · `rgba mixHex` · **`P`** die Palette: Nachtblau/Indigo = Welt, Gold/Amber = Licht, Mensch, Geld, Cyan = Maschine, Creme = Papier und Schrift |
| `time` | `q4` Kamera · `xo` Landung · `xi` Abgang · `s2` weich · `bk` rastet ein · `spring ring` Physik · `at(t, start, dauer)` · `kf glide` Fahrten · `osc` nie ganz still |
| `light` | **`sh`** gerades Licht · **`orb orbIn`** rundes Licht · `halo` Lampe · `plate` große Fläche · `memo art soft freeze` einmal malen, oft benutzen · `scaled` |
| `shapes` | **`form`** · `blob` Kurve · `limb` Arm, Bein, Schwanz · `spline trace` · `even morph resample circlePts rrPts` Umriss A wird zu Umriss B |
| `camera` | `stage` Kamera mit Boden in Metern · `orbitStage` dieselbe, gesteuert über das, was man sehen will · `layer` Parallaxe · `zoomTo` ein sauberer Zoom |
| `type` | `type` eine Zeile · **`words` + `spoken`** Wort für Wort mit der Stimme · `typed` getippt · `widthOf` · `letTypeGlide` Schrift gleitet mit ihrem Ding, statt von Pixel zu Pixel zu rucken (für den ganzen Film: `createFilm({ typeGlides: true })`) |
| `handwriting`, `world` | `scrawl` leuchtende Handschrift · `worldDots CITIES` Weltkarte aus Punkten |
| `person-*` | `personF` von vorn und hinten · `personS` von der Seite · `personT` dreht sich dazwischen · `LOOK` fertige Leute · `dress` eigene: `dress('plum', 'light', { hair: '#3a2230', jaw: 0.9 })` · `hair`: `short`, `bun`, `bob`, `curl` · `flatLook` Silhouette. Was sie tragen oder halten, zeichnet der Film (`load`, `thing`) |
| `ai-figures` | Claude, ChatGPT und Gemini als kleine Figuren in unseren Mänteln mit ihrem Logo als Kopf (Lino, 30.12.2026), in jedem Film gleich. Extra einbinden: `import { aiFigure, aiLogo, aiHead } from '…/bausatz/ai-figures.mjs'` · `aiFigure(ctx, x, y, h, { who: 'claude' \| 'chatgpt' \| 'gemini', t })`: Füße bei x, y, h = Höhe samt Kopf · Haltung wie bei `personF`: `sit: 1` sitzt, `arms: 'hold'` zeigt, `'reach'` meldet sich (`raise` 0 bis 1), `'carry'`, `'pocket'`, `ph`/`amp` geht, `flip` zeigt nach links · `talk` 0 bis 1 redet (Kopf wippt und leuchtet), `turn` −1 bis 1 schaut zur Seite, `nod`, `tilt` · `aiLogo(ctx, x, y, h, { who, turn, rot, glow, on })` nur der Kopf für kleine Plätze, x, y = Mitte · `aiHead(x, y, h)` Mitte des Kopfs für Sprechblasen |
| `hands` | **Hände ganz nah.** Nicht in `index.mjs`, sondern `import { hand, POSE } from '…/bausatz/hands.mjs'` · `hand` mit 33 Haltungen, frei drehbar · `mixPose` von einer Haltung zur nächsten · `aim` legt einen Finger auf einen Punkt · `handAt` sagt, wo Finger und Griff liegen · `press wave snap pat roll` Bewegungen · `handInHand` · `letGo` · `makeThing` mit `board` und `turnedBody` für alles, was sie hält |
| `shadow` | `castShadow` langer Schatten auf dem Boden |
| `timing` | `T.G('spoken phrase')` Beginn · `T.GE` Ende · `T.MR(1)` Werbepause · `T.clip('C2')` |
| `film`, `clips` | `createFilm` Zeitleiste · `openInto closeInto` in ein echtes Interview hinein und heraus. Die Zeile danach nennt mit `screen` das Rechteck, in das es sich schließt, oder bringt mit `fromClip` einen eigenen Weg heraus mit |

Alle Angaben zu einer Funktion stehen als Kommentar direkt über ihr.

## Regeln

**Zeit**
- Jedes Bild ist eine reine Funktion von `t`. Kein `Math.random`, kein `Date`, kein Zustand von einem Bild zum nächsten. Zufall kommt aus `prng(zahl)`.
- Bilder hängen an Zeilen (`s.r('H.03')`) und gesprochenen Wörtern (`s.w('million')`), nie an Sekunden.
- Nichts ist in einem einzelnen Bild plötzlich da oder weg, auch kein Licht und keine Ziffer: mindestens drei Bilder Übergang.
- **Tempo:** im Mittel mindestens 4 s je Bild, und jedes steht mindestens 1,5 s ohne Übergang. Sätze unter 2 s sind meistens ein Beat im laufenden Bild, kein neues. Jakob am 24.12. zum ersten Hook von #113, der schneller war: „vl minimal zu schnell“.
- Was schnell ist (Fall, Schwenk, Zeitraffer), nennt die Szene in Sekunden: `fast: (s) => [[s.w('falls'), s.w('falls') + .4]]`. Der Endrender gibt diesen Stellen und jedem Übergang Bewegungsunschärfe.

**Übergänge**
- Bei `u = 0` zeichnet `fn` genau das alte Bild, bei `u = 1` genau das neue. Sonst springt der Film.
- Ein Ding aus Bild A **wird** ein Ding in Bild B, an derselben Stelle. Keine Blende, kein leeres Bild dazwischen. Ohne `out` gibt es einen harten Schnitt: nur an Werbepausen.
- 0,9 bis 1,5 s, je weiter der Weg, desto länger, Landung auf dem Wort. Danach hat das neue Bild etwa eine halbe Sekunde ohne neue Hauptbewegung, damit das Auge ankommt.

**Malen**
- Teure Flächen einmal malen, mit `memo`, `art`, `plate` oder `soft`. Wer eine eigene Leinwand oft zeichnet, ruft danach einmal `freeze` und ändert sie nie wieder.
- Eine Hilfsleinwand, die jedes Bild neu gefüllt wird, vorher mit `ctx.reset()` leeren, nicht mit `clearRect`: Sonst behält sie jedes frühere Bild im Speicher, 8 MB je Bild.
- Hilfen, die direkt ins Bild malen und dabei verschieben oder ausschneiden, stehen zwischen `ctx.save()` und `ctx.restore()`. Sonst verrutscht alles, was danach kommt.
- Größe ändern nur mit `scaled`, `layer` oder `stage().on`. Ein nacktes `ctx.scale` macht das Korn grob oder zu fein.
- Zwei verschachtelte `clip()` verliert die Zeichenfläche manchmal für ein einziges Bild, dann ist eine Fläche falsch gefüllt (#126). Figuren in Rahmen, Fenstern und Spiegeln zuerst auf eine eigene Leinwand malen, dann diese einmal ausschneiden. `streifen.py` zeigt den Fehler, ein Bogen nicht.
- `ctx.globalAlpha` nur multiplizieren (`*=`). Figuren und zusammengesetzte Dinge nicht durchsichtig machen, sonst scheinen ihre Teile durch: `flatLook` nehmen oder sie hinter etwas verschwinden lassen.
- Farben in `sh`, `orb` und `halo`, die sich mit der Zeit ändern, in Stufen führen: `mixHex(a, b, Math.round(u * 16) / 16)`. Jede Farbe wird einmal gerechnet und behalten.

**Figuren** (alle Haltungen mit ihren Angaben: [`beispiel/figuren.jpg`](beispiel/figuren.jpg))
- Jede Person behält Mantel, Haut und Frisur den ganzen Film. Eine Menge braucht verschiedene. Gelb ist die Regenjacke des Kanals und heißt „du“. Hat der Film eine echte Hauptperson, legt der Bewegungsplan fest, wer Gelb trägt, der andere trägt Orange. Alle übrigen tragen Indigo, Pflaume, Schiefer oder eigene dunkle Töne.
- Gehen ohne Rutschen: `ph = strecke / (STRIDE * höhe)`. Sitzfläche bei `personS`: `.265 × höhe` über den Füßen.
- Kein Gesicht. Haltung, Kopf und Hände erzählen. Füße stehen auf sichtbarem Boden, Hände halten wirklich, was sie halten.

**Hände** (alle Haltungen mit ihren Angaben: [`beispiel/haende.jpg`](beispiel/haende.jpg))
- `hand(ctx, x, y, größe, { look: LOOK.yellow, pose: POSE.pinch, yaw: 45, roll: 60, holds: ding.held() })`. `x, y` ist die Mitte der Handfläche, `größe` reicht vom Handgelenk bis zur Spitze des Mittelfingers. Derselbe `look` wie die Figur: gleiche Haut, gleicher Ärmel.
- Was sie hält, zeichnet der Film mit `makeThing`. Es bekommt dasselbe Licht und liegt von selbst zwischen Daumen und Fingern. Zwei kurze Muster stehen in [`beispiel/haende.mjs`](beispiel/haende.mjs).
- Handschuh: `plain: true, sleeve: false, girth: 1.05` und eine eigene Farbe in `look.skin`. Eine ganz eigene Hand auf denselben Knochen, etwa die einer Maschine: `paint`.
- Eine Hand von 900 px kostet 50 bis 100 ms je Bild. Steht sie still, gehört sie in `art`.
- **Noch unfertig:** Kein Motion-Kritiker hat sie bisher in einer Szene gesehen. Faust und zeigende Hand springen beim Drehen über die Kleinfingerseite in zwei Bildern leicht (`yaw` um 230 und 249), der Griff bei 71: dort nicht langsam vorbeidrehen. `handInHand` ist nur in der Ansicht vom Bogen geprüft. Kinderhände gibt es nicht, klein gezeichnet bleibt sie erwachsen.

**Schrift**
- Instrument Serif für Zahlen, Zitate, Titel, Inter gesperrt für Beschriftung. Zahlen und Zitate ab 64 px, Beschriftung ab 26 px, 54 px Abstand zum Rand.
- Unter `y = 885` liegt die Untertitelzone: keine Schrift, nichts Wichtiges.
- Pfeile, Haken, ≈ und ≤ haben unsere Schriften nicht. `type` und `words` brechen dann mit einer Meldung ab: als Form zeichnen oder anders schreiben.

## Prüfen

| Werkzeug | findet |
|---|---|
| `render.mjs --snap all --sheet bogen.jpg` | nichts von selbst, aber alle Bilder nebeneinander: gleiche Aufteilung, leere Flächen, Unverständliches |
| `node --expose-gc …/pruefen.mjs` | `KANTE` Übergang beginnt oder endet nicht im richtigen Bild · `LEER` leeres Bild · `SCHRIFT` in der Untertitelzone, angeschnitten, zu klein · `WORT` Satz, den niemand sagt. Dazu als Hinweis das `TEMPO` und jedes Bild, das zu `KURZ` steht |
| `python3 …/pruefen.py vorschau.mp4` | `SPRUNG` in einem einzelnen Bild · `BLITZ` gefährliches Flackern · dazu Ruhe und Helligkeit neben den Werten von #123 |
| … mit `--ausschnitte ordner/` | legt vor und nach jedem `SPRUNG` zwei Bilder nebeneinander. Alle ansehen: Bei #113 war einer von 94 echt, und den hätte sonst niemand bemerkt |
| `python3 …/streifen.py vorschau.mp4 streifen.jpg --start 60 --from 72 --to 73.5` | nichts von selbst, aber jedes einzelne Bild einer Fahrt nebeneinander. Was nur zwei oder drei Bilder lang falsch ist, meldet kein anderes Werkzeug |

Beide Prüfungen laufen auf der Vorschau jeder Station, bevor der Motion-Kritiker schaut. Er vergleicht jeden Film mit den Bildern in [`referenz/`](referenz/).

Tempo: Das Beispiel braucht 70 ms je Bild in 1080p. Über 250 ms fehlt meistens ein `memo`.

## Endrender und Master

Den Endrender machen bis zu 20 GitHub-Rechner gleichzeitig. Film #113 (18:30) war so nach 10 Minuten fertig, ein einzelner Rechner hätte über zwei Stunden gebraucht.

```bash
# oben im Repo. Eingecheckt ist alles, was der Film liest: code/ mit data/, audio/timing.json und audio/clips_cfg.json
echo '{"args": ["--blur"], "note": "Endrender 1"}' > films/NN-titel/code/render-job.json       # einchecken und pushen startet den Ablauf render-film
CLIP_FRAMES=/ordner/der/clips node tools/cloud_render.mjs fetch films/NN-titel/code film.mp4    # wartet, holt alle Teile und setzt sie zusammen
python3 bausatz/pruefen.py film.mp4 --vergleich vorschau.mp4                                    # ANDERS: Der Endrender zeigt nicht, was die geprüfte Vorschau zeigte
python3 bausatz/master.py film.mp4 ton.m4a untertitel.ass master.mp4 --worte films/NN-titel/code/audio/timing.json   # Untertitel mit Gold einbrennen, Ton dazu, Master prüfen
```

- `--blur` macht die Bewegungsunschärfe. Schnelle Bilder dauern damit fünfmal so lange, darum nur hier. Sieht man in einem sehr schnellen Schwenk einzelne Kanten nebeneinander, hilft `moments: 11` in `createFilm` (dann elfmal so lange).
- Echte Clips liegen nie im Repo. Die GitHub-Rechner lassen ihre Sekunden aus, `fetch` rendert sie auf dem eigenen Rechner. Bricht der Aufruf ab, macht der nächste dort weiter.
- Kommen die Teile von GitHub nicht an („does not come through from …“), ist diese Adresse in den Netzwerk-Einstellungen der Umgebung nicht erlaubt. `fetch` rendert dann alles auf dem eigenen Rechner, für 17 Minuten Film über drei Stunden. Besser die Adresse freigeben lassen, siehe [docs/zweites-konto.md](../docs/zweites-konto.md).
- Noch ein Lauf nach einer Korrektur: `note` ändern und pushen. Geänderte Szenen allein starten nichts. Ein Stück des Films: `"from": 60, "to": 90`.
- **Das gesprochene Wort steht auf Goldgelb** (Jakob 26.12., REGELN §14.4). Das macht `master.py` über `wortgold.py` von selbst: Die `untertitel.ass` des Films bleibt, wie sie ist, die Zeiten kommen aus `timing.json`. Zahlen bekommen die Zeit der Wörter, für die sie stehen. In den echten Clips gibt es keine Wortzeiten, dort verteilt sich die Zeit der Zeile auf ihre Wörter: kurz mitlesen, ob es passt.
- `master.py` meldet fehlende Untertitel, fehlendes Gold, falsche Lautheit (−14 LUFS, Spitze −1 dBTP) und ungleiche Länge von Bild und Ton. Seine drei Standbilder mit Untertiteln trotzdem ansehen, erst dann hochladen (REGELN §14.4).

## Den Bausatz ändern

- Ergänzen ja, Vorhandenes umbauen nein: Andere Filme verlassen sich darauf. Was nur ein Film braucht, bleibt im Film (`code/lib/`).
- Danach `npm test` in `bausatz/`.
- Eigener Pull Request, nicht zusammen mit einem Film.
