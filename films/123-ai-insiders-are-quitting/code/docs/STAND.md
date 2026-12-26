# Film 123 · Stand (26.12.2026)

Fertig, hochgeladen (https://youtu.be/D3zu9Y29Qcw), online ab 26.12.2026, 17:00 Wien. Laufzeit 19:37 (1.177,05 s, 35.312 Bilder bei 30 fps).

- **Animation:** Grundgerüst, Bausatz und alle elf Teile (Hook, Teil 1 bis 10) mit Opus 5.6 max geschrieben. Nachweis in `../modell-nachweis.json`.
- **Kritik:** letzte Noten je Teil am Ende von `motion-kritik.md`, kein Muss offen.
- **Nähte:** An 58 Stellen, an denen ein neuer Render-Prozess beginnen kann (alle 20 s), sieht das Bild gleich aus wie im durchlaufenden Prozess. Der Render darf also überall geteilt werden. Die Korngröße jeder gespeicherten Zeichnung steht fest in einer Tabelle, dazu gehört `node korn.mjs` nach jeder Bildänderung.
- **Harte Schnitte** nur an den fünf Werbepausen (166,49 · 402,41 · 594,55 · 777,44 · 933,07 s) und an den Interview-Clips.
- **Clips:** Die Bilder der sieben Interview-Ausschnitte liegen nicht im Repo. `render.mjs` sucht sie unter `F123CLIPS` und bricht mit `STRICT=1` ab, wenn sie fehlen. Diese Abschnitte rendert der eigene Rechner (`home` in `render-job.json`), den Rest die GitHub-Rechner.

Render, Zusammenfügen und Master: `bausatz/README.md`, Abschnitt „Endrender und Master“.
