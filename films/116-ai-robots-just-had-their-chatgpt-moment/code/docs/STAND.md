# Film 116 · Stand

**28. Dezember 2026, 18:20 Wien (Konto B): HOCHGELADEN UND EINGEPLANT** für Mi 30.12.2026, 17:00 Wien, Video `DKGCONUByMU`. Lino hat den Film angesehen und freigegeben. Studio-Schritte sind erledigt, siehe [`../../verpackung/studio-auftrag.md`](../../verpackung/studio-auftrag.md). 17:31, 1080p30, −14,1 LUFS, Untertitel eingebrannt. Die Modell-Sperre meldet FREI.

Master: 3.657.637.836 Bytes, sha256 `caf02beed70e20170cd0b2961bb3b815e5b1ecfedf6f812e392472b60ffa55d5`.

## Offen
1. 30.12., 17:03: Kurs-Kommentar anpinnen, 17:20 Release-Check (Konto B)
2. 31.12., 17:00: Klickrate lesen
3. Kopie der Originaldatei nach Drive („#116 … / 1 Film“)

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
