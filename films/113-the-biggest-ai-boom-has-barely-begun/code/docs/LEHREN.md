# Lehren aus dem Neubau von Film 113

Für die nächsten Filme im selben Stil. Jede Zeile hat hier Zeit gekostet oder einen sichtbaren Fehler verursacht. Regeln stehen in `regeln/REGELN.md`, hier steht nur, was beim Bauen auffiel.

## Rendern
- **Endrender auf 20 GitHub-Rechnern:** `render-job.json` ändern und pushen startet den Ablauf `render-film`, `node tools/cloud_render.mjs fetch films/NN-…/code film.mp4` holt alles ab. Der ganze Film (18:30, volle Größe, Bewegungsunschärfe) war nach 10 Minuten fertig, auf einem Rechner hätte er über zwei Stunden gebraucht.
- Clips liegen nie im Repo. Der Bereich mit dem Clip steht in `home` und wird auf dem eigenen Rechner gerendert.
- Immer `STRICT=1`. Ohne diese Einstellung fehlten in einer Vorschau drei Szenen, ohne dass jemand eine Meldung sah.
- Vor dem großen Render: ESLint mit `no-undef` und Testbilder mit `DISABLE_SYSTEM_FONTS_LOAD=1`. Die GitHub-Rechner haben keine Systemschriften, Zeichen wie der Pfeil fehlen dort.
- Nach dem Render jedes 15. Bild automatisch mit der letzten Vorschau vergleichen. Bei knappem Speicher bleibt eine Hilfsleinwand manchmal stumm leer.
- Beim Zusammensetzen der Teile verschiebt sich die Zeit um einige Millisekunden je Naht. `tools/final.sh` setzt die Zeit deshalb aus der Bildnummer (`setpts=N/(30*TB)`).
- Untertitel brennt `final.sh` lokal ein, mit `medium` 14 und mit `veryfast` 36 Bilder je Sekunde bei gleicher Dateigröße.

## Leinwand
- Eine Hilfsleinwand, die mehrmals gezeichnet wird, vorher mit `freeze()` festhalten, vor dem nächsten Gebrauch `reset()`. `clearRect` behält jedes je hineingezeichnete Bild im Speicher (8 MB je Bild).
- Eine Hilfe, die manchmal direkt ins Bild malt, braucht `save()` und `restore()` um den Aufruf. Sonst wandert eine Verschiebung ins nächste Bild (doppelter Kopf bei 11:16).
- In einem Übergang jedes Bild erst auf ein eigenes Blatt malen und am Stück einsetzen. Direkt durch eine Maske gemalt bleibt an der Kante eine helle Haarlinie.
- Korn-Kacheln platzen bei fast null Vergrößerung. Kleinste Größe begrenzen.

## Bild und Bewegung
- Tempo, das Jakob gefällt: 4 bis 4,7 s je Bild, jedes mindestens 1,5 s frei, Übergänge 0,9 bis 1,2 s. Messen mit `tools/check.mjs tempo`.
- Eine Tabelle für die Grenzen zwischen zwei Bau-Paketen (letztes und erstes Bild, Farben, Position) erspart eine Runde an den Nähten.
- Jeden Fund „SPRUNG“ von `pruefen.py` als Ausschnitt ansehen. Von 94 war einer echt, den hätte niemand sonst bemerkt.
- Bewegungsunschärfe steht als Tabelle in `data/quick.json`, gemessen an der Vorschau, nicht von Hand geschätzt.

## Kritik
- Ein Kritiker, der seine Änderungen in einer Probe-Kopie selbst baut, rendert und als Diff liefert, spart eine ganze Nachbesserungs-Runde.
- Jeden solchen Diff nach dem Einbau Bild für Bild nachsehen. Einer ließ ein Buch in einem einzigen Bild erscheinen.

## Modell-Sperre
- Von der ersten Zeile an so arbeiten, dass die Sperre es annimmt: neu schreiben, bevor man die alte Fassung liest. Übernommener Bausatz zählt nur, wenn er in `bausatz/` mit Nachweis liegt.
- Szenen müssen über `./scenes/${name}.mjs` geladen werden, sonst übersieht die Sperre sie. Reine Zahlen gehören nach `data/`.
- Viele kleine Änderungen per Skript treiben eine Datei über 15 %.
- Protokollseiten erst nach der letzten Code-Änderung holen, lückenlos.

## Ton
- Geräusche per Code: `audio/sfx/` (Rezepte je Abschnitt, Zeitpunkte aus dem Bild), Mischung mit `audio/mix_film.py`. Kein Mirelo nötig.
- Vor einem Werbeschnitt endet die Musik und beginnt danach neu.
- AAC hebt die Spitzen um rund 0,2 dB. Die Mischung vorher so weit senken, dass −1 dBTP auch nach dem Kodieren hält.

## Agenten
- Ein Agenten-Aufruf hält die Sitzung an, bis alle fertig sind. Parallel nur in einer gemeinsamen Nachricht.
- Der Rechner arbeitet nur, während ein Aufruf läuft. Lange Läufe deshalb im Vordergrund abwarten oder nebenher weiterarbeiten.
