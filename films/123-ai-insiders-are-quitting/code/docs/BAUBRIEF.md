# Film 123 · Brief für jeden Bau-Agenten

**Zuerst lesen** (volle Texte, aus dem Repo, nicht die installierten Kopien, die sind älter): `/home/user/scenario/regeln/skills/scenario-motion/SKILL.md` (Kanalstil, gilt bei Widerspruch), `regeln/skills/motion-director-gates/SKILL.md`,
`regeln/skills/fluid-motion-design/SKILL.md`, `regeln/skills/world-class-motion-design/SKILL.md`, dann `/home/user/scenario/bausatz/PRUEFPUNKTE.md` (danach benotet der Kritiker) und `/home/user/scenario/films/MOTIVE.md` (was andere Filme zeigen, ist tabu;
unsere eigenen Motive in Zeile #123 sind frei). Danach `docs/MOTION.md`, deinen Teil von `docs/shots.md` und die Muss-Listen in `docs/motion-kritik.md` als Fehlerkatalog. Für Zahlen-Grafiken den Skill `dataviz`. Dieser Film hat seinen eigenen Bausatz `lib/f123_kit.mjs`, nicht `bausatz/`.

## Maßstab
**Jakob, 24.12.2026, über die Rohfassung 0:00–6:42: „f123 strich ist der beste stil“, der Rest wird „in dem stil“ fertig gebaut.** Dieser Look ist damit fest. Vor der ersten Zeile Code
`/tmp/f123/ref/bogen-referenz.jpg` ansehen (Bilder einzeln in voller Größe: `/tmp/f123/ref/alt/`, falls weg: `node render.mjs --snap …`). Jedes neue Bild muss dazwischen hängen können, ohne aufzufallen: gleiche Farben,
gleiches Korn, gleiches Licht, gleiche Figuren, gleiche Schriften, gleicher Reichtum. Am Look wird nichts „verbessert“, nur an Ideen, Komposition, Bewegung und Sauberkeit.

Ein echter Motion-Design-Film, keine animierte Illustration und keine Diashow. Jeder Satz hat sein eigenes, für diesen Film komponiertes Bild, das **wörtlich zeigt, was gesagt wird**.
Ein Fremder ohne Ton muss das Standbild verstehen. Der letzte Film (#115) war „extrem schlecht“, weil generische Icons mit Beschriftung vor Nachthimmel standen.
Verboten: Icon + Schlagwort in der Mitte, Text auf leerem Verlauf, immer gleiche Bildaufteilung, wiederkehrende fliegende Punkte. Gewollt: große gestaltete Formen, echte Tiefe
(3–6 Ebenen mit Parallaxe, Licht und Schatten), extreme Maßstäbe, Anschnitt, wechselnde Perspektiven (Schnitt, Draufsicht, Nahaufnahme, Untersicht), Formen mit Material und Körnung.

## Technik
- Projekt: `/home/user/scenario/films/123-ai-insiders-are-quitting/code`. Engine `engine.mjs`, Zeitleiste `film.mjs` (Kopfkommentar lesen: Shot-Format, Träger `out: {k:'fn', …}`, Helfer `s.r/s.e/s.w/s.we`).
  Szenen: `scenes/s<Abschnitt>.mjs` mit `export default (T, R) => [shots]`. Nur deine Szenendateien ändern. `engine.mjs`, `film.mjs`, `scenes/clips123.mjs`, `audio/`, `data/`, `docs/shots.md` nicht anfassen.
- Gemeinsamer Bausatz: `lib/f123_kit.mjs` (entsteht mit dem Hook). Spätere Agenten dürfen ihn **ergänzen**, aber Vorhandenes nicht verändern. Neues, das nur eine Station braucht, in `lib/s<Abschnitt>_parts.mjs`.
- Aus `engine.mjs` nur diese Namen importieren: `W, H, C, canvas, rgba, clamp, lin, mix, eio, eout, prng` (das Grundgerüst ist seit 24.12. neu, der Kopfkommentar in `film.mjs` erklärt Shots, Träger und Helfer; unbekannte Zeilen und Phrasen brechen mit klarer Meldung ab). Alles andere kommt aus `lib/f123_kit.mjs` oder wird neu geschrieben.
- Die Modell-Sperre (`tools/modell_sperre.py` im Repo) vergleicht jedes Stück Code mit dem Sitzungsprotokoll. Code, den du nur gelesen und abgeschrieben hast, fällt auf. Alles wird selbst geschrieben.
- Kein Code, kein Motiv und kein Bausatz aus früheren Filmen (`films/*/code/lib/f*_kit.mjs`, `scenes/`), auch nicht als Vorlage lesen.
- Alles ist eine reine Funktion von t. Kein `Math.random`, kein `Date`. `ctx.globalAlpha` nur multiplizieren (`*=`), nie absolut setzen. Nichts per `if` voll einschalten: wachsen, aufbauen, aus einer Form entstehen lassen.
- Anker sind Zeilen-ids und gesprochene Wörter, nie Sekunden. Akzente ±2 Bilder auf dem Wort. Zeilen mit Marke B sind Beats im laufenden Shot (kein neuer Shot nötig).
- Nichts steht still: jede Fläche hat eine Nebenbewegung, die Kamera atmet (globaler Atem kommt aus film.mjs, eigene Fahrten zusätzlich). Keine Stelle > 2 s ohne sichtbare Änderung.
- Untere 18 % (y > 885) tragen keine Schrift und nichts Wichtiges (Untertitel). Schrift am Fernseher und Handy lesbar: Zahlen und Zitate groß (≥ 64 px), Beschriftung ≥ 26 px. Zitate wortgetreu wie in shots.md, mit Namen.
- Übergänge: Element aus Bild A verwandelt sich in eine Form von Bild B (Übergangskarte in MOTION.md, übrige Grenzen selbst entwerfen und dort eintragen), keine Blenden, harte Schnitte nur an den fünf Werbepausen.
- Figuren: Silhouetten mit echter Haltung und Volumen, aufrecht, kein Gesicht. Kein Rot, keine Logos, keine Porträts. Genauigkeit laut MOTION.md und `/mnt/project-files/scenario/film-123-insiders/v5/docs/faktencheck.md` bzw. `v5/faktencheck.md`.
- Leistung: 4 Kerne, Ziel < 250 ms pro Bild bei 1080p. Teure, unveränderliche Ebenen einmal auf eigene Leinwände zeichnen (Cache), Korn als gekacheltes Muster, keine Pixel-Schleifen pro Bild. Keine `filter: blur` in voller Größe.
- Prüfen: `node render.mjs --snap 1,2.5,… --dir /tmp/f123/<name> --scale .4`, dann `python3 tools/sheet.py <dir> <out.jpg> 5` und **die Bögen selbst ansehen** (alle 0,5 s und jeden Übergang). Bewegung: kurzes Stück mit `--scale .5 --out …` rendern, `tools/calm.py`, `tools/smooth.py`, dazu `node tools/disc.mjs` (findet Dinge, die in EINEM Bild auftauchen, verschwinden oder springen; smooth.py übersieht sie). `tools/textcheck.mjs` für Schrift in der Untertitelzone.
- Schreibe nichts ins Netz, committe nicht, ändere nichts außerhalb des Projektordners und `/tmp/f123/`. Starte selbst keine weiteren Agenten.

## Ablauf
Bauen → Bogen ansehen → die schwächsten Bilder neu komponieren → wieder ansehen. Erst abgeben, wenn du jedes Standbild als Plakat aufhängen würdest.
Abgabe: kurze Liste der Dateien, bekannte Schwächen, Messwerte (ms/Bild, calm, smooth), Pfad der Kontaktbögen. Keine Selbstbenotung, das macht der Kritiker.

## Lehren aus der Hook-Kritik (gelten für jede Station)
- Häufigster Fehler: Etwas ist in einem einzelnen Bild da, weg oder um ein paar Prozent größer (Schatten, Seile, Etiketten, zweite Karten, Lichtflecken, Größenteiler beim Kamerawechsel). Jede Grenze und jedes neue Ding mit `tools/disc.mjs` und als Streifen prüfen.
- Zitate nie nur als Schrift auf leerer Fläche: Die Szene um die Schrift herum reagiert auf die Wörter.
- Mäntel: Gelb nur Coxon, Orange nur „du“ (MOTION.md gilt vor shots.md). Fremde Figuren in Blau, Violett, Creme.
- Figuren gehen auf sichtbarem Boden, Beine bleiben vor dunklem Grund lesbar, nichts klappt um, nichts schwebt in die Hand.
- Keine Kreisblenden als Standardlösung. Rückzüge und Fahrten 1,2 bis 1,5 s mit Landung auf dem Wort.
- Schrift mindestens 54 px vom Bildrand.
