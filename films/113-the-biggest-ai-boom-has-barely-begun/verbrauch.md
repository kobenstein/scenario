# #113 Verbrauch (Tokens je Schritt, Sub-Agenten)

Gemessen = Token-Zählung des Sub-Agenten laut Harness. Die Haupt-Sitzung (Koordination, Bausatz, Zeitachse, Nähte, Upload, Prüfungen) ist nicht mitgezählt.
Render, Mix, Untertitel und Upload laufen als Programme auf der CPU und kosten praktisch keine Tokens.

## Neubau im Stil von #123 (diese Fassung)

Alle Agenten: claude-opus-5-6, Denkstufe max, im Protokoll geprüft.

| Start (Wien) | Schritt | Tokens |
|---|---|---|
| 24.12. 14:36 | Hook, erster Bau (am Nutzungslimit abgebrochen, Tokens nicht gemeldet) | offen |
| 24.12. 14:36 | Station 1 und 2a, erster Bau (386.567 + 202.793, am Nutzungslimit abgebrochen) | 589.360 |
| 24.12. 19:39 | Kritik Runde 1: Hook, Station 1, Station 2a (136.182 + 168.667 + 219.574) | 524.423 |
| 24.12. 19:39 | Geräusche per Code für den Hook | 233.744 |
| 24.12. 22:44 | Bau: Station 2b, 2c, 3a, 3b, Schluss (326.964 + 369.683 + 351.569 + 231.794 + 294.488) | 1.574.498 |
| 24.12. 22:46 | Nachbesserung Station 1 und 2a (367.851 + 333.920) | 701.771 |
| 24.12. 22:46 | Kritik Runde 2: Hook | 186.789 |
| 25.12. 05:08 | Kritik: sieben Abschnitte (218.113 + 347.785 + 285.054 + 357.393 + 358.067 + 339.705 + 297.242) | 2.203.359 |
| 25.12. 05:50 | Bild nach der Kritik: 2b, 3a, 3b, Schluss (218.076 + 133.937 + 190.178 + 178.428) | 720.619 |
| 25.12. 05:51 | Ton: vier Abschnitte und Mischung (250.282 + 261.980 + 216.107 + 357.388) | 1.085.757 |
| 25.12. 08:12 | Letzte Kritik mit fertigen Änderungen, Protokoll für den Nachweis, Ton-Prüfung (212.841 + 194.675 + 357.049 + 329.639 + 304.264 + 222.118) | 1.620.586 |

**Summe gemessen: 9,44 Mio.** Davon Bild 3,59 Mio, Kritik und Nachprüfung 4,54 Mio, Ton 1,32 Mio. Dazu rund 2,50 $ bei fal für die Mirelo-Fassung des Hooks, die Jakob abgewählt hat.
Die Haupt-Sitzung hat selbst geschrieben: Bausatz `lib/kit/`, Zeitachse `film.mjs`, Render-Ablauf, H.15 bis H.18, vier Bilder im Schluss und alle Korrekturen nach der letzten Kritik.

Hebel für die nächsten Filme:
- Ein Kritiker, der seine Änderungen in einer Probe-Kopie selbst baut und rendert, spart eine ganze Nachbesserungs-Runde.
- Von Anfang an im Stand schreiben, den die Modell-Sperre annimmt. Den übernommenen Bausatz neu zu schreiben hat hier einen halben Vormittag gekostet.
- Den Endrender auf 20 GitHub-Rechnern laufen lassen: rund 10 statt über 100 Minuten.

## Erste Fassung (Animation mit Opus 5.5, nicht veröffentlicht)

Gemessen = Token-Zählung des Sub-Agenten laut Harness. Die Haupt-Sitzung (Koordination, Upload, Prüfungen) ist nicht mitgezählt.
Render, Mix, Untertitel und Upload laufen als Programme auf der CPU und kosten praktisch keine Tokens.

| Schritt | Modell | Tokens | |
|---|---|---|---|
| Skript V3: 3 Kritik-Runden + Einarbeitung | Fable 5.2 | ~1,7–1,8 Mio | gemessen (je Runde 0,55–0,6 Mio) |
| Skript V3: Faktenzettel, Texter r0, Hook, Regel-Prüfer | Opus/Fable | ~0,6–0,8 Mio | geschätzt |
| Faktencheck | Opus | 229.016 | gemessen |
| Bauplan MOTION.md + Engine | Opus | 151.253 | gemessen |
| Ton (Stimme, Musik, SFX, Mix, Untertitel) | Opus | 167.437 | gemessen |
| Animation: Kit + Hook | Opus | 297.294 | gemessen |
| Animation P1 (Bau 233.201 + Nachbesserung 343.242 + Feinschliff 236.777) | Opus | 813.220 | gemessen |
| Animation P2 (219.194 + 366.918 + 212.886) | Opus | 798.998 | gemessen |
| Animation P3 (252.700 + 216.365 + 360.480 + 214.950) | Opus | 1.044.495 | gemessen |
| Animation P4 (251.403 + 349.067 + 255.080) | Opus | 855.550 | gemessen |
| Motion-Kritik (Hook 144.286, R1 817.429, R2 711.759, R3 190.921) | Opus | 1.864.395 | gemessen |
| Beschreibung + Tags | Opus | 155.138 | gemessen |
| Render, Master, Upload | – | ~0 | CPU |

**Summe ab Skript-Freigabe (gemessen): 6,38 Mio.** Davon Animation 3,81 Mio, Motion-Kritik 1,86 Mio, Rest 0,70 Mio.
**Mit Skript: ~8,7–9,0 Mio** (+ Haupt-Sitzung, nicht messbar).

Hebel für die nächsten Filme: Nachbesserungs-Runden sind die teuersten Posten (je Paket 0,2–0,37 Mio). Eine Station, die in Runde 1 auf 8 kommt, spart ~0,5 Mio (Fix + zweite Kritik).
