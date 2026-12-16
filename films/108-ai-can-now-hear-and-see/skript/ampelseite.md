# #108 „AI Can Now Hear and See Better Than Us! GPT 6.3 Astra" · Ampelseite (Zweitprüfung)

Stand: 15.12.2026, 17:50 Wien (16:50 UTC). Release: Mi 16.12.2026, 13:00 Wien (Pilot §15.9: Faktencheck rot = Halt).
Geprüft: `skript/vo-v2.txt` (1.047 Wörter), dazu alle Marker [POST], [KARTE], [EINBLENDUNG], [CLIP] und [ERSATZ].
Ausgangspunkt: `recherche/faktenzettel.md`, `posts.json` und `clips.json`. Jede Aussage ist gegen die Primärquelle neu gelesen (Wege unten).
Regeln: REGELN §2.5b (frische Quelle mit Datum), §2.5f (Personen-Check), §7 (Clips), §15.9 (Pilot).
Zeiten: Schätzung mit 147,5 Wörtern/min plus Clips K1 7 s, K2 bis K4 je 8 s (wie `kritik.md`). Film-Ende ≈ 7:36.

**Ergebnis: 102 Prüfpunkte (78 Sätze im Sprechertext, 24 Marker): 84 grün · 15 gelb · 3 rot.**

- Rot sind 3 Sätze: einer zum Hören (1:04) und zwei zur Vedamore (4:15, 4:33). Bei der Vedamore widerspricht die eigene Quelle des Films, das README von Rohan Philip.
- Von den 15 gelben Punkten sind 4 die Clips K1 bis K4: Ihr Wortlaut ist offen, die ERSATZ-Sätze sind geprüft und grün.
- Für 10 gelbe Sätze steht unten ein fertiger Ersatz. Satz 1 darf bleiben.

---

## Rot: Halt. Diese drei Sätze müssen vor der Aufnahme raus

| Nr | Zeit | Satz (v2) | Warum falsch | Ersatz (exakter Wortlaut) |
|---|---|---|---|---|
| 14 | 1:04 | „Until now, its models didn't really listen. They read a transcript and looked at single frames." | OpenAI sagt das nur für die Analyse von Aufnahmen: „Until now, our models have relied on tools to analyze recordings, for example by transcribing speech or extracting individual frames from a video." (Launchseite, 11.12.2026). Als allgemeine Aussage ist der Satz falsch. Laut OpenAI hört GPT-4o seit 2024 direkt zu: „we trained a single new model end-to-end across text, vision, and audio" („Hello GPT-4o", 13.5.2024). Wer den Sprachmodus von ChatGPT kennt, merkt den Fehler sofort. | „Until now, when its models analyzed a recording, they read a transcript and looked at single frames." |
| 44 | 4:15 | „Its wreck was never confirmed." | Das README von Rohan Philip widerspricht (github.com/byrohan/Vetamore, gelesen 15.12.): „The UK Hydrographic Office recorded a 1953 salvage position just 1.49 km from the survey site. A 1969 account identifies Vedamore, confirms the recovery of her copper cargo … In 1985, a search team failed to relocate the wreck." Bergungsleute kannten das Wrack also. Offen ist nur, wo es heute genau liegt: Die beiden Bergungspositionen liegen 17 Bogenminuten auseinander (SALVAGE.md). | „Decades later, salvage crews brought up its copper. Then the wreck was lost again." |
| 48 | 4:33 | „So it may have found a ship lost for over a century." | Gleiche Quelle. Das Wrack war nicht über 100 Jahre verschollen: Jahrzehnte nach dem Untergang wurde es geborgen, danach ging es verloren (1985). „Lost for more than 100 years" ist die Überbehauptung aus In the Loop (JAd5tk1SPCE, Beschreibung, 15.12.). | „So it may have found the Vedamore again." |

Dazu gehört gelb Nr. 42: die Frage bei 4:05 „Can it crack a mystery that's a century old?" → „Can it find a ship that was lost twice?"

**Neuer Block 4:05–4:37 zum Einfügen** (+5 Wörter, ≈ +2 s):

> Can it find a ship that was lost twice?
> Developer Rohan Philip picked one: the steamship Vedamore, sunk off Ireland in the First World War. Decades later, salvage crews brought up its copper. Then the wreck was lost again. Astra rebuilt Earth's magnetic field as it was back then, corrected the old reported position, and landed near an unidentified wreck. It took about an afternoon.
> [POST F18 wie bisher, dazu eine dritte README-Zeile: „In 1985, a search team failed to relocate the wreck."]
> He calls it the leading candidate. Proof still needs a close look. So it may have found the Vedamore again.

Wenn „salvage crews" zu schwer klingt: „Decades later, its copper cargo was brought up. Then the wreck was lost again."

## Gelb: alle Ersatz-Wortlaute auf einen Blick

| Nr | Zeit | v2 | Ersatz |
|---|---|---|---|
| 17 | 1:29 | „An A.I. creator on X gave Astra only the sound." | „A user on X gave Astra only the sound." |
| 19 | 1:40 | „A mechanic in Brazil warns: without a look, a test drive and a diagnostic tool, there's no diagnosis." | „The head of a car-repair shop in Brazil warns: without seeing the car, testing it and reading its computer, there's no diagnosis." |
| 36 | 3:15 | „Unasked, it added close-ups of possible problems." | „To his surprise, it added close-ups of possible problems." |
| 42 | 4:05 | „Can it crack a mystery that's a century old?" | „Can it find a ship that was lost twice?" |
| 52 | 4:53 | „A person needs minutes." | „Someone who knows how needs minutes." |
| 53 | 4:54 | „But it was never trained for robots." | „But he says it had no robot training." |
| 56 | 5:11 | „We can't do that." | „Most of us can't do that." |
| 62 | 5:39 | „But some of its arrows show moves that never happened." | „The viewer pointed to arrows showing moves that never happened." |
| 75 | 6:59 | „Film it. Ask what it notices." | VO bleibt, dazu Bildtext „VIDEO UPLOAD: CHATGPT PLUS AND UP". Oder im VO: „Film it. If you have a paid plan, ask what it notices." |
| 1 | 0:00 | „A.I. can now hear and see some things better than us." | bleibt, solange bei 5:01 „in people's tests" stehen bleibt |
| M2 | 0:30 | Einblendung „Ursprung @techguyver …" | „FIRST KNOWN POST: @techguyver · 9 H AFTER LAUNCH", darunter „REPEATED BY @hqmank · @_wangbooth". @UniverseIce weglassen oder mit „(drawing)" kennzeichnen |
| M5, M10, M14, M21 | | Clips K1 bis K4 | Wortlaut, Zeitmarke und Musik am iMac prüfen. Die ERSATZ-Sätze sind geprüft und grün |

---

## Wege und Sperren

- **OpenAI-Launchseite:** per curl ganz geladen und als Text gelesen (15.12., 16:30 UTC).
  - Auf der Seite steht kein Datum.
  - Das Datum kommt vom YouTube-Launchvideo DqJv5m-Tr6s: 11.12.2026, 18:59:32 UTC.
  - Der X-Launch-Post kam um 19:11:38 UTC.
- **Help Center:** Artikel „Analyze uploaded videos with Video Understanding" per curl gelesen. Stand „Updated: 2 days ago" am 15.12.
- **X:** 20 Posts über publish.x.com/oembed gelesen (15.12., 16:20–16:40 UTC). Die Uhrzeiten sind aus der Post-ID berechnet.
  - Gekürzte Posts (endet mit „…") sind nur bis zur Kürzung lesbar.
  - Ein zweiter Weg zu den vollen Texten (Syndication-Endpunkt) wurde vom Auto-Modus blockiert. Ich habe das nicht umgangen.
  - X-Profile und Bios sind ohne Login nicht lesbar.
- **YouTube:** Data API v3 ohne Key, Endpunkte videos, channels und captions.list.
  - Untertitel herunterladen geht nur mit OAuth; youtube.com habe ich nicht aufgerufen.
  - Darum ist **kein Clip-Wortlaut geprüft**.
- **GitHub:** README, Analyse-Dateien und CSVs über raw.githubusercontent.com gelesen. api.github.com war gesperrt (403).
- **Every:** Der frei lesbare Teil ist gelesen. Der Rest liegt hinter der Bezahlschranke.
- **Vedamore-Geschichte:** uboat.net gelesen.
  - Nicht erreichbar und nicht umgangen: irishwrecksonline.net (Bot-Prüfung), greatwarforum.org (403), tech.news.am (403), theorg.com (403, nur Suchauszug).
- **Personen-Check:** per Websuche am 15.12.
- Kein vidIQ. Die Videos in den Posts habe ich nicht angesehen.

---

## Tabelle 1: Sprechertext

| Nr | Zeit | Satz (v2) | Ampel | Quelle + Datum | Notiz | Ersatz |
|---|---|---|---|---|---|---|
| 1 | 0:00 | „A.I. can now hear and see some things better than us." | gelb | @hqmank 13.12.; @TrungTPhan 13.12. (oEmbed). OpenAI-Seite 11.12., Kundenzitat Higgsfield: „faster than viewers can read it" | Belegt nur durch Einzeltests von Nutzern, es gibt keinen Vergleichstest zwischen Mensch und Maschine. Mit „some things" ist es als Zuspitzung vertretbar, weil 5:01 „in people's tests" nachliefert. Zum Titel siehe Nebenbefund 1. | bleibt (Bedingung oben) |
| 2 | 0:04 | „A hand writes on paper. The camera never sees the page. Only the hand, and the top of the pen." | grün | @hqmank (Kai), 13.12.2026, 05:19 UTC: „The camera only shows my hand and the top half of the pen. No paper. No pen tip." | – | – |
| 3 | 0:12 | „The A.I. hears the pen scratch. It watches the hand move." | grün | @techguyver, 12.12.: „using video + audio footage"; @_wangbooth, 12.12.: „根据声音和笔杆运动轨迹" (aus dem Geräusch und der Bewegung des Stifts) | Im lesbaren Teil des Posts von @hqmank steht nichts zum Ton (Post gekürzt). Der Aufbau, ein Video mit Ton, ist bei allen drei gleich. | – |
| 4 | 0:17 | „Then it writes back: Hello World. Capital H. Capital W." | grün | @hqmank, 13.12.: „It still got "Hello World" right. Capital H, capital W." | – | – |
| 5 | 0:21 | „You couldn't read that. It did." | grün | wie Nr. 2–4 | Es gibt keinen Menschentest. Der Satz spricht aber den Zuschauer an, der nur Hand und Stiftende sieht; das ist plausibel. | – |
| 6 | 0:28 | „This trick didn't come from its makers." | grün | OpenAI-Launchseite (ganzer Text, 15.12.). Beschreibungen der OpenAI-Videos DqJv5m-Tr6s, DGDYHz6j2-8, 0WppbTW8nb4, i-dwTuumiPA und jgPRijtENYI (11.12.) | OpenAI zeigt nirgends Handschrift. Die Videos selbst habe ich nicht angesehen. | – |
| 7 | 0:30 | „A user found it, hours after launch." | grün | @techguyver, 12.12.2026, 03:58 UTC, also 8 h 59 min nach dem YouTube-Launch | Ob er der Allererste war, lässt sich nicht belegen; der Satz braucht das nicht (siehe aber M2). | – |
| 8 | 0:33 | „Others repeated it. It worked for them too." | grün | @hqmank, 13.12.: „I replicated this test … got "Hello World" right". @_wangbooth, 12.12.: „我复现出来了 … 它真的行" (nachgestellt, es klappt wirklich). @UniverseIce, 13.12.: Kritzelei, „the result blew me away" | @UniverseIce hat gezeichnet, nicht geschrieben (M2). | – |
| 9 | 0:37 | „The machine came first. The list of what it can do is being written right now, by people like you." | grün | OpenAI, YouTube DGDYHz6j2-8, 11.12.: „What will you build now that your projects can see and hear?" | Kernsatz und Deutung. Getragen von den Nutzerfunden F01, F06 und F07. | – |
| 10 | 0:45 | „Within days, people got it to hear words typed on a keyboard it couldn't see." | grün | @TrungTPhan, 13.12.2026, 01:32 UTC (30,5 h nach dem Launch) | – | – |
| 11 | 0:51 | „To label Jimi Hendrix's guitar, note by note." | grün | @gakonst, 11.12., 22:17 UTC: „annotated by GPT 6.3 Astra". Sonic Field, 12.12.: „a cursor moves across the tablature Astra prepared". @guillermoflor, 12.12.: „mapped the tabs, chords and fingering tips onto the video" | „note by note" steht nicht im Post selbst. Es folgt aus der Tabulatur mit mitlaufendem Cursor (Sekundärquellen). Ob die Noten stimmen, ist ungeprüft; der Satz behauptet das auch nicht. | – |
| 12 | 0:54 | „And to teach smart glasses with no camera to see hands." | grün | @redp314, 13.12., 16:52 UTC. Dass die Even G2 keine Kamera hat, steht bei Engadget und Gizmodo (2025) | – | – |
| 13 | 0:58 | „It's called G.P.T. six point three Astra, from OpenAI, the company behind ChatGPT." | grün | OpenAI-Seite, 11.12.: „GPT‑6.3 Astra" | – | – |
| 14 | 1:04 | „Until now, its models didn't really listen. They read a transcript and looked at single frames." | **rot** | OpenAI-Seite 11.12. (Analyse von Aufnahmen); OpenAI „Hello GPT-4o", 13.5.2024 (direktes Hören seit 2024) | siehe Rot-Teil oben | „Until now, when its models analyzed a recording, they read a transcript and looked at single frames." |
| 15 | 1:10 | „Astra takes in sound and motion directly, the way we do." | grün | OpenAI-Seite, 11.12.: „for the first time, Astra can perceive motion and sound directly"; „can process sound directly as tokens" | „the way we do" ist ein Vergleich, keine Herstellerangabe. Vertretbar. | – |
| 16 | 1:15 | „OpenAI, on launch day:" | grün | YouTube DGDYHz6j2-8, OpenAI, 11.12.2026, 21:07 UTC (Data API, 15.12.) | – | – |
| 17 | 1:29 | „An A.I. creator on X gave Astra only the sound." | gelb | @atareh, 13.12.2026, 21:40 UTC: „I gave Astra 6.3 audio from a car and asked it to diagnose what was wrong with just the audio" | „only the sound" stimmt. Die Rolle „A.I. creator" ist nicht belegt: Die Bio ist ohne Login nicht lesbar, die Websuche vom 15.12. fand nichts. | „A user on X gave Astra only the sound." |
| 18 | 1:33 | „According to the post, it named a worn joint on the drive shaft, and modeled the part in 3D." | grün | @atareh, 13.12.: „(worn outer CV joint), it also created a 3D model to show the exact part" | Das äußere Gleichlaufgelenk sitzt an der Antriebswelle, die Übersetzung stimmt. Der Satz behauptet nicht, dass die Diagnose stimmt. Der Post ist gekürzt. | – |
| 19 | 1:40 | „A mechanic in Brazil warns: without a look, a test drive and a diagnostic tool, there's no diagnosis." | gelb | YouTube Q5pfc2h_rrU, Kanal „Oficina Megap Lub - Giovanni Eger", 13.12.2026, 21:00 UTC, Kanal-Land BR (Data API). Aus der Beschreibung: „Ninguém diagnostica sem ver o carro" und „Diagnóstico automotivo de verdade exige dados reais, evidências, teste e a leitura da central do veículo com scanner automotivo." | Brasilien stimmt. Eine Probefahrt („test drive") nennt die Quelle nicht, dort steht nur „teste" (Test). Laut Kanal ist Eger „CEO do Grupo Megap", also Chef einer Werkstatt, nicht als Mechaniker ausgewiesen. Es geht um ChatGPT, Gemini und Claude allgemein, nicht um Astra; das behauptet der Satz auch nicht. Video nicht angesehen (11 Aufrufe). | „The head of a car-repair shop in Brazil warns: without seeing the car, testing it and reading its computer, there's no diagnosis." |
| 20 | 1:48 | „Call it a first clue." | grün | Einordnung des Films. Die gleiche Wendung nutzt AICKStudio (w0TW2RXFFc8, 12.12.): „I'd use this as a first clue." | – | – |
| 21 | 1:50 | „But a sound can carry more than a fault. It can carry a secret." | grün | Überleitung zu F06 (Nr. 22–24) | – | – |
| 22 | 1:56 | „Tech writer Trung Phan shared a test: a man types, with the keyboard out of the picture." | grün | @TrungTPhan, 13.12.: „dude films himself typing but the keyboard is out of the recording frame". Rolle: schreibt den Tech- und Wirtschafts-Newsletter SatPost (reletter.com) | Wer das Video gemacht hat, ist unbekannt. | – |
| 23 | 2:02 | „Astra works out the words from the clicks and his fingers." | grün | @TrungTPhan, 13.12.: „Astra correctly guesses them based on sounds and his finger movements." | Wiedergabe des Posts, durch „shared a test" zugeordnet. Einen zweiten Versuch nur mit Ton zeigt @RJasonHA (13.12., ein Zeichen falsch). | – |
| 24 | 2:07 | „Then it comes to what may be a password, and chooses not to say it." | grün | @TrungTPhan, 13.12.: „Even chooses not to reveal what may be a password…" | – | – |
| 25 | 2:13 | „A good sign. Not a guarantee." | grün | Wertung | – | – |
| 26 | 2:15 | „For now, mute your mic before you type a password on a call. The clicks can give it away." | grün | Harrison, Toreini, Mehrnezhad, „A Practical Deep Learning-Based Acoustic Side Channel Attack on Keyboards", IEEE EuroS&PW 2023 (arXiv 2308.01074): 93 % der Tasten aus Zoom-Aufnahmen erkannt, 95 % mit einem Handy daneben | Stand 2023, unter Laborbedingungen. Der Rat ist gedeckt. | – |
| 27 | 2:26 | „Georgios Konstantopoulos has played guitar for twenty-two years." | grün | @gakonst, 11.12.: „I've practiced guitar for 22 years" | – | – |
| 28 | 2:29 | „One Jimi Hendrix song cost him countless hours." | grün | @gakonst, 11.12.: „I've spent countless hours studying this song" | – | – |
| 29 | 2:32 | „He gave Astra a live recording." | grün | @gakonst, 11.12.: „Little Wing by Jimi Hendrix in Royal Albert Hall 1969" | Ein Konzertmitschnitt. | – |
| 30 | 2:35 | „It labeled the guitar, note by note." | grün | wie Nr. 11 | wie Nr. 11 | – |
| 31 | 2:37 | „The song you never figured out might be one video away." | grün | Wertung mit „might" | Wie genau die Tabulatur ist, bleibt ungeprüft. Bei Sonic Field steht im Video „fingering inferred". | – |
| 32 | 2:44 | „Creator Audrey filmed her golf swing and asked what she was doing wrong." | grün | YouTube k_0vE_8B8Cs, Softgirlnocode, 14.12.2026, 20:22 UTC. Beschreibung: „I gave GPT-6.3 Astra a video of my golf swing and asked it what I was doing wrong." und „I'm Audrey" | – | – |
| 33 | 2:49 | „The first answer didn't help much. So she asked it to think like a golf coach." | grün | ebd.: „The first answer didn't help much. So I asked it to break down my swing the way a golf instructor would" | – | – |
| 34 | 3:04 | „Sometimes it sees more than you asked for." | grün | Überleitung. Gedeckt durch Nr. 36 und das Ramp-Zitat auf der OpenAI-Seite (11.12.): „without being asked, it created a short video" | – | – |
| 35 | 3:07 | „Business professor Ethan Mollick gave it drone footage of a construction site and asked how the safety rules should change." | grün | @emollick, 14.12.2026, 03:04 UTC: „I fed drone footage of a construction site into 6.3 Astra & asked it to determine needed changes to safety policy and annotate the video." | Mollick ist Professor an der Wharton School. | – |
| 36 | 3:15 | „Unasked, it added close-ups of possible problems." | gelb | @emollick, 14.12.: „And I did not expect it to do things like add inset zooms to illustrate potential problems." | Er hatte um Beschriftung gebeten („annotate the video"). Die Zooms hat er nicht erwartet; „Unasked" geht leicht darüber hinaus. | „To his surprise, it added close-ups of possible problems." |
| 37 | 3:18 | „His verdict: "The visual understanding was impressively high."" | grün | @emollick, 14.12., wörtlich | – | – |
| 38 | 3:33 | „A.I. investor Justine Moore gave it a link to a house listing and asked for a video tour, with sound." | grün | @venturetwins, 12.12.2026, 04:23 UTC: „I gave it a Zillow link and asked for a house walk-through video with audio." a16z-Autorenseite: Partnerin, Schwerpunkt KI | – | – |
| 39 | 3:41 | „She had tried that on almost every new model." | grün | @venturetwins, 12.12.: „I've tried this prompt on pretty much every new model" | – | – |
| 40 | 3:45 | „Hours after this one came out, she posted: it's the only one to nail it." | grün | @venturetwins, 12.12.: „6.3 is the only one to nail it". Gepostet 9,4 h nach dem YouTube-Launch und 9,2 h nach dem X-Post | – | – |
| 41 | 3:51 | „Streamer Max Blade had it design a fidget spinner. Then the design left the screen." | grün | YouTube JYDjjF-ORdk, Max Blade, 12.12.2026, 02:24 UTC. Beschreibung: „I spent nearly seven hours testing it live" und „I put its fidget spinner through my actual 3D printer twice". Kapitel 4:44 „I printed Astra's design" | Ob der zweite Druck klappte (Kapitel 21:47), ist offen; der Satz behauptet das nicht. | – |
| 42 | 4:05 | „Can it crack a mystery that's a century old?" | gelb | README byrohan/Vetamore (15.12.) | Die Frage setzt ein hundertjähriges Rätsel voraus. Das Wrack war aber in den 1950er- und 1960er-Jahren bekannt und wurde geborgen; erst danach ging es wieder verloren. Die Frage gehört zum Ersatz für Nr. 44 und 48. | „Can it find a ship that was lost twice?" |
| 43 | 4:09 | „Developer Rohan Philip picked one: the steamship Vedamore, sunk off Ireland in the First World War." | grün | uboat.net (WWI, Vedamore): 7.2.1917, U 85, „20 miles W of Fastnet", 23 Tote. README: „On 7 February 1917, Vedamore sank off Ireland" | „Developer" ist aus dem GitHub-Projekt mit eigenem Code abgeleitet; die X-Bio habe ich nicht gelesen. Den Fall hat ein Archiv-Abgleich ausgewählt (Vedamore auf Rang 3, HISTORY.md), „picked one" stimmt also. | – |
| 44 | 4:15 | „Its wreck was never confirmed." | **rot** | README byrohan/Vetamore, Abschnitt „The salvage trail"; SALVAGE.md (byrohan/wonder) | siehe Rot-Teil oben | „Decades later, salvage crews brought up its copper. Then the wreck was lost again." |
| 45 | 4:17 | „Astra rebuilt Earth's magnetic field as it was back then, corrected the old reported position, and landed near an unidentified wreck." | grün | @byrohanphilip, 12.12., 03:31 UTC: „it reconstructed earth's magnetic field … tracked it to an unidentified shipwreck". README: Missweisung etwa 19° West (IGRF-14); die Lücke zwischen den beiden Angaben des Kapitäns schrumpft von 18,44 auf 1,26 km; die Peilungen kreuzen sich 2,81 km vom nächsten Wrack im Katalog | „rebuilt" heißt hier: aus dem historischen Feldmodell berechnet. Vertretbar. | – |
| 46 | 4:26 | „It took about an afternoon." | grün | @byrohanphilip, 12.12.: „~2.5 hours of usage" | – | – |
| 47 | 4:28 | „He calls it the leading candidate. Proof still needs a close look." | grün | README: „The 2021 wreck is the leading surveyed candidate for SS Vedamore. Confirming the name requires an identifying feature or a salvage record that ties the ship directly to this site." | Er schreibt selbst: „There is real counterevidence here" (SALVAGE.md). | – |
| 48 | 4:33 | „So it may have found a ship lost for over a century." | **rot** | wie Nr. 44 | siehe Rot-Teil oben | „So it may have found the Vedamore again." |
| 49 | 4:38 | „Then Vlad Marian gave it hands: two robot arms, and a memory." | grün | @itsvladmarian, 13.12., 16:42 UTC: „i gave astra 6.3 two robot arms and a memory this weekend" | – | – |
| 50 | 4:42 | „Its first turn of a Rubik's cube took well over an hour." | grün | @itsvladmarian, 13.12.: „its first rubik's cube turn took 83 minutes". Am 12.12., 01:21 UTC: „84 minutes to turn one side" | – | – |
| 51 | 4:47 | „It remembered what worked, and solved the whole cube in about a day." | grün | @itsvladmarian, 13.12.: „then it started remembering what worked and solved the whole thing". Am 13.12., 15:24 UTC: „$597 in api calls. of the 25 hours, 13 was the model thinking and 7 was motors cooling" | 25 h sind „about a day". | – |
| 52 | 4:53 | „A person needs minutes." | gelb | Allgemeinwissen, keine Quelle | Das stimmt für Leute, die eine Lösungsmethode kennen. Die meisten Menschen lösen den Würfel gar nicht. | „Someone who knows how needs minutes." |
| 53 | 4:54 | „But it was never trained for robots." | gelb | @itsvladmarian, 12.12.: „no robot training. two arms, three cameras, and it figured out the rest by itself." Die OpenAI-Seite sagt nichts über Roboter | Das ist seine Aussage über seinen Aufbau. Als Tatsache über OpenAIs Training lässt es sich nicht prüfen. | „But he says it had no robot training." |
| 54 | 5:01 | „At a few narrow tricks, in people's tests, yes." | grün | F01 und F06 (Nr. 2–8, 22–24) | Richtig eingegrenzt. | – |
| 55 | 5:05 | „It read handwriting it never saw, and words typed on a keyboard it never saw." | grün | @hqmank, 13.12.: „without ever seeing a single letter"; @TrungTPhan, 13.12. | – | – |
| 56 | 5:11 | „We can't do that." | gelb | keine Quelle, kein Menschentest | Sehr plausibel, aber nie gemessen. Geübte Beobachter erraten Eingaben zum Teil an den Fingerbewegungen. | „Most of us can't do that." |
| 57 | 5:13 | „Though so far, the handwriting was only short words." | grün | @hqmank: „Hello World". @_wangbooth: „写几个字" (ein paar Zeichen) | Wie lang die Nachricht bei @techguyver war, ist unbekannt (Video nicht gesehen). Der Satz grenzt ein, das ist die sichere Richtung. | – |
| 58 | 5:16 | „And OpenAI's own help page warns it can miss brief events, fast motion and small text." | grün | OpenAI Help Center, „Analyze uploaded videos with Video Understanding", Stand „Updated: 2 days ago" (gelesen 15.12.): „Video Understanding may inspect only parts of a recording. It can miss brief events, fast motion, or small text." | – | – |
| 59 | 5:23 | „It can even be wrong in a way that looks right." | grün | @mathburritos, 11.12. (Nr. 61) | – | – |
| 60 | 5:27 | „Someone whose profile points to OpenAI shared its breakdown of a Messi goal." | grün | @TheMoustafa_ (Moustafa Elhadary), 11.12., 19:28 UTC, 29 min nach dem Launch. theorg.com (Suchauszug, 15.12.): „Principal Engineer and Engagement Manager" bei OpenAI, seit 02/2025 | Die X-Bio selbst ist ohne Login nicht lesbar. theorg.com und der Frühzugang stützen „points to OpenAI". | – |
| 61 | 5:32 | „A viewer replied: "This is incredibly convincing, so much so that you assume it's correct."" | grün | @mathburritos („Can of Pringles"), 11.12., 20:56 UTC, wörtlich | Im Text steht kein t.co-Link, es ist also wohl eine Antwort und kein Zitat-Post. | – |
| 62 | 5:39 | „But some of its arrows show moves that never happened." | gelb | @mathburritos, 11.12.: „Some of the lines that are drawn are not even what happens in the play." | Das sagt ein anonymer Account und zeigt ein Beispielbild. Selbst geprüft hat es niemand, die Spielszenen sind nicht angesehen. Der Sprecher stellt es als Tatsache hin. | „The viewer pointed to arrows showing moves that never happened." |
| 63 | 5:43 | „The team at Every tests new models on real work." | grün | Every, „Vibe Check: GPT-6.3 Astra Is Good. That's Still Not Enough.", Katie Parrott, 11.12.2026: „I wrote three essays with Astra this week", „day-zero Vibe Check". Video mwM_jdO-3jc mit den Kapiteln Writing, Coding, Design und Knowledge Work | – | – |
| 64 | 5:56 | „So yes: in some places, it hears and sees better than us." | grün | wie Nr. 54–57 | Ein Fazit, das bei 5:01 eingegrenzt ist. | – |
| 65 | 6:00 | „In others, it still needs us." | grün | Every, 11.12.: „With Astra, we generally had to stick around to tell it what to try next." Dazu das Help Center | – | – |
| 66 | 6:03 | „It catches what we miss, and misses what we'd catch." | grün | Help Center (Grenzen); OpenAI-Seite, 11.12. (Higgsfield-Zitat) | Rhetorische Zusammenfassung. | – |
| 67 | 6:13 | „OpenAI itself asks: what will you build now that your projects can see and hear?" | grün | YouTube DGDYHz6j2-8, Beschreibung, 11.12.2026, wörtlich | – | – |
| 68 | 6:19 | „People are already answering. Like those smart glasses with no camera." | grün | @redp314, 13.12. | – | – |
| 69 | 6:24 | „Developer Paolo Rosson turned two built-in buzzers and a microphone into sonar." | grün | @redp314, 13.12.: „I repurposed two built-in buzzers and a microphone to detect mid-air gestures through sound reflections." Nachtrag vom 13.12.: „With my own firmware!" | „Developer" stützt sich auf die eigene Firmware; die X-Bio habe ich nicht gelesen. | – |
| 70 | 6:28 | „Now the glasses pick up his hand gestures by the echo, like a bat." | grün | @redp314, 13.12. („through sound reflections") | Ein Selbstbericht mit Video (nicht angesehen). Wie zuverlässig die Erkennung ist, sagt der Post nicht. | – |
| 71 | 6:34 | „No new hardware. Just code." | grün | @redp314, 13.12.: „No hardware modifications. Just code." | – | – |
| 72 | 6:36 | „That's the new era. Every new model opens up uses that didn't work the month before." | grün | Every, 11.12.: Der Vorgänger 6.2 kam im November („its November predecessor"). OpenAI, 11.12.: „for the first time". @venturetwins, 12.12.: „6.3 is the only one to nail it" | Das ist die These des Films (Jakobs Leitgedanke). Als Aussage über alle Modelle nicht prüfbar, im Einzelfall belegt. Etwas weicher wäre „Each new model can open up …". | – |
| 73 | 6:43 | „Many are still waiting to be found, in every trade and every hobby." | grün | Einschätzung | Nicht messbar, aber als Einschätzung erkennbar. | – |
| 74 | 6:48 | „And finding one can take an afternoon." | grün | @byrohanphilip: „~2.5 hours"; @TheMoustafa_: „30 mins later" | – | – |
| 75 | 6:51 | „Start with your own life. … Film it. Ask what it notices. Then check with someone who knows." | gelb | Help Center (15.12.): „Video Understanding is built into GPT‑6.3 Astra Work and Codex for users on Plus, Pro, Business, and Enterprise plans." OpenAI-Seite, 11.12.: Rollout „for all Plus, Pro, Business, Edu, and Enterprise users" | Der Rat setzt ein Bezahl-Abo voraus, mit dem kostenlosen ChatGPT geht es nicht. Wer es dort probiert, scheitert. | Bildtext bei 6:59: „VIDEO UPLOAD: CHATGPT PLUS AND UP". Oder im VO: „Film it. If you have a paid plan, ask what it notices." |
| 76 | 7:04 | „The machine came first. The list of what it can do is still being written. The next line could be yours." | grün | wie Nr. 9 | Kernsatz. | – |
| 77 | 7:29 | „Hello World. The first words programmers teach a computer to say." | grün | Wikipedia, „"Hello, World!" program" (15.12.): „Such a program is often the first written by a student of a new programming language". Ursprung: Kernighan, 1972 und 1978 | – | – |
| 78 | 7:33 | „Now a computer heard a hand write them." | grün | @hqmank, 13.12. | Die Pointe. Genau genommen hat es gehört und gesehen. | – |

Keine Tatsachenaussagen, darum nicht bewertet:
- Fragen und Überleitungen: 0:23 „So what else …", 1:23 „Say your car … Can Astra hear what's wrong?", 2:23 „It can also hear what's beautiful.", 2:42 „What happens when it watches?", 3:30 „Seeing is one thing. Can it build, too?", 4:57 „So does it really …", 6:07 „Back to our first question …".
- Kanal und Kurs: der Abo-Satz bei 3:21 und 7:12 und der Kurs-Satz bei 7:20. Beim Kurs-Satz muss am Release die Warteliste im angepinnten Kommentar stehen.

---

## Tabelle 2: Karten, Einblendungen, Clips

| Nr | Zeit | Marker | Ampel | Quelle + Datum | Notiz / Ersatz |
|---|---|---|---|---|---|
| M1 | 0:16 | [POST F01] @hqmank (Kai), 13.12.2026, „I replicated this test. The camera only shows my hand and the top half of the pen." | grün | oEmbed 15.12.: wörtlich, 13.12., 05:19 UTC | Das Video im Post nur mit Erlaubnis einbetten. |
| M2 | 0:30 | [EINBLENDUNG] „Ursprung @techguyver, 12.12.2026, 9 h nach dem Launch", darunter „nachgestellt von @hqmank, @_wangbooth, @UniverseIce" | gelb | oEmbed 15.12.: @techguyver 12.12., 03:58 UTC, 9,0 h nach dem YouTube-Launch. Der Post beginnt mit „holy fuck" | „Ursprung" ist nicht belegt: Es ist der früheste bekannte Post, wer den Test erfunden hat, weiß niemand. @UniverseIce hat eine Kritzelei gezeichnet, keinen Text geschrieben. Ersatz: „FIRST KNOWN POST: @techguyver · 9 H AFTER LAUNCH", darunter „REPEATED BY @hqmank · @_wangbooth". @UniverseIce weglassen oder mit „(drawing)" kennzeichnen. |
| M3 | 0:45 | [POST F06, F04, F07] Vorschau-Blitze | grün | oEmbed 15.12.: Daten 13.12., 11.12. und 13.12. stimmen. „They don't even have a camera!" ist wörtlich | – |
| M4 | 0:58 | [POST W11] @OpenAI, 11.12.2026, „For the first time, GPT-6.3 Astra can perceive motion and sound directly." | grün | oEmbed 15.12.: Post 2131478217202823298, 11.12., 19:56 UTC, wörtlich | Das ist nicht der Launch-Post selbst; der kam um 19:11 UTC („GPT-6.3 Astra can build things end to end …"). W11 ist der Folge-Post 45 min später. Im Bild „OPENAI · DEC 11, 2026" schreiben, nicht „launch post". |
| M5 | 1:16 | [CLIP K1] OpenAI, DGDYHz6j2-8 | gelb | Data API 15.12.: OpenAI, „Audio and Video Understanding in GPT-6.3 Astra", 11.12., 21:07 UTC, 2:31, licensedContent false. Eine englische Untertitelspur gibt es (captions.list) | Wortlaut und Zeitmarke sind offen, weil sich die Untertitel ohne OAuth nicht laden lassen. Am iMac prüfen, auch auf Musik. |
| M6 | 1:16 | [ERSATZ K1] „Astra can understand how speech, sound and motion fit together over time." | grün | Beschreibung von DGDYHz6j2-8, 11.12., wörtlich | Herstelleraussage, durch „OpenAI, on launch day:" zugeordnet. |
| M7 | 1:29 | [POST F02] @atareh, 13.12.2026, „worn outer CV joint" und 3D-Modell | grün | oEmbed 15.12.: 13.12., 21:40 UTC, wörtlich | Ohne das Autogeräusch und ohne die erste Zeile, wie geplant. |
| M8 | 1:56 | [POST F06] @TrungTPhan, 13.12.2026, Zitatkarte | grün | oEmbed 15.12.: wörtlich, die Auslassung ist korrekt markiert | – |
| M9 | 2:26 | [POST F04] @gakonst, 11.12.2026, Post-Text | grün | oEmbed 15.12.: wörtlich, die Auslassung ist korrekt markiert | Nie mit Ton und nie als Bewegtbild der Aufnahme (Musikrechte). |
| M10 | 2:56 | [CLIP K2] Audrey, k_0vE_8B8Cs | gelb | Data API 15.12.: 14.12., 20:22 UTC, Kapitel „4:44 8. AI Golf Coach" bis 6:26, licensedContent true, keine Untertitel | Wortlaut offen, am iMac prüfen (Content ID). |
| M11 | 2:56 | [ERSATZ K2] „The second answer picked up on something she was doing with her knee." | grün | Beschreibung von k_0vE_8B8Cs: „it picked up on something I was doing with my knee." | – |
| M12 | 3:07 | [POST F10] @emollick (Ethan Mollick, Wharton), 14.12.2026 | grün | oEmbed 15.12.: 14.12., 03:04 UTC, wörtlich | – |
| M13 | 3:33 | [POST F14] @venturetwins, 12.12.2026, „9 h nach dem Launch" | grün | oEmbed 15.12.: 04:23 UTC, also 9,2 bis 9,4 h nach dem Launch | Kein Material aus dem Inserat, wie geplant. |
| M14 | 3:57 | [CLIP K3] Max Blade, JYDjjF-ORdk | gelb | Data API 15.12.: 12.12., 02:24 UTC, Kapitel „4:44 I printed Astra's design" bis 6:41, licensedContent true | Wortlaut offen. Musik und Chat-Töne am iMac prüfen. |
| M15 | 3:57 | [ERSATZ K3] „He ran its design through his own 3D printer. Twice." | grün | Beschreibung: „I put its fidget spinner through my actual 3D printer twice" | – |
| M16 | 4:09 | [POST F18] @byrohanphilip, 12.12.2026, dazu die README-Zeilen | grün | oEmbed 15.12.: 03:31 UTC, wörtlich. README (15.12.): „leading surveyed candidate" und „requires an identifying feature or a salvage record" sind wörtlich | Passend zum Ersatz für Nr. 44 eine dritte README-Zeile ergänzen: „In 1985, a search team failed to relocate the wreck." „vanished" aus seinem Post nicht zeigen: Das Schiff wurde versenkt. |
| M17 | 4:38 | [POST F19] @itsvladmarian, 13.12.2026, zwei Karten, Rolle „developer" | grün | oEmbed 15.12.: beide Zitate wörtlich (16:42 und 15:24 UTC) | Die Rolle „developer" ist nicht belegbar: Die X-Bio ist ohne Login nicht lesbar, die Websuche fand nichts. Wenn sie am iMac nicht bestätigt wird, weglassen. |
| M18 | 5:16 | [KARTE G15] OpenAI Help Center, „can miss brief events, fast motion, or small text" | grün | help.openai.com/en/articles/20001708-analyze-uploaded-videos-with-video-understanding, „Updated: 2 days ago" am 15.12., wörtlich | Den Link in die Beschreibung setzen. |
| M19 | 5:27 | [POST F11] @TheMoustafa_, „it made this video 30 mins later!", Hinweis „Profil nennt OpenAI" | grün | oEmbed 15.12.: 19:28 UTC, wörtlich. theorg.com: OpenAI | Die X-Bio habe ich selbst nicht gelesen. Wenn sie am iMac nicht bestätigt wird, im Bild „LISTED AT OPENAI (THEORG.COM)". Keine Spielszenen. |
| M20 | 5:32 | [POST G01] @mathburritos („Can of Pringles"), 11.12.2026 | grün | oEmbed 15.12.: 20:56 UTC, wörtlich | – |
| M21 | 5:48 | [CLIP K4] Every, mwM_jdO-3jc | gelb | Data API 15.12.: 11.12., 19:12 UTC, Kapitel „11:19 Conclusion", licensedContent true | Wortlaut und Sprecher sind offen. Zum Kontext: „not enough" heißt bei Every, es reicht nicht, um von Anthropics Fable 5.2 zu wechseln. Dan Shipper wird auf OpenAIs Launchseite selbst mit Lob zitiert, Every hatte also Frühzugang. |
| M22 | 5:48 | [ERSATZ K4] „Astra is good. That's still not enough. They generally had to stick around to tell it what to try next." | grün | Titel von Artikel und Video und der Artikeltext, 11.12., wörtlich | Satz 3 steht im Artikel im Vergleich mit Fable. Im Film stützt er „it still needs us" zu Recht. |
| M23 | 6:13 | [KARTE] OpenAI, YouTube-Beschreibung DGDYHz6j2-8, „What will you build now that your projects can see and hear?" | grün | Data API 15.12.: 11.12.2026, wörtlich | – |
| M24 | 6:24 | [POST F07] @redp314, 13.12.2026 | grün | oEmbed 15.12.: 16:52 UTC, wörtlich (mit Zeilenumbruch vor „How? SONAR.") | – |

---

## Personen-Check (§2.5f), Websuche 15.12.2026

| Person | Im Film | Befund | Ampel |
|---|---|---|---|
| Ethan Mollick (@emollick) | 3:07, Baustelle | Professor an der Wharton School. Keine Treffer zu Skandal oder Streit. Hatte laut eigenem Post Frühzugang (kommt im Film nicht vor). | grün |
| Trung Phan (@TrungTPhan) | 1:56, Tippen | Autor des Newsletters SatPost. Keine Treffer. Er teilt ein fremdes Video, dessen Urheber unbekannt ist. | grün |
| Rohan Philip (@byrohanphilip) | 4:09, Vedamore | Kaum Spuren im Netz außer GitHub (byrohan) und Presse zum Wrack (RT, mail.ru, 13.–14.12.). Keine Kontroverse. Sein README formuliert vorsichtiger als der Film. | grün |
| Vlad Marian (@itsvladmarian) | 4:38, Würfel | Keine Treffer, weder zur Rolle noch zu einem Streit. | grün (Rolle offen, M17) |
| Paolo Rosson (@redp314) | 0:54 und 6:24, Brille | Keine Treffer. | grün |
| atareh (@atareh) | 1:29, Auto | Keine Treffer. Name und Rolle sind unbekannt, die Bio ist ohne Login nicht lesbar. | gelb (nur die Rolle, Nr. 17) |
| techguyver (@techguyver) | 0:30, Einblendung | Keine Treffer. Der Post beginnt mit einem Fluch, darum nicht zeigen (so geplant). | grün |
| Georgios Konstantopoulos (@gakonst) | 2:26, Hendrix | CTO und General Partner bei Paradigm (Blockworks). Keine Skandal-Treffer. Kleiner Interessenhinweis: Laut Kryptopresse hat Paradigm 2026 mit OpenAI den Benchmark EVMbench herausgebracht. | grün |
| Justine Moore (@venturetwins) | 3:33, Haus | Partnerin bei a16z mit Schwerpunkt KI (a16z-Autorenseite). Keine Treffer zur Person. Auf Firmenebene gibt es eine gemeldete DOJ-Prüfung zu Board-Sitzen (nur ein Aggregator, unbestätigt) und Kritik an Wahlkampfgeld gegen KI-Regeln (Essay, Juni 2026). Das betrifft nicht sie selbst. | grün |
| Moustafa Elhadary (@TheMoustafa_) | 5:27, Messi | theorg.com führt ihn bei OpenAI (Principal Engineer and Engagement Manager, seit 02/2025). Sein Post kam 29 min nach dem Launch, er hatte also Frühzugang. Die X-Bio selbst ist ohne Login nicht lesbar. „whose profile points to OpenAI" ist gedeckt. | grün |
| Weitere Personen | | **Giovanni Eger:** CEO der Grupo Megap in Brasilien, keine Treffer, Rolle anpassen (Nr. 19). **Audrey (Softgirlnocode):** keine Treffer; sie wirbt für eine Bezahl-Community, die nicht erwähnen. **Max Blade:** keine Treffer; er wirbt für seine App Katana. **Every (Dan Shipper, Katie Parrott):** keine Treffer. **@hqmank und @mathburritos:** anonym, im Bild nur der Handle. | grün |

---

## Nebenbefunde

1. **Titel:** „AI Can Now Hear and See Better Than Us!" steht gegen Faktenzettel §4 und §6: „better than us" ist dort rot für Titel, Thumbnail und Bildtext. Laut REGELN §15.9 dürfen unbestätigte Meldungen nie als Fakt in Titel oder Bildtext stehen. Der Sprechertext löst das sauber ein („some things", „in people's tests"). Der Titel gehört nicht zu dieser Prüfung; Jakob hat ihn festgelegt, die Entscheidung liegt bei ihm.
2. **Lücke im Faktenzettel bei F18:** Die Bergungsgeschichte der Vedamore aus dem README fehlt dort (1953 Bergungsposition, 1969 Kupfer geborgen, 1985 nicht wiedergefunden). Daraus sind die beiden roten Sätze entstanden.
3. **Brille:** Laut Engadget und Gizmodo hat die Even G2 keine Kamera und auch keine Lautsprecher. Die „buzzers" sind seine Angabe. Für den Film ist das kein Problem.
4. **Clips C2 bis C4** sind „licensedContent true". Nach dem privaten Upload unter Prüfungen/Urheberrecht nachsehen (wie im Faktenzettel).
5. **Beschreibung:** Für die Quellenliste die Help-Center-URL und das README (github.com/byrohan/Vetamore) aufnehmen.

---

## Quellen (gelesen 15.12.2026, wenn nicht anders vermerkt)

- OpenAI, „Introducing GPT-6.3 Astra": https://openai.com/index/introducing-gpt-6-3-astra/ (ohne Datum auf der Seite; Launch 11.12.2026)
- OpenAI, „Hello GPT-4o", 13.5.2024: https://openai.com/index/hello-gpt-4o/
- OpenAI Help Center, „Analyze uploaded videos with Video Understanding" („Updated: 2 days ago"): https://help.openai.com/en/articles/20001708-analyze-uploaded-videos-with-video-understanding
- OpenAI-Videos (YouTube Data API v3): DqJv5m-Tr6s (11.12., 18:59 UTC), DGDYHz6j2-8 (11.12., 21:07 UTC), 0WppbTW8nb4, i-dwTuumiPA, jgPRijtENYI
- X über publish.x.com/oembed, Post-IDs:
  - OpenAI: 2131466959531442389, 2131478217202823298
  - Handschrift: hqmank 2131982229488492833, techguyver 2131599554143510807, _wangbooth 2131750398017012027, UniverseIce 2132086979034767730
  - Tippen: TrungTPhan 2131925071069663676
  - Gitarre: gakonst 2131513729556815971, guillermoflor 2131842226724434276
  - Brille: redp314 2132156608067076179 und 2132229594849620062
  - Auto: atareh 2132229301802295714
  - Baustelle: emollick 2132310765893759469
  - Haus: venturetwins 2131605814012154240
  - Vedamore: byrohanphilip 2131592830904918460
  - Würfel: itsvladmarian 2131560112318042395, 2132134475257528752 und 2132154200046117194
  - Messi: TheMoustafa_ 2131471102853722370, mathburritos 2131493455021150717
- YouTube-Videos (Data API v3): k_0vE_8B8Cs, W55XLj1foOs, JYDjjF-ORdk, mwM_jdO-3jc, Q5pfc2h_rrU (Kanal UCorVI6qxtmqHpqVsaf0g-LQ, Land BR), w0TW2RXFFc8, RU_EUl6aZEg, SNiOGPa752Q, JAd5tk1SPCE
- Every, Vibe Check (Katie Parrott, 11.12.2026): https://every.to/vibe-check/vibe-check-gpt-6-3-astra-is-good-that-s-still-not-enough
- Vedamore:
  - https://github.com/byrohan/Vetamore (README.md, analysis/README.md, results/nearest.csv, bearings.csv, salvage.csv)
  - https://github.com/byrohan/wonder/tree/240745e9885e08ed3c874c0fb3162edb9a3d5cf3/discover-a-lost-shipwreck (HISTORY.md, SALVAGE.md)
  - https://uboat.net/wwi/ships_hit/6274.html
- Sonic Field, „GPT-6.3 Astra can hear", 12.12.2026: https://sonicfield.org/gpt-6-3-astra-can-hear
- Harrison, Toreini, Mehrnezhad 2023: https://arxiv.org/abs/2308.01074
- Wikipedia, „"Hello, World!" program": https://en.wikipedia.org/wiki/%22Hello,_World!%22_program
- Personen und Rollen:
  - a16z.com/author/justine-moore
  - blockworks.co/speaker/georgios-konstantopoulos
  - reletter.com (SatPost)
  - theorg.com (Suchauszug)
  - Engadget und Gizmodo zur Even G2 (2025)
