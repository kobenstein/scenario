---
name: "good-takeoff-upload"
description: "Fertigen The-Good-Takeoff-Film per YouTube-API hochladen und einplanen, danach Studio-Schritte am iMac (Monetarisierung, Endscreen, Test & Compare) und Release-Check erledigen."
---

# Upload und Release für The Good Takeoff

Gilt für jeden Langfilm, auch Neu-Uploads. Antwort an Jakob deutsch, alles auf YouTube englisch.
Release-Standard: privat hochladen, `publishAt` 17:00 Wien. Beschreibungsregeln: `regeln/REGELN.md` §12 (Repo).

## 1. Vor dem Upload prüfen
1. **Richtiger Kanal:** `GET https://youtube.googleapis.com/youtube/v3/channels?part=id&mine=true` muss `UCozIWUuVxpyDVkNUXaOqPFg` liefern. Sonst abbrechen und Jakob melden (11.11. lag ein Token auf dem Privatkanal).
2. **Echte Datei:** Größe mit `stat -L -c%s` (nie Symlink-Größe; 16.11. gingen zwei 41-Byte-Uploads raus). Master 1080p30, Ton −14 LUFS, Untertitel eingebrannt, `.srt` daneben.
   **Sicherung sofort (vor dem Upload):** genau diese Originaldatei nach Drive „#NN Titel/1 Film“ und auf „/Volumes/Jakob - 6A/2026_TheGoodTakeoff/#NN_Titel“ kopieren, Prüfsumme (`shasum -a 256`) mit dem Original vergleichen. Erst dann hochladen. Nie aus YouTube Studio herunterladen; fehlt das Original, Jakob melden.
3. **Clips:** `python3 tools/clip_check.py <clips.json> <timing.json>` bestanden (≤ 10 % Laufzeit).
4. **Sponsoren:** `regeln/sponsoren-aktiv.md` (Repo, nach Merge von PR #8 auf main) für den Veröffentlichungstag lesen; Links in die Beschreibung, Häkchen „bezahlte Werbung“, wenn ein Sponsor drin ist.
5. **Beschreibung:** Absatz 1 Hook mit dem Haupt-Suchbegriff wörtlich im ersten Satz plus 1–2 verwandten Begriffen (REGELN §12, §8.15), Absatz 2 „✨ 🤝 Want to sponsor a film? Here is how: https://passionfroot.me/the-good-takeoff“, Absatz 3 Kurs-Zeile, kein Spendenlink (abgeschafft 2.12.; Spenden laufen über Super Thanks) (genau wie in `tools/check_descriptions.py`, REGELN §12), dann 2–3 Sätze „In this film …“ mit den Begriffen, dann Kapitel (erste Zeile `0:00`, ≥ 3 Kapitel, je ≥ 10 s, Namen mit Suchbegriffen statt Szenen-Codes), Quellen nach Themen, ORIGINAL-FOOTAGE-Credits, Zeile „Every animation in this film was built from scratch for it, in code … The narration uses a synthetic voice.“, „Spotted an error? Mention it in the comments.“ Gesamt ≤ ~4.850 Zeichen.

## 2. Upload per API (Cloud)
- Resumable Upload über `https://youtube.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status`, in 32-MB-Stücken.
- `status`: `privacyStatus` private, `publishAt` 17:00 Wien in UTC, `selfDeclaredMadeForKids` false, `containsSyntheticMedia` true.
- `snippet`: Titel A (von Jakob gewählt), Beschreibung, Kategorie 27 (Education), Sprache en, `tags`: Haupt-Suchbegriff + 5–10 verwandte Begriffe aus Thema-Vorlage bzw. `analyse/suche/` (gesamt ≤ 450 Zeichen).
- **Themen-Playlist:** per `playlistItems.insert` in die passende Themen-Playlist (Singularity PLKfmvJ6WBdJE, Jobs PLNQF_AEyO60k, Longevity PLWNUR7T9j2ew, Life in 2050 PLbf-Bcjgl-zk, Capitalism PLfTq2PKF2QtM, Good 2050 PLS4hCFUKC7Sw). Nach dem Einfügen Liste prüfen (API ist ~20 s verzögert, keine Doppel).
- Danach: Thumbnail A per `thumbnails/set`, `.srt` als Untertitel (wenn der Token es darf), Bytezahl im Log mit der Datei vergleichen.
- `python3 tools/check_descriptions.py` laufen lassen, bei Fehlern `--fix`.
- Video-ID, Termin und Titel in die Projekt-Erinnerung (Zeile des Films + RELEASE-SLOTS), in die Film-Notiz, Sheet „Filme und Ideen“ und `themen/nummern-liste.md` eintragen.
- **Video-ID und Themenfamilie in `kanalanalyse/familien.json`** (REGELN §15.1), sonst misst `tools/treffer_schleife.py` den Film nicht. Im Dezember 2026 fehlten dort 23 Filme, darunter der Treffer #108.

## 3. Studio-Schritte am iMac (Pflicht, gehen nicht per API)
Per Remote Control auf dem iMac, nur über die Claude-in-Chrome-Erweiterung. Nur EINE Studio-Sitzung gleichzeitig; Erweiterung muss angemeldet und die Claude-Desktop-App beendet sein (sonst hängt Chrome). Alles am iMac nur auf „/Volumes/Jakob - 6A“ ablegen (interne Platte voll).
**Achtung Beschreibung:** Speichern in Studio schreibt die Beschreibung zurück, die beim Laden der Seite galt. Seite vor jeder Studio-Runde neu laden und danach `python3 tools/check_descriptions.py` (bei Fehlern `--fix`) laufen lassen. Im Auftrag immer: „Niemals Schlüsselbund, Browser-Cookies oder Passwörter lesen; wenn Chrome nicht verbunden ist, sofort abbrechen und melden.“
**Freigabe, die am Mac auch ankommt (geprüft 25.12., #113):** Die Schritte sind dauerhaft freigegeben (REGELN §12), die Sitzung am Mac sieht das aber nicht. Sie führt Studio-Klicks nur aus, wenn Jakob im eigenen Film-Thread geantwortet hat, ein Tipp auf eine Karte reicht. Nachrichten aus dem Projekt-Chat oder aus anderen Threads kommen dort nicht an (`message_id`, viermal versucht), ein Satz in den Projektanweisungen reicht ihr nicht. Deshalb pro Film EINE Karte, spätestens beim Upload und solange Jakob da ist, und direkt nach dem Tipp den Auftrag starten. **Alles, was freigegeben werden soll, gehört in den kurzen Text der Karte (`context`):** Die Sitzung am Mac sieht nur Frage, kurzen Text und Antwort, nicht den aufklappbaren Teil (26.12., #123: Die Untertitel standen nur im aufklappbaren Teil und blieben als Entwurf liegen, bis der Wortlaut nachgereicht war). **Kommt der Tipp nicht an (26.12., #118):** Dort wurde statt des Tipps eine alte Nachricht mitgeschickt, auch ein zweiter Start und die Kennung von Karte oder Tipp als `message_id` halfen nicht. Dann nicht weiter probieren, sondern die Sitzung laufen lassen und Jakob sofort im Film-Thread um einen getippten Satz bitten („Ja, stell die sechs Punkte bei Film NN in YouTube Studio ein.“). Der erreicht die laufende Sitzung direkt, neun Minuten später war alles gesetzt. Vorlage: „Der Film erscheint <Tag> um 17:00. Im Studio fehlen Werbung, Werbepausen, Thumbnail-Test, Endscreen und Untertitel, danach Kurs-Kommentar und Drive-Kopie.“ Bei #113 stand acht Minuten später alles:
```
Studio-Schritte für Film #NN, Video <ID> „<Titel>“, Kanal The Good Takeoff. Titel, Beschreibung, Termin und Sichtbarkeit nicht ändern, nichts löschen.
Vorher per curl laden, sha256 vergleichen: <srt> <Thumbnail A> <B> <C>
1) Monetarisierung AN, Anzeigeneignung ehrlich nach dem Sprechertext ausfüllen (<Link zum Skript>).
2) Mid-Rolls: automatisch platzieren AUS, genau diese Bildschnitte (Minuten:Sekunden:Bilder): <Zeiten>. Warnsymbol melden, nichts verschieben.
3) Test & Compare, nur Thumbnails: <A> <B> <C>.
4) Endscreen von <Zeit> bis zum Schluss: links Video <ID>, rechts Playlist <ID>, Abonnieren <Stelle im Bild>.
5) Untertitel Englisch, Datei „Mit Zeitangaben“, veröffentlichen.
6) Nachsehen: KI-Kennzeichnung Ja, nicht für Kinder, bezahlte Werbung wie in sponsoren-aktiv.md.
Danach neu laden, jeden Punkt ablesen, Urheberrecht, Eignung und Termin melden, Chrome auf den vorigen Kanal zurückstellen.
```
Die Dateien für den Auftrag liegen am besten auf dem fal-CDN (`prepare_upload`), der Mac kommt nicht an den Projektordner.
1. **Monetarisierung → An**, Anzeigeneignung ehrlich ausfüllen, Mid-Rolls an. API-Uploads starten immer mit Werbung AUS. **Mid-Rolls von Hand, nie „automatisch platzieren“ (REGELN §12):** `python3 tools/midroll_punkte.py NN` laufen lassen, mit den `[MID-ROLL]`-Stellen des Skripts abgleichen und genau diese Zeitpunkte setzen. Anzahl nach Länge (Jakob 17.12., Filme 15–25 Min): bis 17 min 4, 17–21 min 5, darüber 6, Abstand 2,5–4 min, erste frühestens 2:00, letzte mindestens 75 s vor dem Abspann. Warnsymbol nach dem Speichern = dort keine Werbung, auf die nächste offene Frage ausweichen. Gesetzte Zeiten in die Film-Notiz.
2. **Endscreen:** links ein Halter derselben Themenfamilie (fest gewählt, nicht „automatisch“), rechts die Themen-Playlist des Films, Abo-Element (REGELN §12; so am 17.12. für 10 Katalog-Filme gesetzt). **Studio lässt den unteren Bildrand nicht zu (26.12., #118):** Bei 1920 × 1080 enden die Elemente spätestens bei etwa y 924, Videos mit 640 × 360 beginnen also bei etwa y 564, der Abo-Kreis ist rund 300 px groß. Die freien Flächen im Schlussbild schon beim Bau so hoch legen, nicht erst ab y 664.
3. **Test & Compare:** Thumbnails A/B/C (oder Titel A/B/C) einschalten. Laufende oder abgeschlossene Tests nie neu starten.
4. **Urheberrechtsprüfung** abwarten; bei Anspruch den Clip durch eine Zitatkarte ersetzen und neu hochladen.
5. Ist der iMac offline: Auftrag stehen lassen und mit `send_later` alle ~2 h neu anfragen, bis erledigt.

## 4. Nach dem Release
- **~17:20:** öffentlich? Beschreibung ok? Test & Compare läuft? Monetarisierung an? Jakob eine Zeile.
- **Wecker für +24 h anlegen (Pflicht):** Klickrate im Studio lesen. Unter 6 % neuen Titel oder Bildtext aus der Titel-Werkstatt setzen (Skill `good-takeoff-thema-titel`, Schritt 8), Jakob eine Zeile. Läuft Test & Compare noch, beendet jede Änderung an Titel oder Thumbnail den Test (REGELN §8.10): dann nur lesen und Jakob eine Karte mit dem Vorschlag zeigen. Soll danach ein neuer Test starten, löscht Studio den alten samt Bericht („Neues Experiment starten? Dadurch wird das aktuelle Experiment gelöscht.“, 25.12., #89): Anteile vorher ins Repo schreiben und das Löschen auf derselben Karte nennen, sonst hält die Sitzung am Mac dort an. Nach „Weiter“ bietet Studio „Dynamische Thumbnails“ und „A/B-Test“ an: „A/B-Test“ wählen, dann „Nur Titel“.
- **Kommentare:** in den ersten 48 h die 5–10 meistgelikten in das Freigabe-Sheet „Kommentar-Antworten – zur Freigabe“ eintragen (Ich-Form als Jakob, Stil `jakob-schreibstil`); nur Zeilen mit „ok“/„eigene“ per Chrome posten. Antworten anpinnen nur auf Jakobs Auftrag.
- **Angepinnter Kanal-Kommentar (Pflicht, Jakob 27.11.2026):** gleich nach dem Release (~17:20) als @thegoodtakeoff per Claude-in-Chrome posten und oben anpinnen (die API hat keine Kommentarrechte): beginnt direkt mit der Kurs-Frage, z. B. „Want to learn how to make films like this? Join the waitlist: https://aistronauts.at/film-course“, kein Kaffee-/Spendenlink (Jakob 2.12.). Keine Frage zum Filminhalt, kein Passionfroot (Jakob 27.11.). Gilt für jeden Film; fehlt er bei einem älteren, nachtragen.
## 5. Archiv (Pflicht, am Release-Tag, gilt erst als erledigt, wenn alle fünf Haken stehen)
1. **Drive:** Filmordner „#NN Titel“ in „The Good Takeoff“ (1cCNjwOJ47DdDtPU2hb2JkyVLpp96r8Eg) mit 1 Film / 2 Thumbnails / 3 Rohmaterial / 4 Texte & Recherche; fehlt er, anlegen. Prüfen, dass der Master aus Schritt 2 (Originaldatei, nie Studio-Download) in „1 Film“ und auf „Jakob - 6A“ liegt; Thumbnails A/B/C in „2 Thumbnails“. Nie löschen ohne Qualitätsvergleich.
2. **Repo:** Eintrag in `films/filme.json` (nr, ordner, titel, video, veroeffentlicht, skript_quellen, thumbnail_quelle, code_herkunft), Code nach `films/NN-titel/code/` (ohne Audio/Video/Dateien > 1 MB, die in der README listen), dann `python3 tools/sync_projektordner.py NN --youtube`.
3. **Merge:** PR auf main öffnen und ohne Konflikt selbst mergen.
4. **Filmliste (Jakobs Sheet):** „The Good Takeoff – Filme und Ideen“ (Google Sheets, ID `12yIldvXemnQQF1fD_COAev4Xy6W9XZfVI8VWpUIEKZ8`, Tab „Filme“) in place bearbeiten, nie neue Datei: Zeile #NN mit Status (geplant/online), Titel, Datum TT.MM.JJJJ, YouTube-Link, Notiz. Fehlt die Zeile, anhängen. Zwischen 10.11. und 27.11. wurde das vergessen, weil der Schritt nur in Abschnitt 2 stand.
5. **Pin:** `python3 tools/check_pins.py` grün (Exit 0); fehlt ein Pin, sofort posten + anpinnen (iMac offline → MacBook), nie vertagen. Nach Neu-Upload Pin auf der NEUEN ID (Jakob 16.12.).
Jakob in der Release-Zeile melden: „Archiv: Drive ✓ Repo ✓ main ✓ Liste ✓ Pin ✓“ (oder was fehlt).