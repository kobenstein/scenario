# Film #131 „I Asked 3 AIs to End Crime Without Spying“

Stand 31.12.2026, **Konto A.** Alle Stationen, Musik, Geräusche und Mischung sind fertig, der Motion-Kritiker hat frei gegeben ([motion-kritik.md](motion-kritik.md)). **Fertig, privat hochgeladen und eingeplant: `_-JdH8M6fbU`, Sonntag, 3.1.2027, 17:00 Wien**, 18:28 Minuten, Thumbnail A und Playlist gesetzt.

**Offen**
- Studio am Mac: Werbung und Werbepausen (`verpackung/anzeigen.md`, `playlist.md`), Thumbnail-Test A/B/C, Abspann, Untertitel (`verpackung/untertitel-en.srt`, mit Zeitangaben).
- Kopie des Masters in Drive und auf 6A: 3.228.189.276 Bytes, sha256 `f06f8f2142887e81bea5900ae1169d0b3e2f9d3b3954f6ae7e852a7b40fe7a32`.
- Nach dem Erscheinen: Kurs-Kommentar posten und anpinnen, nach 24 Stunden die Klickrate prüfen.

**Freigaben (Jakob, 30.12.)**
- Skript: „wenn das feedback eingearbeitet ist kannst du ganzen kriminalfilm bauen bitte“. Eingearbeitet: Die Familiengeschichte in Kapitel 7 ist anonym und milder erzählt.
- Thumbnails: „die kamera ohne die logos sonst passt alles“. A Kamera ohne Logos, B Handschellen mit Logos, C Auge mit Logos (Projektordner `thumbnails/film-131/`, Paartitel in `titel.md` dort).

- Hochladen: „sobald filme fertig sind gleich in youtube schedulen“ (30.12.), ohne weiteres Okay zum fertigen Film.
- Studio-Schritte am Mac: per Karte freigegeben (30.12.).

**Gültig**
- Sprechtext: [vo-v10.txt](../../skript/vo-v10.txt), mit Clip-Marken [vo-v10-clips.txt](../../skript/vo-v10-clips.txt)
- Zeitachse aus der echten Stimme: `code/audio/timing.json`, 18:28 Minuten, 42 Aufnahmen, 5 Clips (48,9 s, 4,4 %)
- Bildliste: 305 Bilder ([shots.md](shots.md), von Hand nur [pictures.tsv](pictures.tsv)), [Bewegungsplan](MOTION.md), [Baubrief](BAUBRIEF.md), Eintrag in `films/MOTIVE.md`
- Stimme, Clip-Dateien und Adressen: privates Repo `good-takeoff-intern`, `uebergabe/131`

**Arbeitsordner neu aufbauen:** `bash code/audio/fetch_work.sh`, dann `bash code/audio/rerun.sh` (schreibt timing.json, slots.json, clips.json, Untertitel), danach in `code/`: `python3 ../../../bausatz/shotliste.py`. Bilder der Clips: `code/audio/clip_frames.sh`.

**So wird der Film gebaut**
1. Ton: in `code/audio/`: `python3 sfx/all.py <Ausgabe>`, dann `python3 mix.py <Stimme> <Musik> <Ausgabe>`.
2. Bild: `node tools/cloud_render.mjs start …/code`, dann `fetch …/code film.mp4` (`CLIP_FRAMES` und `DISABLE_SYSTEM_FONTS_LOAD=1` setzen).
3. Master: `python3 bausatz/master.py film.mp4 ton.m4a subtitles.ass master.mp4 --worte code/audio/timing.json`.
4. Hochladen: `code/tools/upload131.py`, Texte in `verpackung/` (Beschreibung, Schlagwörter, Werbepausen, Abspann, Vergleich mit den letzten zehn Filmen).

`shots.md` und `MOTION.md` beschreiben bei 7.04 bis 7.07, 7.16, 7.36, S.03 und S.04 noch die alten Bilder. Gültig ist der Code.

**Beim Bild beachten**
- „Text me when you get home“ ist das Leitmotiv: Anfang, Wendepunkt (4.18), Schluss. Beim letzten Mal ohne Angst.
- Die drei KIs müssen sofort als Claude, ChatGPT und Gemini erkennbar sein (Lino, 30.12.), alle über eine Funktion gezeichnet.
- Keine Küchentische, Bäckereien, Kaffeetassen, Großmütter (Lino, 30.12.).
- Gewalt nie zeigen, Kinder nie als Opfer. Türen, Licht, Telefon genügen.
- Vorwürfe gegen Polizisten sind Vorwürfe: „accused“ und „suspected“ stehen lassen.

**Kosten:** [verbrauch.md](../../verbrauch.md)
