# Studio-Schritte, Film 111

**Video `peieDTZ0MlU`**, „AI Insiders: 2027 Will Feel Like 10 Years“, Kanal The Good Takeoff. Am 27.12.2026 privat hochgeladen, Termin **Mo 28.12.2026, 17:00 Uhr Wien**. Thumbnail A, Beschreibung, Schlagwörter und Playlist sind gesetzt. Lino hat am 27.12. auf einer Karte zugesagt: einplanen, mit Untertiteln, Werbung, Abspann und Kurs-Kommentar.

Hier steht, was nicht per API geht. Es braucht einen Mac mit Chrome, angemeldet als The Good Takeoff, und die Claude-Erweiterung. Von Hand geht es genauso, in derselben Reihenfolge.
Titel, Beschreibung, Termin und Sichtbarkeit bleiben, wie sie sind. Nichts löschen.

**Zuerst laden** (immer `https://raw.githubusercontent.com/kobenstein/scenario/main/` davor) und die Prüfsumme (`shasum -a 256`) vergleichen:

| Wofür | Datei | sha256 beginnt mit |
|---|---|---|
| Thumbnail A | `films/111-2027/verpackung/thumbs/f111-v2-a-10x-1280.jpg` | `f9cf0dcc05fa5573` |
| Thumbnail B | `films/111-2027/verpackung/thumbs/f111-v2-b-wildest-1280.jpg` | `a7cd00a6b3909d17` |
| Thumbnail C | `films/111-2027/verpackung/thumbs/f111-v2-c-crazy-1280.jpg` | `c2a8faaaee4a6a38` |
| Untertitel | `films/111-2027/code/audio/subtitles.srt` | `5601e45a6b02b4fa` |

1. **Monetarisierung an.** Eignung ehrlich ausfüllen, Vorlage: [anzeigen.md](anzeigen.md) („Nichts davon“).
2. **Werbepausen von Hand.** „Automatisch platzieren“ ausschalten, genau diese fünf Stellen setzen (Minuten:Sekunden:Bilder): **3:41:00 · 6:22:26 · 9:40:15 · 12:50:11 · 15:14:22**. Erscheint ein Warnsymbol, melden und nichts verschieben.
3. **Test & Compare, nur Thumbnails:** A, B und C aus der Tabelle.
4. **Endscreen von 17:20,7 bis zum Schluss:** links das Video „MIT's 12 Possible Endings for AI“ (`9oR0hyWowPo`), rechts die Playlist „AI Singularity Explained“ (`PLKfmvJ6WBdJE`), der Abo-Kreis oben in der Mitte (Mitte bei x 960, y 180). Freie Flächen: [playlist.md](playlist.md).
5. **Untertitel Englisch**, Datei „Mit Zeitangaben“, veröffentlichen.
6. **Nachsehen:** KI-Kennzeichnung Ja, nicht für Kinder, bezahlte Werbung laut `regeln/sponsoren-aktiv.md` (am 28.12.: keine).
7. **Neu laden und jeden Punkt ablesen.** Urheberrechtsprüfung, Eignung für Werbung und Termin melden.

**Am Release-Tag kurz nach 17:00:** Kurs-Kommentar als @thegoodtakeoff schreiben und oben anpinnen: „Want to learn how to make films like this? Join the waitlist: https://aistronauts.at/film-course“. Der Film sagt zweimal „The waitlist is in the pinned comment“, darum darf er hier auf keinen Fall fehlen.

**Für den Auftrag an eine Sitzung am Mac gilt immer:** Niemals Schlüsselbund, Browser-Cookies oder Passwörter lesen; wenn Chrome nicht verbunden ist, sofort abbrechen und melden.

## Sicherung in Drive und auf „Jakob - 6A“ (fehlt noch)
Konto B erreicht beides nicht. Das Original (3.681.700.959 Bytes, sha256 `574fc74023dc6b16b4fa6289c9a6b862d3dc42060372a7699f2f61f7ab6d692b`) liegt im Projektordner von Konto B unter `film-111/master/`, in Teilen und mit Anleitung.

Ist ein Mac mit Konto B verbunden, kopiert Konto B es dorthin. Sonst baut Konto A denselben Film in rund 15 Minuten nach. Die gerenderten Teile liegen bis **Mo 28.12., 08:20 Uhr Wien** bei GitHub, danach kommen 24 Minuten für einen neuen Render dazu:

1. Bilder der Clips bereitlegen: `code/docs/STAND.md`, „Einrichten auf einem anderen Rechner“, Schritt 0 und 1.
2. `CLIP_FRAMES=<Ordner der Bilder> node tools/cloud_render.mjs fetch films/111-2027/code film.mp4`
3. `python3 bausatz/master.py film.mp4 f111-ton.m4a f111-subtitles.ass f111-master.mp4 --worte films/111-2027/code/audio/timing.json` (Ton und Untertitel: `uebergabe/111/` in good-takeoff-intern)
4. Nach Drive „#111 …/1 Film“ und auf „Jakob - 6A“ kopieren, Prüfsumme der Kopie vergleichen.
