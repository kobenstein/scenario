# Film #120 „The Future of AI Is Better, Not Perfect“

**Seit Sa 2.1.2027, 17:00 Wien online (`BVluEqHaGuw`).** Release-Check und was noch offen ist: [playlist.md](../../verpackung/playlist.md). Alles darunter ist der Bauverlauf davor.

Stand 31.12.2026. **Konto A baut** (Branch `claude/project-thread-rh5eyn`, Auftrag Jakob 30.12.: „Bitte produziere Film #120 … komplett“). Vor dem Hochladen sieht Lino den fertigen Film. Lino hat das Skript am 30.12. für gut befunden und will den Film im anderen Konto produzieren lassen („protopia vom anderen account produzieren lassen?script is ganz gut eignetlich“). Danach wurden nur noch abgegriffene Bilder ersetzt, siehe unten.

**Gültig ist [vo-v18.txt](../../skript/vo-v18.txt)** (rund 2.580 Wörter, etwa 16 Minuten), zum Lesen [skript-v18.md](../../skript/skript-v18.md). Sie ist die freigegebene v17 mit zehn geänderten Stellen, siehe „Änderung v17 zu v18“. Die Fassungen v10 bis v17 sind Zwischenstände. **`skript/alt-v1-v9/` ist ein anderer, verworfener Film und wird nicht gebaut.**

## Erledigt vor dem Bau (30.12., Konto A)
1. Belegung auf Konto A, `stand` auf `baut`.
2. **Interview-Clips am Originalton geprüft.** Die vier Kelly-Stellen aus v17 stimmten im Wortlaut, stammten aber alle aus einem einzigen Gespräch mit Musik darunter. Beides verbietet REGELN §7. Darum kommen C6, C1, C7 und C2 jetzt aus vier anderen Kelly-Gesprächen ohne Musik. C4 (Yudkowsky) bleibt. Quellen und Zeitmarken: privates Repo, `uebergabe/120/README.md`.
3. Laden von YouTube: Jakob 30.12. per Karte „Ja, ohne Anmeldung“. Die Cookie-Datei wird für diesen Film nicht benutzt. Alle Ausschnitte sind da, mehr wird nicht gebraucht.
4. C7 getauscht: Burning Man LIVE zeigt nur ein Standbild, darum jetzt ein zweiter Satz aus dem Futurology-Gespräch („I believe in this idea of moving incrementally …“). C6 und C7 zusammen 19,6 s aus einem Video (Regel 20).
5. **Stimme fertig:** 33 Aufnahmen t00 bis t32, je Abschnitt die beste gewählt (Akzent, Wortlaut mit Whisper, Hauch). Seeds in `code/audio/seeds.json`, mp3s im privaten Repo `uebergabe/120/stimme/`.
6. **Zeitleiste fertig:** `code/audio/timing.json`, 15:33 Minuten, 272 Sätze, Werbepausen bei 2:26, 5:20, 8:13 und 11:59. Fünf Clips, 42,5 s (4,6 %), Abstände 52,7 und 47,0 s (Regel 45). Neu bauen: `bash code/audio/fetch_work.sh`, dann `bash code/audio/rerun.sh`.

7. **Musik fertig:** acht Stücke M0 bis M7, eines je Kapitel, auf Stimmen geprüft (keine drin) und zur Sicherheit davon befreit. Vorgaben in `code/audio/music/prompts.json`, Dateien im privaten Repo `uebergabe/120/musik/`.
8. **Bildplan fertig:** `code/docs/pictures.tsv` und `shots.md` (277 Zeilen, 172 Motive, Erklärgrafik 67 %), `MOTION.md` (Leitbild, Fäden, Nähte), `BAUBRIEF.md`, gemeinsame Dinge in `code/lib/f120_teile.mjs`. Die Clips laufen über `code/audio/clip_frames.sh`.

9. **Alle Kapitel gebaut und zweimal kritisiert** (30.12.): Hook, s1 bis s7 in `code/scenes/`, Bauteile in `code/lib/`. Alle Noten 8,0 bis 8,5, keine offenen Muss-Punkte: `motion-kritik.md`. Prüfaufträge: `BAUBRIEF.md`, `KRITIKBRIEF.md`. Die Bühne für Clip C2 zeichnet `code/audio/clip_stage.mjs`.
10. **Thumbnails Runde 2 fertig** (A und C neu als KI-Bild, Wunsch Jakob 30.12.): `verpackung/thumbnails.md`. H.29 zeigt das Motiv von C.
11. **Geräusche und Mischung fertig:** 134 Geräusche per Code (`code/audio/sfx/`), `mix_film.py`, −14,0 LUFS. Gemessen, nicht gehört.
12. **Endrender und Master fertig** (31.12.): 27.988 Bilder, −14,0 LUFS, Untertitel an drei Stellen geprüft. `pruefen.py` meldet 45 Bildsprünge, alle in Streifen angesehen: schnelle Fahrten, Übergänge und die Interviews, kein echter Fehler, keine Blitze.
13. **Verpackung fertig:** `verpackung/` (Beschreibung, Tags, Titel, Playlist, Werbepausen). Hochladen: `code/tools/upload120.py`.
14. **Hochgeladen und eingeplant** (31.12.): `BVluEqHaGuw`, Sa 2.1.2027, 17:00 Wien. Offen: Studio-Schritte und Sicherung in Drive, Liste in `verpackung/playlist.md`.

## Danach
Ablauf nach Skill `good-takeoff-pipeline`: Studio-Schritte, Sicherung in Drive, Archiv.

- **Kosten:** Für diesen Film gilt keine fal-Grenze. Die 20 Euro betreffen nur Filme, in denen Gemini und ChatGPT über fal befragt werden (Lino 30.12.). Ausgaben in [verbrauch.md](../../verbrauch.md) eintragen.
- **Nicht zu früh:** Der Film darf **nicht vor dem 1.1.2027**, weil der Satz „From this January, New York makes the biggest labs report serious accidents“ erst dann stimmt, also nicht davor erscheinen. Kurz vor der Veröffentlichung prüfen, ob das Gesetz (RAISE Act) wirklich gilt.
- **Termin:** Sa 2.1.2027, 17:00 Wien (1.1., falls #129 nicht fertig ist). Lino bekommt die Vorschau gleichzeitig mit dem Einplanen (Jakob 30.12.).

## Beim Bild beachten
- Anfang, Zukunft und Schluss spielen **an derselben Haustür** mit den Bleistiftstrichen am Türrahmen. Keine Küche, kein Küchentisch.
- Der eine Schuh zieht sich durch: Du hältst am Anfang einen Schuh in der Hand, der Otter klaut später den Schuh des Mädchens, am Ende trägst du noch immer nur einen.
- Bleistiftstriche für die Körpergröße gab es schon in #113 (Szenen 2.32 und 2.36). Sie müssen hier deutlich anders aussehen.
- **Das Mädchen wohnt oben im selben Haus** (keine Enkelin, Jakob 30.12.). Es stellt sich am Ende von selbst an den Türrahmen, das ist ein Brauch im Haus. Es hat dort eine eigene Seite mit eigenen Strichen, sonst stünden die alten Striche der Tochter höher als sein neuer. „There's still a lot of door“ braucht im Bild sichtbar freies Holz über dem Strich.
- Die Trompete des Vaters kommt von oben durch die Decke.

## Beim Ton beachten
- Aussprache von Saint Helena, Basel und Yudkowsky steht als Lautschrift in `code/audio/make_segments.py` und ist geprüft.
- Der zweite Aufruf zum Abonnieren steht nach dem Schlusssatz.

## Inhaltlich nicht verändern
- Nie sagen, dass Meldungen allein das Fliegen sicher gemacht haben.
- Der Fall mit dem Ingenieur und dem Regenschirm ist ausgedacht und beginnt deshalb mit „Say it's a Thursday“.
- Belege: [recherche.md](../../recherche/recherche.md) (Abschnitt H) und [faktencheck-v12.md](../../recherche/faktencheck-v12.md), alle Korrekturen daraus sind eingearbeitet.

## Änderung v16 zu v17 (30.12.)
Lino: „ich find das witzig wie claude immer schreibt kitchen table etc.“ Neun Stellen: Küche, Tisch, Wasserkessel und kalter Tee sind raus, dafür Haustür, Treppe und der Schuh. Am Inhalt, an den Fakten und an den Clips hat sich nichts geändert. Regel-Check: 0 harte Treffer.

## Änderung v17 zu v18 (30.12., Konto A)
Zwei Anlässe, sonst ist nichts angefasst:
- **Keine Enkelin, keine Oma** (Jakob 30.12.: „enkelin stimmt wiederholt sich zu oft zukünftig anders auch kitchen table etc.“). Aus der Enkelin wird „the girl from upstairs“, aus der Urgroßmutter „the woman who lived in your house a hundred years ago“, und die Wale lästern jetzt über den Akzent der Nachbarn (Pottwal-Clans haben wirklich eigene Dialekte).
- **Andere Kelly-Clips:** Nur die Sätze direkt davor und danach sind angepasst, C1 steht jetzt hinter dem Bild vom wachsenden Kind.

Ein frischer Leser hat die geänderten Stellen geprüft, seine fünf Punkte sind eingearbeitet. Regel-Check: 0 harte Treffer, kein CLAUDE-BILD. Überschneidung mit früheren Filmen: 0,0 %.
