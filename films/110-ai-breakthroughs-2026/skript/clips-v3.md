# Film 110 · Interview-Clips zu skript-v3 (Original Footage)

Stand 23.12.2026, Clip-Agent. Grundlage: `skript-v3.md` / `vo-v3.txt` (faktengeprüft, `ampelseite.md`), `regeln/clip-schritt.md`, REGELN §7.
Maschinenlesbar mit allen Feldern (Untertitel-Zeilen, Download-Fenster, Rohuntertitel): `code/audio/clips.json`.

## Ergebnis

- **8 Clips, zusammen 68,4 s.** Das sind 4,9 % von etwa 23:10 Laufzeit (VO + Einordnungssätze + Clips, ohne Pausen) und 5,3 % von 21:30. `tools/clip_check.py`: GRÜN.
- **Verteilung:** Plätze 29, 21, 16, 10, 7, 4, 2, 1. Damit hat jede der vier Gruppen des Countdowns mindestens einen Clip. Der engste Abstand ist C7 → C8 mit 58 s eigenem Film (Regel ≥ 45 s).
- **Quellen:** jedes Quellvideo nur einmal. 3 Clips sind grün, 5 gelb, keiner rot.
- **Wortlaut:** an den Untertiteln belegt, Kontext ±30 s gelesen. Jeder Clip endet mit einem vollständigen Satz.
- **Ausgeschlossen:** keine Tao-Clips (#115).
- **IDs:** C3 bleibt Jessie Gommers, weil sie so im Skript (`[CLIP C3]`) und in `clips_cfg.json` steht. Deshalb läuft C4 (Waymo) im Film vor C3.

## Tabelle (Filmreihenfolge)

VO-Zeit = geschätzter Clip-Start bei 145 Wörtern/min, mit allen Einordnungssätzen und Clips davor.

| ID | Platz | VO-Zeit | Sprecher, Rolle | Quelle, Datum | in → out (Dauer) | Wortlaut | Ampel |
|---|---|---|---|---|---|---|---|
| C1 (optional) | 29 Pottwale | 1:57 | Gašper Beguš, Linguist UC Berkeley, Linguistics Lead Project CETI | American Cetacean Society SF Bay, Webinar-Vortrag Sept. 2026, Upload 3.10.2026, [IvLRdEbecqs](https://www.youtube.com/watch?v=IvLRdEbecqs) | 23:57.1 → 24:01.8 (4,7 s) | „And what we found is that actually, that these clicks are not clicks." | gelb |
| C2 | 21 Kyra | 6:15 | Catherine Brownstein, Scientific Director, Gene Discovery Core, Manton Center, Boston Children's Hospital | OpenAI Forum, 4.8.2026, [SJJBPwlPpww](https://www.youtube.com/watch?v=SJJBPwlPpww) | 36:05.6 → 36:14.2 (8,6 s) | „When we had given it, um, uh, 20 solved cases and it got 19 correct, but when we looked at the one it hadn't gotten correct, we were wrong." | grün |
| C4 | 16 Waymo | 8:39 | Tekedra Mawakana, Co-CEO Waymo | Stanford GSB „View From The Top", 5.6.2026, [j_7X7WZcCx8](https://www.youtube.com/watch?v=j_7X7WZcCx8) | 0:29.7 → 0:43.4 (13,7 s) | „The question in the back of my mind always was, what would it take for people to trust technology, given that every person I'd ever met would say to me, ‚My cell phone constantly drops. How is this going to work?'" | grün |
| C3 | 10 MASAI | 13:45 | Jessie Gommers, Mitautorin der MASAI-Studie, Radboud UMC | AP Archive, 9.2.2026 (gedreht 28.1.2026), [ll4f8f4T1gw](https://www.youtube.com/watch?v=ll4f8f4T1gw) | 2:05.4 → 2:15.0 (9,6 s) | „The breast radiologist was still the one who made the final recall decision. So at this point, AI is not taking over." | gelb |
| C5 | 7 Fermat | 16:14 | Kevin Buzzard, Professor Imperial College London, leitet die Lean-Formalisierung von Fermat | aboutlogic #26, 2.12.2026, [FapDpeOoumA](https://www.youtube.com/watch?v=FapDpeOoumA) | 2:23.9 → 2:28.5 (4,6 s) | „I was, I was over the moon because it saved me a job, right? It was great." | gelb |
| C6 | 4 Mary | 18:01 | Mary, erste Teilnehmerin der Paradromics-Studie (Connexus-Chip), Michigan | Paradromics, „First Participant: Real-Time Speech", 14.9.2026, [BOYepHpDAns](https://www.youtube.com/watch?v=BOYepHpDAns) | 1:04.5 → 1:12.0 (7,5 s) | „I love the change of seasons in Michigan and my favorite one is the fall." (synthetische Stimme aus dem Chip) | grün |
| C7 | 2 Riemann | 20:38 | Martin Bridson, President Clay Mathematics Institute, Oxford | Numberphile, „What next for the Millennium Prizes?", 30.11.2026, [pPIfPh8VCcI](https://www.youtube.com/watch?v=pPIfPh8VCcI) | 16:01.4 → 16:10.8 (9,4 s) | „We have a Lean verification that says the, the Riemann hypothesis is, is solved, is true, but we don't have a human understanding of, of why that is yet." | gelb |
| C8 | 1 Bauchspeicheldrüse | 21:45 | Ajit Goenka, Radiologe Mayo Clinic, Erstautor der REDMOD-Studie (Gut, 22.4.2026) | Plain English with Derek Thompson, 5.5.2026, [fjCf1dYe8NY](https://www.youtube.com/watch?v=fjCf1dYe8NY) | 23:27.2 → 23:37.5 (10,3 s) | „So, that is the challenge with pancreas cancer, is that it does not scream. It whispers. And so, this is what we're trying to do, is that we are trying to amplify that whisper." | gelb |

Bauchbinde je Clip: Name · Rolle · 2026 · ORIGINAL FOOTAGE (Texte in `clips.json` → `lower_third`). Eingebrannte Untertitel: keine bekannt, bei C6 am Bild prüfen.

## Einfügestellen und Einordnungssätze

Jeweils: nach dem Ankerabsatz den Einordnungssatz als eigenen Absatz einsetzen, danach `[CLIP Cx]`. Alle Ankerabsätze kommen in `vo-v3.txt` genau einmal vor. Kein Einordnungssatz enthält das Kürzel AI. Monate stehen nur dort, wo das Datum der Aussage belegt ist.

| ID | Nach Absatz (wörtlich) | Neuer Einordnungssatz | Danach im Skript |
|---|---|---|---|
| C1 | „To us, it always sounded like clicking. Nothing more." | **In September, Gašper Beguš, a Berkeley linguist who studies these whales, disagreed.** | „An algorithm listened to a thousand of those bursts." |
| C2 | „For most of her life, her illness had no name. Now it does." | **Catherine Brownstein, a geneticist at Boston Children's Hospital, remembers how her team knew the machine was ready.** | „How many answers like hers are still sitting in a file?" + `[MID-ROLL]` (der Clip liegt vor der Marke) |
| C4 | „No hands on the wheel. No feet on the pedals." | **In a talk at Stanford, Waymo's co-chief executive, Tekedra Mawakana, named the question she always asked herself.** | „This year, rides like that passed nine hundred thousand a week. …" (die Zahl beantwortet ihren Zweifel) |
| C3 | „So a machine reads them too." | steht schon im Skript, ebenso `[CLIP C3]`: „One of the researchers on the trial explains who still makes the call." | „This year, the trial reported its answer." |
| C5 | „The machine had needed eleven days." | **On a podcast released in December, Buzzard was asked how he took the news.** | „Six. The little padlock next to a web address." (danach `[MID-ROLL]`) |
| C6 | „The first sentence she chose was: "Okay, I have a lot to say."" | **And she does. Here she is in a recording the chip's maker released in September.** | „Then she called her grandchildren." |
| C7 | „And the prize goes only to a proof that people understand. So officially, the problem is still open." | **Martin Bridson heads the institute that awards that prize. In November, he described where things stand.** | „After more than a century and a half, a machine has checked the proof. Now it's waiting for us to catch up." |
| C8 | „The cancer that is almost always found too late was already there, in the file." | **On a podcast in May, Ajit Goenka, the Mayo Clinic radiologist who led that work, explained why doctors miss it.** | „Of the people who were later diagnosed, it saw the cancer in nearly three of every four." |

Die Einordnungssätze kommen zusammen auf 111 Wörter (etwa 46 s). Getestet: `tools/regel_check.py` auf vo-v3 mit eingesetzten Sätzen und Clip-Marken. Der Hinweis „CLIPS 1" fällt weg, es kommen keine neuen Hinweise und kein HART dazu.

Daten zur Einordnung: Mawakanas und Brownsteins Auftritte haben kein belegtes Veranstaltungsdatum (nur das Upload-Datum), deshalb steht dort kein Monat. Das Jahr zeigt die Bauchbinde.

## Fair Use (vier Fragen) und Personen-Check (§2.5f)

| ID | 1 kommentiert? | 2 kurz, nicht Kern? | 3 ersetzt nicht? | 4 Sinn bleibt? | Person in den Nachrichten? |
|---|---|---|---|---|---|
| C1 | ja: der Satz dreht „Nothing more" um, die Erzählung löst mit den Vokalen auf | ja: 5 s von 76 min | ja | ja: er meint vokalähnliche Laute (das sagt der nächste Satz im Original und das Skript kurz danach) | nein |
| C2 | ja: belegt, dass die Maschine eine Lücke der Fachleute fand | ja: 9 s von 39:32, eine Antwort in der Fragerunde | ja | ja: im Original folgt, dass das Team nur eine von zwei Ursachen gesehen hatte und die Maschine beide. „we were wrong" sind ihre Worte | nein |
| C4 | ja: Zweifel, den die Erzählung mit den Fahrtenzahlen beantwortet | ja: 14 s von 49 min, Antwort auf die Einstiegsfrage | ja | ja: es geht um das Vertrauen der Leute in die Technik | kein aktueller Skandal (ältere Kritik an einer Äußerung auf der TechCrunch Disrupt 2025) |
| C3 | ja | ja: ein Soundbite von mehreren, 4:03 | ja | ja | nein |
| C5 | ja | ja, mit Hinweis: derselbe Satz ist der Teaser der Folge (0:00 und Kapitel „It saved me a job"); 5 s von 70 min | ja | ja: Kontext ±30 s, er baut weiter an einer Lern-Website zum Beweis; die Freude ist echt, der Ton heiter | nein |
| C6 | ja | ja: 8 s von 4:41, nicht der erste Satz (der Höhepunkt „Okay, I have a lot to say." bleibt Zitat im Skript) | ja | ja | Privatperson, nur Vorname wie im Skript |
| C7 | ja | ja: 9 s von 23:46 | ja | ja: Kontext ±30 s, Wehmut, dass die Maschinen dem menschlichen Verstehen voraus sind | nein |
| C8 | ja | ja: 10 s von 42:48 | ja | ja: Kontext ±30 s, mit Symptomen ist es meist zu spät; das Flüstern sind die frühen, unauffälligen Zeichen | nein |

## Ampel im Einzelnen

- **Grün:** C2 (offizieller OpenAI-Kanal; die Sprecherin arbeitet nicht bei OpenAI), C4 (Uni-Kanal Stanford GSB), C6 (offizieller Firmenkanal; im ganzen Untertitel keine Musik markiert). Bei allen drei ist licensedContent=false.
- **Gelb:** C1 (Vortrag eines gemeinnützigen Vereins, kein Uni-Kanal, licensedContent=false), C3 (Nachrichtenagentur AP, licensedContent=true, „You can license this story through AP Archive"), C5 (Podcast, licensedContent=true), C7 (Numberphile, licensedContent=true), C8 (Podcast von Spotify/The Ringer, licensedContent=true).
- **Content-ID-Risiko:** C3, C5, C7, C8. Nach dem privaten Upload unter Prüfungen/Urheberrecht nachsehen. Bei einem Anspruch wird der Clip durch eine Zitatkarte ersetzt (clip-schritt.md).

## Beim Download prüfen (Ton und Bild)

Die Zeitmarken sind aus 15-s-Untertitelsegmenten linear interpoliert und auf etwa ±1,5 s genau. `clips.json` hat deshalb `dl_from`/`dl_to` mit je 3 s Rand, dazu `pre_words`/`post_words`, also die Wörter direkt vor dem Einstieg und nach dem Ausstieg. Den Schnitt am Ton setzen, dann `in`/`out` nachtragen.

- **C1:** Zoom-Webinar mit Folien. Ist die Sprecherkachel zu sehen, Ausschnitt K5 oder Redner plus Folie (K1). Ist nur die Folie zu sehen, C1 streichen oder Reserve R1 nehmen. Mit 4,7 s ist der Clip nah an der Untergrenze von 4 s.
- **C2:** Forum-Format. Prüfen, ob Brownstein groß im Bild ist, sonst Kachel-Ausschnitt. Der Handy-Klingelton bei ~37:54 liegt außerhalb des Fensters.
- **C3:** Satzanfang „The breast radiologist" liegt zwischen 2:05 und 2:08. Untertitel sagen „radiologist", die AP-Shotlist „radiologists": am Ton entscheiden (`clips_cfg.json` hat noch die Shotlist-Fassung). Sonst stimmen Untertitel und Shotlist wörtlich überein.
- **C4:** Einstellung auf Mawakana, nicht auf die Moderatorin (Amira Weeks).
- **C5:** Derselbe Satz ist im Cold Open als „It's great" untertitelt. Am Ton prüfen, ob „It was great" stimmt. Mit 4,6 s ist der Clip nah an der Untergrenze.
- **C6:** Prüfen, ob die Stimme im September-Video schon die aus dem Heimvideo rekonstruierte ist. Das Skript sagt direkt davor „It's her own, rebuilt from a home video". Klingt sie generisch, den Clip streichen oder den Einordnungssatz ändern. Prüfen, ob der dekodierte Text im Bild eingeblendet ist (dann `burned: true`).
- **C7:** Die Untertitel haben keine Satzzeichen. Hörbar prüfen, dass nach „yet" eine Satzgrenze kommt (danach folgt „and particularly this week …").
- **C8:** Videopodcast. Einstellung auf Goenka, der wohl zugeschaltet ist.

## Reserven und Alternativen

- **R1 für C1:** UC Berkeley, „Researchers discover whale "vowels"", [eFbnYQI-Oa0](https://www.youtube.com/watch?v=eFbnYQI-Oa0), 12.11.2025, Lizenz CC BY (grün), manuelle Untertitel, keine Musik markiert. 0:18.0 → ~0:27.8: „So codas are groups of clicks. So what we found is that, in a sense, their codas, these groups of clicks, are very similar to human vowels." Bild und Ton sind besser als bei C1, aber die Bauchbinde zeigt 2025. Die Ampelseite führt den Befund genau deshalb als GELB (zuerst 2025 erschienen). Nur Einstellungen mit Beguš im Bild verwenden (Walbilder: courtesy UDAR/Project CETI).
- **C2 länger** (14,2 s) ab „We knew that the model, when we were working together developing this tool, was ready to go." (~35:59.9).
- **C3 länger** (13–16 s) ab „And in the MASAI trial, AI was not a substitute of the breast radiologist." (~1:59.5).
- **C4 andere Stelle:** [28:57] „This is really about building a product that I would put my son in, that I would trust other people to put their kids in, that proves out its worth in societal benefit." (29:00.0–29:10.4), nach „… And getting out at the other end."
- **C7 kürzer:** [3:29] „A Lean certificate is, is not enough because the rules don't talk about a Lean certificate." (~5 s).
- **C8 kürzer** (~4,7 s) bis „… It whispers."

## Verworfen

- Tao (alte C1/C2): Vorgabe, Kern von #115.
- Paradromics, „Mary's Journey" (MQDByq0DoVs, 16.12.2026): durchgehend Musik = rot. Das Video zeigt denselben ersten Satz, aber unter Musik.
- Beguš bei CBS KPIX (WV5a6tIV5K0, Reupload auf seinem Kanal): CBS = rot.
- Project CETI, „The phonology of sperm whale coda vowels" (L59pNqxvFdw, 15.4.2026): Animation, keine Person im Bild.
- Kommentar-Kanäle zu Schriftrolle, UCL-OP, Kyra, Bauchspeicheldrüse (Anton Petrov, Dr Ben Miles u. a.): keine Fachleute im O-Ton. NBC/ABC: rot.
- Insilico/Zhavoronkov (Platz 25): Streit um Altersaussagen. Buckmaster: Streit um die Urheberschaft. OpenAI-Erdős-Film und Maynard-Short (handelt nicht von Riemann): passen nicht.
- AP-Dublette VTdS2M3n6Vk. Kein offizielles Video zu Herculaneum-Schriftrolle, UCL-OP oder Mayo/REDMOD gefunden (YouTube-Suche 23.12.).

## Alte Kandidaten (skript/clips.json) → neu

| alt | neu |
|---|---|
| C3 Gommers | C3 (unverändert) |
| C4 Buzzard | C5 |
| C7 Bridson | C7 (Zitat jetzt gefunden: 16:01) |
| C8 Mary (MQDByq0DoVs) | C6, jetzt aus BOYepHpDAns (ohne Musik) |
| C9 Mawakana | C4 |
| C1/C2 Tao, C5 Maynard, C6 Buckmaster, C10 OpenAI Erdős | gestrichen |
| neu | C1 Beguš, C2 Brownstein, C8 Goenka |

## Aussprache (Stimme und `align_ps.py`)

Nicht im cmudict: begus `B EH G UW SH` (BEH-gusch), ajit `AH JH IY T`, goenka `G OW EH NG K AH`, bridson `B R IH D S AH N`, mawakana `M AA W AA K AA N AA`, tekedra `T EH K EH D R AH`, waymo's `W EY M OW Z`. „Gašper" steht als gasper im cmudict (`G AE S P ER`), gesprochen wird GASCH-per.

## Methode

- **Transkripte:** Die vorgesehene Quelle api.scrapecreators.com antwortet mit 401 „Invalid API key". Der Proxy injiziert dort keinen Schlüssel; getestet wurden x-api-key, api-key und Bearer. youtube-transcript-api ist IP-gesperrt. Deshalb kommen alle Untertitel über das vidIQ-Transkript-Werkzeug: 11 Abrufe à 5 Credits = 55 Credits. Metadaten (Kanal, Datum, Lizenz, licensedContent, Beschreibung) kommen aus der YouTube Data API (über den Proxy, funktioniert).
- **Felder in `clips.json`:** `transcript` = Wortlaut mit Satzzeichen und korrigierten Namen. `caption_raw` = Rohuntertitel (dort z. B. „reman" statt Riemann, „lean" statt Lean). `cues` = Untertitelzeilen ≤ 34 Zeichen ohne Stotterer.
- **Für die Ampelseite:** Der C3-Wortlaut ist jetzt an Untertitel und Shotlist geprüft; offen ist nur „radiologist(s)". Zu Mary: Das Paradromics-Video vom 16.12.2026 nennt sie in der Erzählung „A nurse first, then in hospital administration". Das Skript braucht das nicht, aber damit gibt es jetzt eine Quelle.
