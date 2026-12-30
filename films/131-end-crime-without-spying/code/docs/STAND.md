# Film #131 „I Asked 3 AIs to End Crime Without Spying“

Stand 30.12.2026, **Konto A baut.** Geplant für Sonntag, 3.1.2027, 17:00 Wien. **Hochladen (YouTube oder Drive) erst nach Jakobs Okay zum fertigen Film.**

**Freigaben (Jakob, 30.12.)**
- Skript: „wenn das feedback eingearbeitet ist kannst du ganzen kriminalfilm bauen bitte“. Eingearbeitet: Die Familiengeschichte in Kapitel 7 ist anonym und milder erzählt.
- Thumbnails: „die kamera ohne die logos sonst passt alles“. A Kamera ohne Logos, B Handschellen mit Logos, C Auge mit Logos (Projektordner `thumbnails/film-131/`, Paartitel in `titel.md` dort).

**Gültig**
- Sprechtext: [vo-v10.txt](../../skript/vo-v10.txt), mit Clip-Marken [vo-v10-clips.txt](../../skript/vo-v10-clips.txt)
- Zeitachse aus der echten Stimme: `code/audio/timing.json`, 18:28 Minuten, 42 Aufnahmen, 5 Clips (48,9 s, 4,4 %)
- Bildliste: 305 Bilder ([shots.md](shots.md), von Hand nur [pictures.tsv](pictures.tsv)), [Bewegungsplan](MOTION.md), [Baubrief](BAUBRIEF.md), Eintrag in `films/MOTIVE.md`
- Stimme, Clip-Dateien und Adressen: privates Repo `good-takeoff-intern`, `uebergabe/131`

**Arbeitsordner neu aufbauen:** `bash code/audio/fetch_work.sh`, dann `bash code/audio/rerun.sh` (schreibt timing.json, slots.json, clips.json, Untertitel), danach in `code/`: `python3 ../../../bausatz/shotliste.py`. Bilder der Clips: `code/audio/clip_frames.sh`.

**So geht es weiter**
1. Hook (H.01 bis H.18) bauen, Motion-Kritiker, dann Stationen 1 bis 8 mit Schluss, je Station ein Kritiker.
2. Musik (Lyria 3.5, ein Stück je Kapitel), Geräusche per Code, Mischung.
3. Endrender über GitHub Actions, Vorschau in den Feedbackraum, Jakobs Okay abwarten.
4. Kurz vor dem Upload die Mordrate 2026 neu prüfen (3.26 „looks set for“).
5. Beschreibung: Claude ist von Anthropic, die Antworten der KIs sind gekürzt zitiert. Bei der Familiengeschichte kein Name.

**Beim Bild beachten**
- „Text me when you get home“ ist das Leitmotiv: Anfang, Wendepunkt (4.18), Schluss. Beim letzten Mal ohne Angst.
- Die drei KIs müssen sofort als Claude, ChatGPT und Gemini erkennbar sein (Lino, 30.12.), alle über eine Funktion gezeichnet.
- Keine Küchentische, Bäckereien, Kaffeetassen, Großmütter (Lino, 30.12.).
- Gewalt nie zeigen, Kinder nie als Opfer. Türen, Licht, Telefon genügen.
- Vorwürfe gegen Polizisten sind Vorwürfe: „accused“ und „suspected“ stehen lassen.

**Kosten:** [verbrauch.md](../../verbrauch.md)
