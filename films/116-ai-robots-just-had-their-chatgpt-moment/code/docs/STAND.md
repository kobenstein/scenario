# Film 116 · Stand

**28. Dezember 2026, 13:00 Wien (Konto B): FERTIG, wartet auf Freigabe.** Endrender 1 und Master sind fertig und geprüft: 17:31, 1080p30, −14,1 LUFS, Untertitel eingebrannt, Bild gleich der geprüften Vorschau (Note 8, `kritik/film-1.md`). Die Modell-Sperre meldet FREI. Geplant: 31.12.2026, 17:00 Wien.

Master: 3.657.637.836 Bytes, sha256 `caf02beed70e20170cd0b2961bb3b815e5b1ecfedf6f812e392472b60ffa55d5`.

## Offen, in dieser Reihenfolge
1. Freigabe von Jakob oder Lino für die Veröffentlichung
2. Sicherung der Originaldatei nach Drive („#116 … / 1 Film“)
3. Upload mit dem Skill `good-takeoff-upload`: Beschreibung und Suchbegriffe in `verpackung/`, Thumbnail A, Titel A
4. Studio-Schritte, Release-Check, angepinnter Kommentar

Neu rendern, falls nötig: `render-job.json` ändern und hochladen, dann `node tools/cloud_render.mjs fetch …`, `bausatz/pruefen.py`, `bausatz/master.py` (Befehle in `bausatz/README.md`).

## Ton neu bauen
`python3 -B code/audio/mix.py <Arbeitsordner> --material <Ton-Material>`. Das Material liegt nicht hier, der Weg steht im privaten Repo. Einzelne Geräusche: `code/audio/sfx/<Teil>.json`.

## Angaben für den Upload
- Länge 17:30,56 (31.517 Bilder)
- Mid-Rolls von Hand: 3:13,5 · 6:42,7 · 9:28,4 · 12:09,1 · 15:16,3
- Endkarte: Kacheln erst ab 17:16,0, ruhige Flächen y 230 bis 600 (Wand) und y 564 bis 924 (Pflaster)
- 0:59 bis 1:00: schnelle Schnitte im Originalclip auf 22 % der Bildfläche. Vor dem Upload bewusst abnicken.

## Bekannte Schwächen, bewusst gelassen
- Stationen 6 und 7 sind lange sehr hell.
- Das Spinnennetz kommt zweimal vor (8.31 und 9.04).
- 12:53: die Nadel springt beim Wechsel der Zeile.
