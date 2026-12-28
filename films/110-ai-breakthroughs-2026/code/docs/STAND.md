# Film 110 · Stand des Baus

Stand 28.12.2026, 19:20. **Neue Fassung hochgeladen und eingeplant: `C2HUlOHkq6o`, privat, Termin Di 29.12.2026, 17:00 Wien.** Lino wollte vor dem Termin ein besseres Startbild, hängende Füße bei 0:14 und eine Leiste mit Platz und Titel. Alles ist gebaut, Lino um 18:08: „ok passt so, kannst hochladen“. Alle Studio-Schritte sind auf der neuen Fassung gesetzt und nach dem Neuladen abgelesen (`../../verpackung/studio-auftrag.md`). Die erste Fassung `7GOc4KleYNQ` ist aus dem Plan und aus der Playlist, privat, im Titel steht „(OLD VERSION)“. Zeile 90 in der Filmtabelle steht. Alle zehn Teile haben Note 8, die Modell-Sperre ist frei. Lehren: `LEHREN.md`. **Bitte nichts davon noch einmal setzen.**

**Was noch kommt:** am 29.12. früh drei Faktenpunkte (`faktenstand.md`) · 17:01 Kurs-Kommentar setzen und anpinnen (Konto B) · Kontrolle, Filmtabelle auf „online“ · Original nach Drive „1 Film“ (liegt in Stücken im Projektordner von Konto B, `film-110/master/`) und auf „Jakob - 6A“ · Belegung löschen, Archivzeile.

**Weitermachen nach einem Abbruch:** Die Tabelle unten sagt, was steht. Die Notizen der Agenten liegen in `bau-notizen/`, die Berichte der Kritiker in `kritik/`, die Aufträge in `auftraege/`. Ein neuer Agent macht mit denselben Aufträgen dort weiter. Verbrauch: `../../verbrauch.md`.

**Freigaben von Lino (27.12.):** Denkstufe high nur für diesen Film (REGELN §10). Skript und Hörfassung: „ok kannst den film bauen“ (13:22), der Text bleibt, wie er ist. **Die Veröffentlichung hat Lino am 28.12. um 16:31 Uhr freigegeben.**

| Teil | Zeilen | Zeit | Datei | Gebaut |
|---|---|---|---|---|
| Hook | H.01 bis H.13 | 0:00 bis 1:06 | `scenes/hook.mjs` | ja, dazu alle gemeinsamen Dinge (`docs/dinge.jpg`) |
| 1a | 1.01 bis 1.34 | 1:06 bis 3:31 | `scenes/s1a.mjs` | ja, 27.12. auf high |
| 1b | 1.35 bis 1.63 | 3:31 bis 5:36 | `scenes/s1b.mjs` | ja, 28.12. auf high |
| 2a | 2.01 bis 2.30 | 5:38 bis 7:45 | `scenes/s2a.mjs` | ja, 27.12. auf high, Schlussnote 8 |
| 2b | 2.31 bis 2.56 | 7:46 bis 9:43 | `scenes/s2b.mjs` | ja, 28.12. auf high |
| 2c | 2.57 bis 2.79, A.01 bis A.10 | 9:44 bis 11:56 | `scenes/s2c.mjs` | ja, 28.12. auf high |
| 3 | 3.01 bis 3.46 | 11:58 bis 15:24 | `scenes/s3.mjs` | ja, 27.12., dazu die Bühne für Clip C5 |
| 4a | 4.01 bis 4.24 | 15:26 bis 17:25 | `scenes/s4a.mjs` | ja, 28.12. auf high |
| 4b | 4.25 bis 4.55 | 17:25 bis 19:40 | `scenes/s4b.mjs` | ja, 28.12. auf high |
| 5 | S.01 bis S.15, E.01 bis E.06, Schlussbild | 19:40 bis 21:16 | `scenes/s5.mjs` | ja, 28.12. auf high |

**Modell-Sperre, Schritt render: FREI** am 26.12. für alles Gebaute und den Bausatz (`../../modell-nachweis.json`). Alles stammt nachweislich von Opus 5.6 mit Denkstufe max.

**Was Jakob festgelegt hat:** Titel „The 30 Biggest AI Breakthroughs of 2026“, Bildtext „30 AI Breakthroughs 2026“, die drei Thumbnails (A Sternbild, B Schriftrolle, C Planet). Aller Code von Opus 5.6 max (seit 27.12. auf Linos Freigabe high). „top quality“, an der Qualität wird nie gespart. Ruhiges Tempo. Nach dem Bau ohne Abnahme in den nächsten freien Termin um 17:00 Wien, nicht am Tag direkt neben #118.

## Einrichten auf einem neuen Rechner

```bash
# oben im Repo scenario, das private Repo good-takeoff-intern liegt daneben
cat ../good-takeoff-intern/uebergabe/110/material.tar.* > /tmp/110.tar    # Prüfsumme steht dort in der README
mkdir -p /tmp/f110/v4 && tar xf /tmp/110.tar -C /tmp/f110/v4              # nach /tmp/f110/v4, so erwarten es die Skripte
npm ci --prefix bausatz
cd films/110-ai-breakthroughs-2026/code
bash audio/clip_frames.sh /tmp/f110/v4/clipsrc /tmp/f110/v4/clipframes
export CLIP_FRAMES=/tmp/f110/v4/clipframes DISABLE_SYSTEM_FONTS_LOAD=1    # in jeder neuen Shell
node audio/clip_stage.mjs C5                                              # setzt den Clip in seine gezeichnete Bühne
CHUNKS=hook node ../../../bausatz/render.mjs --snap H.01,H.06,H.10 --scale .4 --sheet /tmp/f110/probe.jpg
```

Im Paket liegen alle 60 Sprachaufnahmen mit Wortzeiten, elf Musikstücke, alle Interview-Clips und die fertige Mischung. **Clips und alles mit Clip-Ton nie in dieses Repo**, es ist öffentlich.

## Reihenfolge ab hier

1. **„š“ ist repariert (27.12.):** `bausatz/fonts/InstrumentSerif.woff2` kennt jetzt š Š č Č ž Ž, aus derselben Ausgabe der Schrift. Alle alten Zeichen zeichnen Punkt für Punkt gleich, der Code des Bausatzes und sein Nachweis sind unverändert. Inter hat die Zeichen weiterhin nicht.
2. **Hook und Teil 3 fertig bauen,** zwei Agenten nach `BAUBRIEF.md`. Beide lesen zuerst `bau-notizen/hook.md` und `bau-notizen/s3.md` und schreiben am vorhandenen Code weiter.
   - Hook: die Fundstellen unten reparieren, dann H.12, H.13 und der Übergang aus H.11 heraus (geplant in `lib/hook_path.mjs`). Der Riss in `lib/path.mjs` soll feiner werden, der Rand der Ringe in `lib/hook_volcano.mjs` glatter. Zuletzt `sheets/dinge.mjs`, der daraus `docs/dinge.jpg` zeichnet: Diesen Bogen brauchen alle anderen Agenten.
   - Teil 3: die Fundstellen unten reparieren, dann 3.31 bis 3.46. Zuletzt in Arbeit war 3.30 (`lib/s3_studies.mjs`), dort als Erstes nachsehen. Die Platzzahlen fehlen noch, `numbers` in `lib/s3_parts.mjs` ist leer. Kleine Korrekturen in `lib/s3_snow.mjs`.
   - Beide: Geräusch-Liste nach `docs/geraeusche/<teil>.md`.
3. **Kritik an beiden Teilen** nach `KRITIKBRIEF.md`, allein, bevor weitergebaut wird. Was sie findet, kommt in den Baubrief.
4. **Vier Runden mit je zwei Teilen:** 1a und 2a · 1b und 4a · 2c und 4b · 2b und 5. Die Kritik einer Runde darf neben dem Bau der nächsten laufen. Noten und Runden in `motion-kritik.md`.
5. **Clips C1 und C8** mit `audio/clip_stage.mjs` in ihre Bühnen setzen, sobald 1a und 4b sie zeichnen. Vor dem Endrender prüfen, ob alle Clips mit Anfang und Ende in `audio/timing.json` stehen.
6. **Geräusche aus Code** nach den Listen, Muster in `films/113-the-biggest-ai-boom-has-barely-begun/code/audio/sfx/`. Sie ersetzen die sechs Geräusche aus der Bibliothek in `audio/mix.py`. Neu mischen auf −14 LUFS, danach einmal ganz anhören.
7. **Modell-Sperre, Endrender auf den GitHub-Rechnern, Untertitel, Master, Endkontrolle** nach `bausatz/README.md`, Abschnitt „Endrender und Master“. Vorher `code/docs/LEHREN.md` von #113 und #123 lesen: Bildkorn einfrieren, damit das Bild an den Nähten der 20 Rechner nicht springt, dann die Nahtprobe.
8. **Vor dem Upload** die flüchtigen Fakten neu prüfen (`../README.md`), dann der Skill `good-takeoff-upload`. Werbepausen auf das erste Bild nach dem Schnitt legen, also Zeit mal 30 aufrunden (Lehre aus #123). Den freien Termin frisch über die YouTube-API nachsehen.

Jeder Agent läuft mit `model: "opus"` und seit 27.12. mit `effort: "high"` (REGELN §10 „Ausnahme Film #110“), höchstens zwei Bau-Agenten gleichzeitig. Nach jedem Schritt einchecken und diese Datei nachziehen.

## Zeitplan

Gemessen: Zwei Agenten haben für 41 Bilder 3 Stunden 7 Minuten gebraucht. Alles andere ist daraus geschätzt.

| Schritt | Stunden |
|---|---|
| Hook und Teil 3 reparieren und fertig bauen (18 Bilder) | 2 bis 3 |
| Kritik daran | 2 bis 3 |
| 1a und 2a (64 Bilder) | 5 |
| 1b und 4a (53 Bilder) | 4 |
| 2c und 4b (64 Bilder) | 5 |
| 2b und 5 (47 Bilder) | 4 |
| Kritik der vier Runden, soweit sie nicht neben dem Bau läuft | 8 bis 9 |
| Geräusche, Mischung, Render, Kontrolle, Upload | 4 bis 6 |
| **Zusammen** | **rund 35** |

Pausen durch Nutzungslimits und das Einrichten kommen dazu.

| Start | fertig frühestens | Termin |
|---|---|---|
| Sa 26.12., nachmittags | Mo 28.12., früh | Di 29.12. 17:00 mit gut einem Tag Reserve |
| So 27.12., abends | Di 29.12., früh | Di 29.12. 17:00 knapp, Mi 30.12. 17:00 sicherer |
| Mo 28.12., mittags | Di 29.12., spät | Mi 30.12. 17:00, wenig Reserve |

## Bekannte Schwächen

### Hook, gemessen am 26.12. (seit 27.12. behoben: alle Übergänge der Tabelle; Stillstand 3,0 %, Helligkeit 78,8)
Ein harter Schnitt kommt nicht vor. Die Bewegung ist an den schnellen Stellen richtig (90-%-Wert 5,2), im Mittel etwas zu still: 7,1 % Stillstand, bei #123 sind es höchstens 2,7 %. Mit Helligkeit 77 ist er eine Spur zu dunkel, #123 liegt zwischen 79 und 90. Ein Bild steht im Mittel lange genug.

Übergänge, die am Anfang oder Ende nicht im richtigen Bild landen (`pruefen.mjs`). Je mehr Felder und je höher der Wert, desto sichtbarer. Fett ist sicher zu sehen:

| Zeit | Übergang | Felder | bis (von 255) | um |
|---|---|---|---|---|
| 0:07,2 | H.01 → H.02, Anfang | 24 | 12 | (953, 546) |
| 0:19,3 | H.03 → H.04, Anfang | 4 | 17 | (443, 398) |
| 0:26,4 | H.04 → H.05, Ende | 51 | 21 | (787, 298) |
| 0:36,5 | H.05 → H.07, Anfang | 34 | 37 | (729, 493) |
| **0:46,0** | **H.08 → H.10, Anfang** | 83 | **204** | (1078, 444) |
| 0:47,2 | H.08 → H.10, Ende | 2 | 11 | (1170, 330) |
| **0:49,9** | **H.10 → H.11, Anfang** | 210 | **112** | (950, 900) |

`pruefen.py` meldet dazu 22 Sprünge innerhalb der Bilder. Die größten: 0:10,8 (393 Felder um 1321, 328) · 0:33,4 und 0:33,5 (um 1100, 470) · 0:28,8 (um 819, 1012) · 0:42,2 (um 1359, 472) · 0:43,7 (um 1042, 488) · eine Reihe zwischen 0:13,1 und 0:16,2 unten in der Mitte (um 1180, 845). Manches davon kann gewollt sein, etwa ein Licht, das angeht. Niemand hat sie bisher einzeln angesehen: `--ausschnitte <ordner>` legt jedes Bild davor und danach nebeneinander.

### Teil 3, gemessen am 26.12. (seit 27.12. repariert, letzter Stand in `bau-notizen/s3.md`)
Die Bewegung passt (Mittel 0,86, 90-%-Wert 7,1, Stillstand 0,6 %), aber der Teil ist mit Helligkeit 113 deutlich heller als #123 (79 bis 90). Am hellsten sind 3.03, 3.04, 3.06, 3.09, 3.16, 3.17 und 3.28 mit 139 bis 154.

**Muss vor allem anderen weg:**
- **Flackern an vier Stellen** (`BLITZ`, drei oder mehr Blitze je Sekunde, gefährlich bei Epilepsie). 12:43,3 (3.10) und 12:51,7 (3.11): Die Kamera rast in etwa einer halben Sekunde an hellen und dunklen Stockwerken vorbei, fast das ganze Bild wechselt. 12:55,5 (3.12): Wolkenbänder. 14:05,8 (3.29): fallende Schilder. Die Fahrten langsamer machen. Das passt auch zu Jakobs „vl minimal zu schnell“ beim Hook von #113.
- **Harter Sprung bei 14:04,9** (3.29): Der Mensch und die Wand mit der runden Sprechöffnung im Vordergrund verschwinden von einem Bild zum nächsten.

Übergänge, die am Anfang oder Ende nicht im richtigen Bild landen:

| Zeit | Übergang | Felder | bis (von 255) | um |
|---|---|---|---|---|
| **12:03,4** | **3.01 → 3.02, Anfang** | 422 | **129** | (1628, 657) |
| **12:04,4** | **3.01 → 3.02, Ende** | 264 | **187** | (335, 482) |
| **12:19,5** | **3.02 → 3.06, Anfang** | 276 | **209** | (922, 1012) |
| 12:28,3 | 3.06 → 3.08, Anfang | 23 | 48 | (1305, 449) |
| 12:29,5 | 3.06 → 3.08, Ende | 137 | 17 | (877, 472) |
| 12:34,8 | 3.08 → 3.09, Ende | 6 | 10 | (885, 545) |
| 12:38,3 | 3.09 → 3.10, Ende | 26 | 16 | (976, 389) |
| 12:55,1 | 3.10 → 3.13, Anfang | 2 | 10 | (1800, 15) |
| **12:56,3** | **3.10 → 3.13, Ende** | 185 | **206** | (898, 1033) |
| 13:16,8 | 3.15 → 3.18, Anfang | 14 | 39 | (1183, 484) |
| 13:21,8 | 3.18 → 3.19, Anfang | 11 | 11 | (828, 746) |
| 13:36,8 | 3.19 → 3.23, Ende | 26 | 17 | (990, 396) |
| **13:50,2** | **3.24 → 3.26, Ende** | 64 | **110** | (422, 864) |
| **13:59,4** | **3.26 → 3.28, Ende** | 291 | **130** | (959, 933) |
| **14:11,2** | **3.28 → 3.30, Anfang** | 286 | **168** | (905, 433) |
| 14:12,1 | 3.28 → 3.30, Ende | 67 | 27 | (1201, 705) |

`pruefen.py` meldet dazu 45 Sprünge innerhalb der Bilder. Die größten: 12:33,3 (459 Felder um 1006, 621) · 13:05,6 (216 Felder um 1157, 277) · 13:14,2 (119 Felder um 1140, 483) · 12:24,0 (um 939, 61) · 12:36,3 (um 1303, 436) · eine Reihe von 13:01,5 bis 13:02,1 (um 1407, 562). Die Reihe von 13:50,6 bis 13:53,0 um (636, 495) sitzt am Suchfeld, vermutlich der blinkende Cursor.

Schrift:
- 3.02 (12:10,5): „WITH SOFTWARE“ ist am Bildrand abgeschnitten.
- 3.10 (12:38 bis 12:44): „N = 3“ mit 12 bis 18 px und „2026“ mit 26 px sind zu klein. „1993“ und „2008“ liegen dort, wo die Untertitel stehen.
- 3.26 (13:50 bis 13:54): „Search or type an address“ und „YOURBANK“ liegen dort, wo die Untertitel stehen.

### Speicher
Die Szenen behalten jedes große Blatt, das sie einmal gemalt haben. `pruefen.mjs` braucht deshalb für 29 Sekunden Hook bis 5,8 GB und für gut eine Minute Teil 3 mehr als 13 GB, dann bricht der Rechner den Lauf ab. Darum:
- `pruefen.mjs` immer in Stücken von höchstens 25 Sekunden: `CHUNKS=s3 node --expose-gc ../../../bausatz/pruefen.mjs --from 718 --to 740`. Ohne Zeitraum stürzt die Prüfung bei einem einzelnen Teil außerdem ab, weil sie Sekunden ohne Bild findet.
- Vorschauen mit `--jobs 1` oder `2`, nie zwei schwere Läufe gleichzeitig.
- Vor dem Endrender Blätter freigeben, die nicht mehr gebraucht werden. Ein GitHub-Rechner rendert vier Stücke zugleich. Reicht der Speicher dort nicht: `"args": ["--blur", "--jobs", "2"]` in `render-job.json`.

### Text und Ton
- Die Noten 8,3 / 8,8 / 9 gelten für die Textfassung v10a. Den letzten Schliff danach und die beiden Abo-Bitten hat kein Kritiker gelesen.
- Niemand hat die Mischung von Anfang bis Ende angehört.
- Musikstücke und Auswahl der Clips stammen noch aus der alten Fassung (Opus 5.5).
- Bewusste Abweichungen von den Regeln: Diagnosen im Hook und auf Platz 24, 11, 10 und 1 (REGELN §2.5c), Werbepausen teils mehr als zwei Minuten auseinander, die Leitfrage fällt erst bei etwa 0:51.
- Content-ID-Risiko bei den Clips C5, C7 und C8.

## Was es nur in Konto A gibt
Nichts davon wird zum Bauen gebraucht.
- Pfade unter `/mnt/project-files/`. Wo der Baubrief auf Thumbnail A verweist: Die drei Thumbnails liegen in Google Drive im Ordner des Films, die Adresse steht im privaten Repo in `gedaechtnis/scenario-film-110-ai-durchbrueche-2026.md`.
- Die sechs Geräusche aus der Bibliothek. In der fertigen Mischung sind sie schon drin, `audio/mix.py` läuft in Konto B erst mit den neuen Geräuschen aus Code.
- Der Feedbackraum. Den fertigen Film trägt Konto A dort ein.
