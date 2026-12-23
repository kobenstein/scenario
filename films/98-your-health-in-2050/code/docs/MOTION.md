# Film 98 · "Your Health in 2050 If We Get AI Right" · MOTION-Plan (kurz, bindend)

Skills: `anthropic-skills:scenario-motion` (gewinnt bei Konflikt) · `world-class-motion-design` · `fluid-motion-design` ·
`motion-director-gates` · `dataviz` für jede Zahl. REGELN §13 + §14. Schnittliste: `docs/shots.md` (eine Zeile = ein Satz = ein Bild),
erzeugt von `tools/shots98.py` aus `audio/timing.json`. Fakten: `../skript/faktencheck.md` (nur korrigierte Formulierungen ins Bild).

## 1 · Absicht
Neue Medikamente kommen bei den Ärmsten heute rund **8 Jahre zu spät**; KI macht das Finden schneller, nicht das Ankommen.
Kernsatz: *A cure is a discovery. A cure for everyone is a decision.* Gefühl am Ende: *Dasselbe Medikament, dieselbe Schachtel,
in deiner Stadt und in Kisumu am selben Nachmittag: zero years apart.* Erklärgrafik geplant **68,6 %** (§13.2, Ziel 60–70 %, WELT zählt 0).

## 2 · Leitbild = DER KAPSEL-MOND (Thumbnail A / B)
Eine riesige goldene Kapsel steht wie ein Mond über einer nächtlichen Stadt am Fluss; ganz klein auf dem Hügel: du im gelben Regenmantel
mit einer kleinen leuchtenden Schachtel. `K.capsuleTown(...)`. **Nur 4 Besuche:**
H.01 (Einstieg, Titel) · 1.06–1.07 (Kernsatz, das Licht breitet sich über alle Dächer und über den Fluss aus: **Wow des Hooks**) ·
4.01 (2050, derselbe Mond über Kisumu, `style: 'kisumu'`) · 6.13 → END (Thumbnail B: `both: true`, eine Kapsel über beiden Ufern).
Abkömmlinge statt Leitbild dazwischen: die **Kapsel** selbst (`K.capsule`: Glyphe auf dem Rezept, Zeichen auf der Schachtel, Lampe über
dem Vertrag, Stückgut im Strom), die **Medikamentenschachtel** (`K.medicineBox`, dieselbe Schachtel vom Tresen bis zur letzten Einstellung),
das **Preisschild** (`K.priceTag`: der Preis hängt an der Schachtel, gesetzt im Moment der Entdeckung).

## 3 · Die Uhr des Films = DIE ANKUNFTSTAFEL (Arrivals Board)
Split-Flap-Tafel ARRIVALS · NEW MEDICINES (`K.arrivalsBoard`, `K.flapText`): eingeführt 2.10–2.12 groß (B1), 2.13 faltet sie sich klein
und fliegt nach oben rechts → **Mini-Tafel im HUD** (`scenes/hud.mjs`, `BOARD`, gehört dem Lead): POOREST COUNTRIES · 8 YEARS LATE, drei
Punkte = die drei Schritte (3.01 Preis · 4.16 Menschen · 5.07 eine Regel für alle). Versteckt im Kanal-Aufruf (3.41) und in der
2050-Szene Kisumu (4.01–4.11). 5.19 übernimmt die große Tafel wieder und klappt Buchstabe für Buchstabe auf **ON TIME** (Wow des
Lösungsteils, B3); 6.05/6.06 Kernsatz auf der Tafel; 6.17 letzte Zeile ZERO YEARS APART. Nie ein Zifferblatt, nie eine Uhr.
Belege von heute sind **TAGS** oben links mit Datum (`TAGS` in hud.mjs, vom Lead aus faktencheck.md vorbefüllt).

## 4 · Farbcode (nie verletzen)
Nacht-Blau/Indigo (Welt) · **Kapsel-Gold** (`CAPS`) = das Medikament, die Heilung, das Leitbild-Licht · **Gold** = gute Richtung,
Schlüsselwort, ON TIME · **nur du trägst Gelb** (Regenmantel; Akinyi ist Indigo-Silhouette mit Kopftuch und Rucksack) · **Cyan** = KI,
Maschinen, Apps, Moleküle im Entwurf (Scheibe mit Ring, nie Roboter, nie Auge) · **Stahl** = Statistik, Institutionen, "late" ·
Creme-Papier mit Indigo-Tinte = Belege (Rezept, Vertrag, Kassenzettel, To-do-Liste). Fieber = Amber.
**Kein Rot (auch kein rotes Kreuz: das Apothekenkreuz ist gold), keine Logos, keine Flaggen (Länder = Umriss `K.outline`), keine Gesichter.**

## 5 · Bewegungs-DNA
- Flaches Editorial-Grain, 2.5D-Parallaxe (`K.view`, 3–5 Ebenen), Kamera atmet immer (globales `cameraFloat` + Schuss-Push).
- Ruhig-präzise (Calm/Sharp): lange Gleitfahrten, wenige harte Akzente (Stempel, Flap-Klappen, Preisschild schwingt ein).
- Übergänge = Träger aus dem Bild davor: Portal in die Kapsel / Tür / den Rahmen, Iris aus runden Dingen (Molekülkern, Kapselzeichen,
  aufsteigende Schachtel), Slide nur wo eine Linie über die Grenze läuft. Clips öffnen sich aus einem 16:9-Rahmen und ziehen sich in
  einen 16:9-Rahmen des Folgebilds zurück. Harte Schnitte **nur** an den drei Mid-Rolls, immer mit Form-Reim.
- Zahlen nach dataviz: eine Farbe pro Grafik, Nulllinie, direkte Labels, Quelle klein, jede Zahl ≥ 1,5 s stehen lassen.
- Zitat Q1 (Binagwaho) = `K.quoteCard98` (geschriebenes Zitat, vom Erzähler gelesen, kein Gesicht). Clips C1–C3 = echtes Material
  (`scenes/clips98.mjs`, Tag ORIGINAL FOOTAGE · Quelle, Bauchbinde NAME · ROLLE).

## 6 · Kapitel und Nähte
| Kapitel | Zeilen | Chunk | Träger an der Naht |
|---|---|---|---|
| Hook | H.01–1.12 + C1 | c01 Lead | Kapsel-Mond → Rezept-Kapsel → Molekül → Apotheke → Tresen → Gabel → Jahresstreifen → Kapsel-Mond → Vertrag → Labortisch → Rahmen → Clip C1 |
| Teil 1 · Die Entdeckung | 1.13–1.26 | c02 B1 | C1 zieht sich in den 16:9-Rahmen der Karte von 1.13 zurück (`C01_INTO` = [720, 400, 480]) |
| **MR 1** (harter Schnitt) | nach 1.26 | c02→c03 B1 | runde Mündung des Flaschenhalses → runder Deckel der Archivbox 2001 |
| Teil 2 · Der Test (HIV) + Tafel | 2.01–2.13 | c03 B1 | Tafel faltet sich klein → HUD oben rechts |
| Schritt 1 · Der Preis | 3.01–3.30 + C2 | c04 B1 | STEP-Zelle → Stufenkarte |
| **MR 2** (harter Schnitt, B1→B2) | nach 3.30 | c04→c05 | Tischkante y 700 → Grundlinie des 10-Jahres-Streifens y 700 |
| Preis Fortsetzung, Kanal-Aufruf | 3.31–3.46 | c05 B2 | ferne Tür öffnet sich auf Kisumu |
| Schritt 2 · Menschen (Kisumu 2050, Akinyi) | 4.01–4.18 + Q1 | c06 B2 | Kapsel-Mond über Kisumu (Leitbild 3) |
| Kinder, England, Planet | 4.19–4.33 | c07 B2 | — |
| **MR 3** (harter Schnitt, B2→B3) | nach 4.33 | c07→c08 | Globus (960, 470, r 230) → Globus der WHO-Regelkarte |
| Schritt 3 · Eine Regel für alle + C3 | 5.01–5.12 | c08 B3 | — |
| Ziele 2030/35/40/50, Tafel ON TIME, To-do | 5.13–5.26 | c09 B3 | Latte → Linie der Zielstraße → 2050-Pfosten wird die Tafel |
| Schluss, Kernsatz, Kanal, 2050, Ende | 6.01–END | c10 B3 | Papierkante → Gabel; Lampe → Kapsel-Mond (Thumbnail B); Tafel ZERO YEARS APART → Endbild 15 s |

## 7 · Nicht wiederholen
Keine Straße/Weichen/Hebel/Jahreszähler (#95), kein Küchentisch, keine Glastür-Reihe (#81), keine Leiter/Treppe als Fortschritt,
kein Zifferblatt, kein Globus mit Flaggen, kein Gehirn, keine Platine, keine Roboterhand, kein DNA-Doppelhelix-Klischee, keine Spritze
als Symbol, kein rotes Kreuz. Gabel (H.08) kehrt **nur einmal** bewusst wieder (6.01). Vollständige Liste: `docs/shots.md` §4.

## 8 · Gates (vor jedem Bericht)
Kontaktbogen alle 0,33–0,5 s + jede Grenze ansehen · `tools/calm.py`, `tools/smooth.py`, ffmpeg freezedetect, `tools/seam.mjs` ·
Bild-Check §13.14: Figuren aufrecht, keine überlappenden Labels, Palette streng, nichts Wichtiges unter y 860 (Untertitel),
HUD-Zonen frei (Tag oben links x < 1160, y < 100; Mini-Tafel oben rechts x > 1500, y < 170 solange sie sichtbar ist).
Ein Wow pro Abschnitt: 1.07 (Hook), 2.10 (Tafel), 4.01 (Kisumu), 4.19 (Kinder), 5.19 (ON TIME), 6.13/6.17 (Ende).
