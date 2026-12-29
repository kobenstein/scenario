# Studio-Schritte, Film 111: erledigt am 27.12.2026

**Video `peieDTZ0MlU`**, „AI Insiders: 2027 Will Feel Like 10 Years“, Kanal The Good Takeoff. Privat hochgeladen, Termin **Mo 28.12.2026, 17:00 Uhr Wien**. Lino hat am 27.12. auf einer Karte zugesagt: einplanen, mit Untertiteln, Werbung, Abspann und Kurs-Kommentar.

Konto B hat die Schritte am 27.12. zwischen 12:18 und 12:36 Uhr über Chrome am MacBook gesetzt, danach neu geladen und jeden Punkt abgelesen. Vorher war davon noch nichts erledigt. **Bitte nichts davon noch einmal setzen.** Titel, Beschreibung, Schlagwörter, Termin und Sichtbarkeit sind unverändert (Beschreibung nach dem letzten Speichern mit der Datei verglichen).

**Nachtrag 27.12., nach 12:48 Uhr:** Die Beschreibung ist per API geändert (Lino, Karte „Liste in die Beschreibung“): fünf Vorhersagen für 2027 als Liste oben, dafür Hook und „In this film“ gekürzt, Kommentar-Frage gestrichen. YouTube und `beschreibung.txt` sind gleich. Studio-Seiten vor dem nächsten Speichern neu laden, sonst schreibt Studio die alte Fassung zurück.

| Schritt | So steht es im Studio |
|---|---|
| Monetarisierung | An. Eignung ehrlich ausgefüllt („Nichts davon“, Begründung in [anzeigen.md](anzeigen.md)), Ergebnis „Für Anzeigen geeignet“ |
| Werbepausen | „Automatisch platzieren“ ist aus. Fünf Stellen (Minuten:Sekunden:Bilder): **3:41:00 · 6:22:26 · 9:40:15 · 12:50:11 · 15:14:22**, kein Warnsymbol |
| Untertitel | Englisch, Datei mit Zeitangaben, 608 Einträge, veröffentlicht |
| Abspann | 17:20,7 bis 17:35,7. Links das Video „MIT's 12 Possible Endings for AI“ (`9oR0hyWowPo`), rechts die Playlist „AI Singularity Explained“ (`PLKfmvJ6WBdJE`), Abo-Kreis in der Mitte (x 961, y 289). Geplant war y 180, höher lässt Studio ihn nicht zu |
| Thumbnail-Test | A/B-Test mit A, B und C gespeichert. Solange der Film privat ist, zeigt Studio „Nicht berechtigt“. Der Test startet mit der Veröffentlichung, bei #118 war es genauso |
| Angaben | KI-Kennzeichnung Ja, nicht für Kinder, bezahlte Werbung Nein (laut `regeln/sponsoren-aktiv.md` am 28.12. keine) |
| Urheberrecht | Kein Anspruch, „keine urheberrechtlich geschützten Inhalte gefunden“ |
| Filmtabelle | Zeile #111 in „Filme und Ideen“ eingetragen: geplant, Termin, Links zu YouTube, Repo und Drive-Ordner |

**Die Dateien dazu** (`https://raw.githubusercontent.com/kobenstein/scenario/main/` davor):

| Wofür | Datei | sha256 beginnt mit |
|---|---|---|
| Thumbnail A | `films/111-2027/verpackung/thumbs/f111-v2-a-10x-1280.jpg` | `f9cf0dcc05fa5573` |
| Thumbnail B | `films/111-2027/verpackung/thumbs/f111-v2-b-wildest-1280.jpg` | `a7cd00a6b3909d17` |
| Thumbnail C | `films/111-2027/verpackung/thumbs/f111-v2-c-crazy-1280.jpg` | `c2a8faaaee4a6a38` |
| Untertitel | `films/111-2027/code/audio/subtitles.srt` | `5601e45a6b02b4fa` |

## Release-Tag (Mo 28.12.): erledigt
| Schritt | Ergebnis |
|---|---|
| Öffentlich | seit 17:00:14 Uhr Wien, Beschreibung und Untertitel stimmen (per API verglichen) |
| Kurs-Kommentar | um 17:04 Uhr über Chrome am MacBook als @thegoodtakeoff gesetzt und angepinnt, danach ohne Anmeldung nachgelesen: genau einer, „Von @thegoodtakeoff angepinnt“. Text: „Want to learn how to make films like this? It's actually easy when you know how 😊 Join the waitlist: https://aistronauts.at/film-course“ |
| Werbung | „Aktiviert“, Mid-Rolls an. Auf der Filmseite lief schon eine Anzeige |
| Thumbnail-Test | „Wird ausgeführt“ mit A, B und C |
| Filmtabelle | Zeile 89 auf „online“, Notiz „online seit 28.12.2026 17:00 Wien“ |

**Klickrate nach 24 Stunden ✓** (29.12., nur abgelesen: [nach-dem-start.md](nach-dem-start.md)). **Noch zu tun:** Aufrufe und Haltekurve nach 7 Tagen, danach das Ergebnis des Thumbnail-Tests. Bis der Test endet, Titel und Thumbnail nicht ändern.

## Kopie des Films: in Drive erledigt, auf „Jakob - 6A“ offen
**Google Drive ✓ (27.12.2026, 13:48 Uhr nachgesehen):** In „#111 …/1 Film“ liegt `f111-ai-insiders-2027-master-2026-12-27.mp4`, 3.681.700.959 Bytes, sha256 `574fc74023dc6b16b4fa6289c9a6b862d3dc42060372a7699f2f61f7ab6d692b`. Die Prüfsumme der Kopie im Drive-Ordner am MacBook ist gleich wie beim Original, Drive zeigt 3,43 GB. Thumbnails, Clips und Hörfassungen lagen schon in den anderen drei Ordnern.

**„Jakob - 6A“ fehlt noch.** Die Platte hängt am iMac, der ist mit Konto B nicht verbunden. Ist er erreichbar: die Datei aus Drive auf die Platte kopieren („2026_TheGoodTakeoff/#111_…“) und die Prüfsumme vergleichen.

Eine zweite Kopie liegt im Projektordner von Konto B unter `film-111/master/`, in Teilen und mit Anleitung. Ton und Untertitel liegen unter `uebergabe/111/` in good-takeoff-intern. Nachbauen geht so: Bilder der Clips bereitlegen (`code/docs/STAND.md`, „Einrichten auf einem anderen Rechner“), Endrender mit `tools/cloud_render.mjs` neu starten (24 Minuten), dann `python3 bausatz/master.py film.mp4 f111-ton.m4a f111-subtitles.ass f111-master.mp4 --worte films/111-2027/code/audio/timing.json`.

**Für jeden Auftrag an eine Sitzung am Mac gilt:** Niemals Schlüsselbund, Browser-Cookies oder Passwörter lesen; wenn Chrome nicht verbunden ist, sofort abbrechen und melden.
