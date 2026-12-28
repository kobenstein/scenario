# Film 116 · Stand

**28. Dezember 2026, 12:15 Wien (Konto B).** Alle 287 Bilder, Geräusche und Mischung sind fertig, der Film ist am Stück geprüft (Note 8, `kritik/film-1.md`). Die Modell-Sperre meldet FREI. Der Endrender 1 läuft. Geplant: 31.12.2026, 17:00 Wien. Die Veröffentlichung braucht noch die Freigabe von Jakob oder Lino.

## Offen, in dieser Reihenfolge
1. Endrender holen: `CLIP_FRAMES=<Clip-Bilder> node tools/cloud_render.mjs fetch films/116-ai-robots-just-had-their-chatgpt-moment/code film.mp4`
2. `python3 bausatz/pruefen.py film.mp4 --vergleich vorschau.mp4`
3. `python3 bausatz/master.py film.mp4 mix.m4a code/audio/subtitles.ass master.mp4 --worte code/audio/timing.json`, die drei Standbilder ansehen
4. Film zeigen, Freigabe holen, dann Skill `good-takeoff-upload`
5. Master nach Drive („#116 … / 1 Film“)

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
