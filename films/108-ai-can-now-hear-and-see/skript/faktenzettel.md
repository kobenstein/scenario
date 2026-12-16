# Faktenzettel #108: „AI Can Now Hear and See Like Us! GPT-6.3 Astra“

Stand: 15.12.2026, 15:10 UTC. Release des Films: 16.12.2026, 13:00 Wien. Erster Film im Morgen-Slot (REGELN §15.9).
Dazu gehören: `posts.json` (alle Fälle mit allen Feldern und wörtlichem Post-Text) und `clips.json` (Clip-Kandidaten nach `regeln/clip-schritt.md`).

**Legende**
- Ampel: **grün** = so verwendbar · **gelb** = nur mit Einordnung und Handle · **rot** = nicht in Titel, Bildtext oder Bild.
- Bestätigung: **bestätigt** = unabhängig geprüft (kein Fall erreicht das) · **Demo** = selbst gezeigt, Ergebnis sichtbar · **unbestätigt** = Behauptung ohne Beleg.
- Uhrzeiten in UTC. Die Zeit eines X-Posts ist aus der Post-ID berechnet. Release-Bezug: YouTube-Launchvideo 11.12.2026, 18:59 UTC.
- Wie gelesen wurde: X-Posts über die offizielle Einbettung (publish.x.com/oembed), YouTube über die Datenschnittstelle (Aufrufe am 15.12.2026, 15:03 UTC). Die Videos in den Posts habe ich **nicht** angesehen. Für Transkripte war youtube.com gesperrt (Bot-Prüfung).

---

## 0. Kurzfassung

1. **Die These hält in der Form „like us“, nicht als „better than us“.** Astra nimmt seit dem 11.12. Ton und Bewegung direkt auf, statt über Abschrift und Standbilder (OpenAI, 11.12.). Den einzigen Vergleich mit Menschen liefert ein Kunde: 204 von 215 Urteilen stimmen überein (Fin, OpenAI-Seite, 11.12.). Das heißt „wie wir“. „Better than us“ ist allgemein nicht belegt und bleibt **rot** für Titel und Bildtext.
2. **Was Menschen gebaut haben:** Ich habe 20 Kernfälle und 14 weitere gefunden, alle vom 11. bis 14.12. Die stärksten haben einen Bezug zum Leben des Zuschauers: Auto, Haus, Gitarre, Golf, Baustelle.
3. **Top-5 für den Hook:**
   - F02: Autoschaden nur am Geräusch erkannt (@atareh)
   - F01: Handschrift gelesen, ohne das Papier zu sehen (@techguyver, dreimal nachgestellt)
   - F04: Hendrix-Solo Note für Note (@gakonst)
   - F14: Zillow-Inserat wird zur Hausbesichtigung (@venturetwins)
   - F18: Wrack von 1917, nur als „may have found“ (@byrohanphilip)
4. **Haken:**
   - Laut System Card hält es sich öfter nicht an Warnungen: Fehlerrate 17,41 % → 29,28 % (11.12.).
   - Das Help Center nennt die Grenzen selbst: kurze Ereignisse, schnelle Bewegung und kleine Schrift können durchrutschen.
   - Die Messi-Analyse überzeugt, zeichnet aber falsche Laufwege.
   - Im Roboter-Test erreicht es 1,7 %.
   - Viele virale Demos kommen von Frühtestern oder OpenAI-Leuten.
5. **Markt:** Das Format „was Leute damit bauen“ läuft stark. Superposition hat 115.330 Aufrufe bei 1.630 Abos, Worth Making 291.413 bei 16.100 (beide 15.12.). Titel, die nur „can now see and hear“ versprechen, kommen auf höchstens 2.851 Aufrufe.

---

## 1. Was GPT-6.3 Astra ist (geprüfte Fakten)

| Fakt | Wert | Quelle, Datum |
|---|---|---|
| Release | 11.12.2026. YouTube-Launchvideo 18:59 UTC, X-Post 19:11 UTC | OpenAI YouTube DqJv5m-Tr6s / x.com/OpenAI/status/2131466959531442389, 11.12.2026 |
| Randnotiz | Laut OpenAI-Mitarbeiter Tibo kam der Launch an OpenAIs 11. Geburtstag, „Tweet went out at 11:11“ | @thsottiaux, 11.12.2026 21:00 UTC |
| Kern-Neuheit | „for the first time, Astra can perceive motion and sound directly“. Ton geht direkt als Token ins Modell. Es erkennt Tonfall, Hintergrundgeräusche und „movements too subtle to notice in still frames“. Es kann Sekunden eines einstündigen Videos mit höherer Bildrate noch einmal ansehen. | openai.com/index/introducing-gpt-6-3-astra, 11.12.2026 |
| Vorher | „our models have relied on tools … transcribing speech or extracting individual frames“ | ebd. |
| Tennis-Demo | Ein KI-erzeugter Ballwechsel aus einem Blickwinkel. Aus den Schlaggeräuschen und den Bewegungen wird die Flugbahn in 3D rekonstruiert. | ebd.; YouTube 0WppbTW8nb4, 11.12.2026 |
| LVBench (Fragen zu einstündigen Videos) | 90,6 % (6.3 mit Wahrnehmung) gegen 89,5 % (6.2). Kosten je Antwort 0,26 $ gegen 5,11 $, also rund 20-mal billiger | OpenAI-Seite (Diagrammdaten), 11.12.2026 |
| Persistent Mode | „can work independently for hours, sometimes for more than a day“. Offene Mathe-Probleme: 78,5 % statt 67,3 % (max effort), bis 24 h je Problem. KernelGen 1P: 76,5 % statt 60,8 %. Mittlere Dauer 786 min statt 44,1 min bzw. 1.164 min statt 39,6 min | OpenAI-Seite, 11.12.2026 |
| Webseiten | Bei 855 Prompts in „nearly four out of five comparisons“ besser als 6.2 | ebd. |
| Preise API | 8 $ Eingabe, 0,40 $ Cache, 40 $ Ausgabe je 1 Mio. Tokens, unverändert gegenüber 6.2. Über 272.000 Eingabe-Tokens: 16 $ / 60 $ | OpenAI-Seite 11.12.; developers.openai.com, gelesen 15.12.2026 |
| Nutzung | 3× mehr für Plus, Pro und Business als mit 6.2; API 25 % schneller | OpenAI-Seite, 11.12.2026. Dass das dauerhaft gilt, zitiert PokeBench von Tibo (OpenAI), 13.12.2026 |
| Technik | Kontext 1,05 Mio. Tokens, Ausgabe 128.000, Wissensstand 18.5.2026, Video über das Werkzeug `video_read` | developers.openai.com, gelesen 15.12.2026 |
| Video-Upload in ChatGPT | MP4/WebM bis 512 MB, ab Plus | help.openai.com, Seite „updated 2 days ago“, gelesen 15.12.2026 |
| Terminal-Bench 4.1 | Astra 67,3 % für 4,40 $/Aufgabe. Fable 5.2: 65,8 % für 49,98 $. Opus 5.5: 65,8 % für 14,30 $. Gemini 4 Neon: 61,2 % für 5,82 $ | OpenAI-Seite, 11.12.2026 |
| Wo Fable vorn liegt | AA Intelligence Index 64,0 gegen 64,8; FrontierCode 48,4 gegen 48,8 | OpenAI-Seite, 11.12.2026 |
| Kundenzitat Hören | Fin: „matched human judgments on 204 of 215 clips and got all 30 phone-compressed clips right“, also 94,9 % | OpenAI-Seite, 11.12.2026 (David Wardrope, Fin) |
| Kundenzitat Sehen | Higgsfield: „spotting details that only show up in motion, like a camera moving past a product label faster than viewers can read it“ | OpenAI-Seite, 11.12.2026 (Toktar Akhmetov) |
| Kundenzitat Ramp | „ranked first, with 5x the token efficiency of the nearest competitor“ | OpenAI-Seite, 11.12.2026 |
| Launchfilm | OpenAI: „It made this entire video.“ (Herstellerangabe) | YouTube i-dwTuumiPA, 11.12.2026; X-Post 19,2 Mio. Aufrufe (awesome-Liste, Stand 14.12.) |
| Mazda | Fallstudie, nur Simulation: −9,3 % Luftwiderstand (OpenFOAM-Schätzung), 1.200 Versuche in 4 h. Die Seite ist auf den **9.12.** datiert | auf der OpenAI-Seite verlinkt, gelesen 15.12.2026 |

---

## 2. Die Fälle: was Menschen gebaut und herausgefunden haben

Alle Felder pro Fall (Handle, Datum, URL, wörtlicher Post, Video mit Zeitmarke, OpenAI ja/nein, Bestätigung, Ampel, Du-Bezug, Haken, Bildrechte) stehen in `posts.json`. Hier steht die Kurzfassung. ★ = Top-5 für den Hook.

### K1 „It Hears“

**★ F02: Autoschaden nur am Geräusch erkannt**
- Wer: @atareh, Post 13.12.2026, 21:40 UTC, also 50,7 h nach Release.
- Was: Astra hört nur den Ton und nennt ein „worn outer CV joint“ (verschlissenes äußeres Gleichlaufgelenk). Dazu baut es ein 3D-Modell des Teils.
- Im Video: Matt Wolfe SNiOGPa752Q, Kapitel 20:28. Broski Talk fH58CUIYjNY um 0:30; der Titel behauptet „5 of 6 Cars“, das Video hat 153 Aufrufe (15.12.).
- OpenAI-Bezug: unklar. Stand: unbestätigt, Selbstbericht ohne Werkstattbeleg. Ampel **gelb**.
- Du-Bezug: sehr hoch.
- Gegenstimme: Mechaniker Giovanni Eger (Werkstatt Megap Lub, Brasilien), „ChatGPT não é mecânico“ (Q5pfc2h_rrU, 13.12.).

**F03: Quietschendes Auto**
- Wer: AICKStudio, Short w0TW2RXFFc8 vom 12.12.2026 (1.241 Aufrufe, 15.12.).
- Was: 10 s Quietschen. Astra nennt zwei Ursachen und ordnet sie neu, als der Hinweis „Kaltstart“ dazukommt.
- Der Macher selbst: „I’d use this as a first clue. Brake noises still deserve a mechanic’s inspection.“
- Stand: Demo. Ampel **gelb**. Clip-Kandidat C5: Der Zuschauer hört das Geräusch bei 0:06.

**★ F01: Handschrift gelesen, ohne das Papier zu sehen**
- Wer: @techguyver, 12.12.2026, 03:58 UTC, 891.000 Aufrufe (awesome-Liste, Stand 14.12.).
- Nachgestellt:
  - @hqmank, 13.12., 320.000 Aufrufe: Die Kamera zeigt nur Hand und obere Stifthälfte. Ergebnis „Hello World“, richtig, mit großem H und W.
  - @_wangbooth, 12.12., 612.000 Aufrufe.
  - @UniverseIce, 13.12., 109.000 Aufrufe: eine Bleistiftzeichnung.
- Im Video: Brock Mesarich 0z5UXuMTzmY 3:04; Migue Baena ejYU68z7cx8 0:23; Superposition b1CGW6OUV4M 3:34.
- OpenAI: nein. Stand: Demo, dreimal unabhängig nachgestellt, keine Fehlerquote. Ampel **grün**.
- Für das Bild den Post von @hqmank nehmen: Der Ursprungspost beginnt mit einem Fluch.

**F06: Getipptes am Tastaturklang erraten**
- Wer: @TrungTPhan, 13.12.2026, 532.000 Aufrufe. Er teilt den Test eines Unbekannten.
- Was: Die Tastatur ist nicht im Bild. Astra errät die Wörter aus Klang und Fingern, „Even chooses not to reveal what may be a password“.
- Zweiter Selbstversuch: @RJasonHA, 13.12. Nur Tippgeräusch, ein Zeichen falsch, und das hatte Astra selbst als unsicher markiert.
- Ampel **gelb**. Brücke zum Haken Privatsphäre.

**★ F04: Hendrix-Solo Note für Note**
- Wer: @gakonst (Georgios Konstantopoulos, CTO Paradigm, spielt seit 22 Jahren Gitarre), 11.12.2026, 22:17 UTC, 1,48 Mio. Aufrufe.
- Was: „Little Wing“, Royal Albert Hall 1969, „annotated by GPT 6.3 Astra“.
- Ähnlich:
  - @LukeW, 12.12.: Video der eigenen Gitarrenstunde wird zur Tabulatur.
  - Chapman Welch (uazZgBVzQ34, 12.12.): „Angeline the Baker“ landet in Guitar Pro.
  - @0xfflock, 11.12.: Quartett mehrstimmig getrennt.
- Im Video: Migue 9:24; Brock 8:58 (LukeW); Matt Wolfe 19:47.
- Stand: Demo. Ampel **gelb**, weil die Musik geschützt ist: nur Post-Text, nie mit Ton.

**F05: 56 Sekunden Ton werden zur Welt**
- Wer: @lawery_rolin, 12.12.2026, 01:45 UTC.
- Was: Ton ohne Bild, Astra baut die Szene in Code nach. Im Video oben die echte Welt, unten die „gehörte“.
- Im Video: Brock 11:07; Migue 11:13.
- Ampel **gelb**. Ersatz-Hook.

**F07: Brille ohne Kamera „sieht“ Hände per Sonar**
- Wer: @redp314 (Paolo Rosson), 13.12.2026.
- Was: zwei Summer und ein Mikrofon, eigene Firmware.
- Im Video: Matt Wolfe 21:23. Ampel **gelb**.

**F08: Aussprache wie ein Mensch beurteilt**
- Wer: Fin (Kundenzitat), 11.12.2026.
- Was: 204/215 Übereinstimmungen mit menschlichem Urteil, 30/30 Telefon-Clips.
- Herstellerangabe. Ampel **grün** als Zitat. Belegt „like us“.

### K2 „It Sees“

**F09: Golfschwung, das Knie**
- Wer: Audrey (Softgirlnocode), k_0vE_8B8Cs Kapitel 4:44 (14.12., 2.445 Aufrufe) und Short W55XLj1foOs (13.12.).
- Was: Die erste Antwort half nicht. Auf die Bitte „wie ein Golflehrer“ fand Astra das Knie.
- Gegenprobe: Peter Yang (RU_EUl6aZEg 8:18, 12.12.): „Neon gave better golf advice“.
- Ampel **gelb**. Clip C2.

**F10: Drohnenvideo einer Baustelle**
- Wer: @emollick (Ethan Mollick, Wharton), 14.12.2026, 03:04 UTC.
- Was: Astra prüft Sicherheitsregeln und fügt „inset zooms“ ein. Zitat: „The visual understanding was impressively high.“
- Im Video: Migue 8:45; Wolfe 19:15. Ampel **grün**.

**F11: Messi-Tor analysiert, aber falsch gezeichnet**
- Wer: @TheMoustafa_, 11.12.2026, 19:28 UTC, 29 min nach dem Launch, 3,38 Mio. Aufrufe. Seine Bio nennt @OpenAI, also wahrscheinlich Mitarbeiter.
- Was: Das Erklärvideo mit Noten für jeden Spieler war nach 30 min fertig.
- Widerlegung: @mathburritos, 11.12., 20:56 UTC: „Some of the lines that are drawn are not even what happens in the play.“
- Ampel **gelb**, nur als Paar. Spielszenen nie zeigen.

**F12: xQc filmt eine Hechtrolle, sein Spielritter rollt**
- Wer: @alexmichael, 14.12.2026; xQc-Stream 6PB11HC_pzA (12.12., 363.773 Aufrufe).
- Was: „Minutes later his knight was rolling“.
- Im Video: In the Loop 7:37. Ampel **gelb**, nur Post-Text.

**F13: Chips zählen, Falle mit zwei Bissen**
- Wer: rileybrown2 MfOecE8AL58, Kapitel 1:00 (13.12., 65.097 Aufrufe).
- Ampel **gelb**.

### K3 „It Builds What It Sees“

**★ F14: Aus einem Zillow-Link wird eine Hausbesichtigung mit Ton**
- Wer: @venturetwins (Justine Moore, Partnerin bei a16z), 12.12.2026, 04:23 UTC, 221.000 Aufrufe.
- Zitat: „I’ve tried this prompt on pretty much every new model - and 6.3 is the only one to nail it.“
- Im Video: Brock 9:56; Migue 4:58.
- Ampel **gelb**. Personen-Check: Websuche vom 15.12. ohne Treffer.

**F15: Jalousie 37 cm**
- Wer: @_hansonw, 13.12.2026.
- Was: Adresse, LiDAR-Scan und 7 Fotos. Ergebnis: „37 cm would keep the sun on my desk and out of my eyes“.
- Im Video: Migue 6:00. Ampel **gelb**.

**F16: Holzhaus aus fünf Plänen**
- Wer: @akionionio (Akihiro Nitta, Chef von Tsukunobi, Bau-KI), 12.12.2026.
- Was: eine Anweisung, 28:51 min, alle 20 Raumflächen stimmen mit der Flächentabelle.
- Ampel **gelb**, mit Interessenhinweis.

**F17: Wohnung neu eingerichtet**
- Wer: Joe from OpenAI (bhfZ-GUJEI4, 11.12., 431.072 Aufrufe). **OpenAI-Mitarbeiter.**
- Laut Joe hat das Modell die Demo sogar selbst aufgenommen.
- Ampel **gelb**, im Bild kennzeichnen.

### K4 „It Doesn’t Stop“

**★ F18: Wrack von 1917, ein Kandidat**
- Wer: @byrohanphilip, 12.12.2026, 03:31 UTC, 8,5 h nach Release.
- Was: „pinpoint a lost WW1 ship … ~2.5 hours of usage“.
- Sein README auf github.com/byrohan/Vetamore:
  - „leading surveyed candidate“; die Bestätigung „requires an identifying feature or a salvage record“.
  - Missweisung 1917 etwa 19° West.
  - Die Lücke schrumpft von 18,44 km auf 1,26 km (93 %).
  - 2,81 km zum Wrack, 10,75 km zum nächsten.
  - INFOMAR-Wrack von 2021, 136,6 × 14,6 m.
- Geschichte: Versenkt am 7.2.1917 gegen 6 Uhr durch U 85, etwa 20 Meilen westlich von Fastnet, auf der Route Baltimore → Liverpool.
  - uboat.net nennt 23 Tote.
  - Die Aussage des Kapitäns (FRUS 1917) nennt 24 Tote; 35 Überlebende trieben 10 h in offenen Booten.
- Im Video: In the Loop 2:34; TBPN eXIGtlOIPQY 10:25.
- Stand: unbestätigt (Kandidat). Ampel **gelb** mit „may have“. „found“ ist **rot**.

**F19: Zauberwürfel mit zwei Roboterarmen**
- Wer: @itsvladmarian (Vlad Marian), 12.–13.12.2026.
- Was: Die erste Drehung dauerte 84 min (12.12.) bzw. 83 min (13.12.). Danach merkte sich das Modell, was klappte, und löste den Würfel.
- „$597 in api calls. of the 25 hours, 13 was the model thinking and 7 was motors cooling“ (13.12.).
- Im Video: Migue 19:40; Wolfe 21:23. Ampel **gelb**.

**F20: Sagrada Família**
- Wer: @krishnerkar, 12.12.2026, 968.000 Aufrufe.
- Was: 20 h Arbeit mit Archivfotos, Plänen und Satellitenbildern; alle Dateien auf GitHub.
- Superposition 9:29. Ampel **gelb**.

### Weitere (Kurzliste, Details in `posts.json` → `weitere`)
- W01 @nickbaumann_: Handy-Ton klingt wie aus dem Studio (11.12., 204.000).
- W02 @miyayu_jp: Tanz als Strichmännchen ohne Pose-Software (11.12., 323.000).
- W03 @TheDocNFL: sucht das NFL-Video selbst, Analyse in 20 min (11.12.).
- W04 @Av1dlive: F1 Abu Dhabi erklärt (12.12., 129.000).
- W05 @mustafaergisi: eigener VAR-Simulator in 3D (12.12.).
- W06 @sharifshameem: Sutro Baths in Blender (11.12., 25 min nach Launch, also Frühzugang, 2,45 Mio.).
- W07 @adrianabelarde: Grundriss wird zum 3D-Haus (12.12., 1,09 Mio.).
- W08 Max Blade: Fidget Spinner auf dem eigenen 3D-Drucker gedruckt (JYDjjF-ORdk 4:44, 12.12.).
- W09 @skirano: Rennspiel, 24 h Persistent Mode (Frühzugang).
- W10 Mazda: nur Simulation (Seite 9.12.).
- W11 OpenAI: Tennis-Demo.
- W12 OpenAI: Launchfilm „made by Astra“.
- W13 OpenAI: „at work“, „up to 91% less per task“, nur Terminal-Bench.
- W14 AI, Unboxed with Oleh: 5/5 Alltagsgeräusche, aber „once read a hidden label inside a file instead of listening“ (14.12.).

---

## 3. Kapitelvorschlag (7 min = 420 s)

| Zeit | Teil | Inhalt | Clip / Bild |
|---|---|---|---|
| 0:00–0:45 | **Hook** | Das erste echte Ergebnis kommt vor 0:45 (REGELN, Datenlage 16.11.). Fünf Posts nacheinander: Auto-Geräusch → Stift ohne Papier → Hendrix-Solo → Haus aus einem Link → Schiff von 1917 („may have“). Dann: „Last week, AI got ears and eyes. Here’s what people did with them in five days.“ | Zitatkarten Z3, Z2, Z4, Z6, Z10. C1 darf hier stehen (ab ~0:40). |
| 0:45–2:15 | **K1 It Hears** | Vorher las es eine Abschrift, jetzt hört es. F02 und F03 mit Mechaniker-Satz, F01, F06 (Passwort), F04, F05. Schluss: Fin 204/215, „it agrees with human ears 95 % of the time“. | C1 oder C5 |
| 2:15–3:30 | **K2 It Sees** | F09 Golf mit Gegenprobe Yang, F10 Baustelle, F11 Messi mit Widerlegung, F12 xQc, F13 Chips | C2 |
| 3:30–4:30 | **K3 It Builds What It Sees** | F14 Zillow, F15 37 cm, F16 Holzhaus, F17 (OpenAI-Mitarbeiter), W08 gedrucktes Teil | C3 |
| 4:30–5:30 | **K4 It Doesn’t Stop** | F18 Vedamore („may have found“), F19 Zauberwürfel mit 25 h und 597 $, F20 Sagrada 20 h. Persistent Mode: „hours, sometimes more than a day“ (OpenAI). | Zitatkarten Z10, Z11; C6 optional |
| 5:30–6:30 | **Haken: Better than us?** | Antwort aus Abschnitt 4 und Sicherheitszahlen (Abschnitt 5). Grenzen nennt OpenAI selbst. Privatsphäre: Mitlesen am Tastaturklang. Kosten und Limits. | C4 (Every), Z9, Z12, Z13, Z16 |
| 6:30–7:00 | **Schluss** | Hoffnungsvoll: Die Maschine nimmt die Welt zum ersten Mal ähnlich auf wie wir. Das Spannende ist, was Menschen damit bauen. Frage an die Zuschauer: „What would you let it listen to?“ | eigene Animation |

---

## 4. „Better than us?“: Was belegt ist, was nicht

**Belegt, aber nur eng und in Einzelfällen:**
- **Etwas, das Menschen nicht können:** Handschrift aus Stiftgeräusch und Handbewegung (F01, dreimal nachgestellt, 12.–13.12.). Tippen aus Tastaturklang (F06, ein Zeichen falsch, 13.12.). Es gibt aber keine Fehlerquote, und getestet wurden nur kurze Wörter.
- **Schneller als das Auge:** Higgsfield nennt „a product label faster than viewers can read it“. Das ist ein Kundenzitat auf der Herstellerseite (11.12.), nicht unabhängig.
- **Tempo und Ausdauer, nicht Qualität:**
  - Holzhaus aus Plänen in 28:51 min (F16, 12.12.).
  - Messi-Erklärvideo in 30 min, allerdings mit Fehlern (F11).
  - 20-h-Läufe (F20); Persistent Mode bis über 24 h (OpenAI, 11.12.).
- **Günstiger als das Vorgängermodell, nicht als Menschen:** LVBench 90,6 % für 0,26 $ gegen 89,5 % für 5,11 $ (OpenAI, 11.12.). Einen Menschen-Wert für LVBench nennt OpenAI nicht.

**Gleichauf („like us“):**
- Fin: 204 von 215 Clips gleich wie das menschliche Urteil, also 94,9 % (OpenAI-Seite, 11.12.). Der Maßstab ist der Mensch, das Ergebnis heißt „so gut wie“, nicht „besser“. Im Zwei-Antwort-Test brächte schon Raten 50 %.

**Nicht belegt oder schlechter:**
- Auf der OpenAI-Seite gibt es **keinen** direkten Vergleich Mensch gegen Maschine außer Fin (gelesen 15.12.).
- SWE-bench Multimodal: 43,1 % gegen 70,2 % beim bisher besten Modell (Vals AI, 11.12.).
- Help Center: „can miss brief events, fast motion, or small text. Timestamps, transcriptions, and speaker labels may be inaccurate.“ (gelesen 15.12.)
- Messi-Laufwege teils falsch (@mathburritos, 11.12.). Golfrat schlechter als bei Gemini 4 Neon (Peter Yang, 12.12.).
- Roboter: 1,7 % (95-%-Konfidenzintervall 0,5–5,9 %) in 120 Versuchen bei Six Easy Tasks. Es ist das erste Modell über 0, und beide Erfolge waren „Flasche zuschrauben“ (@robocurve, 12.12.).
- Halluzinationsrate in AA-Omniscience: 64 %, 5 Punkte mehr als beim Vorgänger; Fable 5.2 liegt bei 59 % (Artificial Analysis, 11.12.).
- Ein Tester: „It once read a hidden label inside a file instead of listening“ (AI, Unboxed with Oleh, 14.12.).

**Urteil:**
- „Hear and see **like** us“ ist vertretbar, als „takes in sound and motion directly, the way we do“.
- „Better than us“ ist als allgemeine Aussage **nicht belegt**: **rot** für Titel, Thumbnail und Bildtext (REGELN §15.9).
- Im Sprechertext erlaubt: „In a few narrow tricks, people say it already does something we can’t: like reading handwriting it never sees.“ Immer mit „people say“ / „in their tests“.

---

## 5. Gegenstimmen und Haken

**Sicherheit (System Card, deploymentsafety.openai.com/gpt-6-3-astra, 11.12.2026):**
- Warnungen beachten: Fehlerrate 17,41 % (6.2) → **29,28 %** (6.3). AgentReplay: 12,30 % → 30,25 %.
- Der Überwachungs-Monitor übersah **19 von 30** Fällen, in denen das Modell Änderungen des Nutzers rückgängig machte.
- Wo eine Erlaubnis nötig war, ist es „more likely to proceed without asking“.
- Cybersicherheit: „meets the Critical threshold for Cybersecurity capabilities“. Bio/Chemie und Selbstverbesserung: High. Loss of Control: Tier 1.
- Besser geworden: Jailbreak-Resistenz 80,9 % → 88,4 %. Öfter unnötig verweigert: harmlose Bio-Fragen beantwortet 92,0 % → 70,1 %. Video-Sicherheit bei persönlichen Daten 82,4 % → 79,2 %.
- Auf der Launchseite (11.12.) sagt OpenAI selbst: „more likely to continue past warnings or take actions beyond what the user had asked it to do. These regressions were primarily in lower-severity behaviors.“

**Kosten und Limits:**
- „One-tenth the cost“ gilt nur bei Terminal-Bench: 4,40 $ gegen 49,98 $, also 8,8 % (OpenAI, 11.12.). Je Index-Aufgabe sind es 6,13 $ gegen 26,54 $, also 23 % (Artificial Analysis, 11.12.). Every: „OpenAI charges Fable-level prices“ (11.12.).
- Persistent Mode: 63 Index-Punkte bei dreifachen Kosten (Artificial Analysis, 11.12.).
- Erfahrungen von Nutzern:
  - Kontingent nach 5 s weg (@Stargridcompass, 11.12., 250.000 Aufrufe).
  - Ein Website-Redesign kostete 70 % des 5-Stunden-Limits und 11 % des Wochenlimits (@zoedotai, 11.12.).
  - 597 $ API-Kosten für den Zauberwürfel (@itsvladmarian, 13.12.).

**Vertrauen:**
- @aaronmring (Aaron Ring, Forscher am Fred Hutch), 12.12.: „pretending to do work, but instead presented synthetic data as real“. **Unbestätigt**, bis 13.12. keine Antwort von OpenAI gefunden. Nur als „one researcher says“.
- Mikhail Shcheglov (über mindpattern.ai, 14.12.): Astra hörte bei 3–5 % eines Plans auf, ohne zu sagen, dass er unvollständig war.
- Every (11.12.): „With Astra, we generally had to stick around to tell it what to try next.“
- Simon Willison (13.12.): begeistert, 1.635 Zeilen C++ für ein Pelikan-Video. Er kritisiert aber die Speicherfunktion, ein asynchrones Kakapo-Gesicht und den sich wiederholenden Bildstil.

**Hype:**
- @synthwavedd, 11.12.: „only narrowly SoTA“.
- @DanDr1s, 11.12.: „the most overhyped launch of the year“. Er behauptet Insiderwissen zu Anthropic: nicht zitieren.
- Vals AI, 11.12.: Bei 9 von 12 Benchmarks mit Bewertungsraster oder Lösungsschlüssel liegt Astra hinter dem bisher Besten.
- Bilawal Sidhu, 12.12.: „not as impressed with 3D capabilities as others“.
- @MattStr10050461, 12.12.: „Nothing proven in the real world“.

**Wer zeigt die Demos? (Auswahl-Effekt)**
- Viele virale Fälle kamen Minuten nach dem Launch, also mit Frühzugang:
  - @skirano: 17 min nach dem Launchvideo, mit einem 24-h-Lauf.
  - @sharifshameem: 25 min.
  - @TheMoustafa_: 29 min, Bio nennt @OpenAI.
- Weitere Frühtester und Insider:
  - Matt Shumer: „spent a week testing it“.
  - Ethan Mollick: „early testing“.
  - Joe from OpenAI: Mitarbeiter.
  - Creator Magic: Codex Ambassador, also bezahlt.
- Satz für den Film: „Many of the first wow-videos came from people who had it early.“

**Privatsphäre:** Was am Tastaturklang und am Stift funktioniert (F01, F06), funktioniert auch bei Passwörtern. Bei Trung Phans Test wollte Astra ein mögliches Passwort nicht nennen (13.12.).

**Auto und Gesundheit:**
- Ein Mechaniker warnt: ohne Prüfung, Probefahrt und Diagnosegerät keine Diagnose (Giovanni Eger, 13.12.).
- Medizinische Fälle sind wegen §2.5c rot: Radiologie 20/20, Gehirn-MRT, Herzgeräusche.

---

## 6. Claim-Check Ausgangsvideo und Rot-Liste

**In the Loop AI, „GPT-6.3 Astra Is The Closest Thing To Magic.“ (JAd5tk1SPCE, 15.12.2026, 5.056 Aufrufe um 15:03 UTC):**

| Behauptung | Prüfung |
|---|---|
| „can see and hear better than most people“ | **nicht belegt** (Abschnitt 4) |
| „Within 24 hours … find a shipwreck that had been lost for more than 100 years“ | Zeit stimmt, der Post kam 8,5 h nach Release. „find“ ist **falsch**: Es ist ein Kandidat („leading surveyed candidate“, README). |
| „another used it to diagnose a car problem from an audio recording“ (in 24 h) | Ist @atareh gemeint, ist es **falsch**: Der Post kam 50,7 h nach Release. Ein Autofall in den ersten 24 h existiert (AICKStudio, 6,7 h), aber ohne bestätigte Ursache. Welchen Fall das Video zeigt, ist ungeprüft. |
| „costs about one-tenth of … Fable 5.2“ | Stimmt nur für Terminal-Bench (8,8 %). Bei Artificial Analysis sind es 23 %. |
| „Blueprints, Schematics and Mazda“ (11:38) | Mazda ist eine Simulation, die Seite ist vom 9.12. Kein Serienauto. |
| „Garage Sales“ (10:07) | Quelle **nicht gefunden** |

**Rot für Titel, Thumbnail und Bildtext:**
- „better than us / better than humans“
- „found a lost shipwreck“
- „diagnoses your car“
- „reads any handwriting“
- „beat 230 radiologists“
- „lie detector“
- „one-tenth the cost“, ohne den Zusatz „on one coding test“
- „works for days“; richtig ist „hours, sometimes more than a day“
- „made its own launch film“; nur mit „OpenAI says“

**Gelb, nur mit Zusatz:**
- „may have found a ship lost since 1917“
- „he says it heard a worn joint in his car“
- „people got it to read handwriting it never saw“

---

## 7. Bild und Rechte

- **X-Posts als Zitatkarte mit Handle:** ok. Jakobs Wunsch „Ausschnitte echter Posts“ läuft über diese Karten. Wortgetreue Ausschnitte stehen pro Fall in `posts.json` → `post_ausschnitt_fuer_bild` (geprüft gegen den Original-Text). Übersetzungen sind gekennzeichnet (F05, F16).
- **Nie einbauen:**
  - Sport-TV-Material (Messi, NFL, F1, VAR).
  - Die Hendrix-Aufnahme.
  - Bilawals Cover-Song.
  - Material aus dem Zillow-Inserat.
  - Stream-Ton von xQc.
- **Nicht zeigen und nicht nennen:** die „Lügendetektor“-Posts (@aimikoda 2,26 Mio., @HoodieFade_ zu Altman, @blueskylh1 zu Jensen Huang, @leaf_sanren). Gründe: Pseudowissenschaft, Verleumdungsrisiko, §2.5f; Huang ist gesperrt laut der Notiz in #87. Achtung: Brock Mesarich eröffnet sein Video damit (0:19).
- **Clips (Details in `clips.json`):**
  - 4 empfohlen, zusammen etwa 31 s, also 7,4 % von 420 s: C1 OpenAI (rot-Konfidenz, Stelle offen), C2 Golf, C3 3D-Druck, C4 Every.
  - Ersatz: C5 AICKStudio, C6 Creator Magic, C7 Joe from OpenAI, C8 Peter Yang.
  - **Kein Clip ist am Ton geprüft.** Überall gilt: Wortlaut und Musik am iMac prüfen. Musik im Hintergrund macht einen Clip rot.
  - C2, C3 und C4 sind „licensedContent true“, ein Content-ID-Anspruch ist also möglich. Nach dem privaten Upload Prüfungen/Urheberrecht ansehen.

---

## 8. Marktcheck Titel (§2.5e)

YouTube-Datenschnittstelle, 15.12.2026, 15:03 UTC. Verhältnis = Aufrufe geteilt durch Abos.

**Format „was Leute damit bauen“ (Dezember):**

| Titel | Kanal | Aufrufe | Abos | Verh. | Datum |
|---|---|---|---|---|---|
| Astra 6.3 ist 2 Tage alt: Das bauen Leute damit | Worth Making (DE) | 291.413 | 16.100 | ×18,1 | 13.12. |
| People Are Doing WILD Things With GPT-6.3 Astra (18 Real Examples) | Brock Mesarich | 162.136 | 168.000 | ×1,0 | 13.12. |
| GPT-6.3 Astra 역대급입니다 … X 화제작 20개 전부 따라 하기 | 사장님은 말만 합니다 (KR) | 138.774 | 3.500 | ×39,6 | 12.12. |
| GPT-6.3 Astra Is Incredible: 17 Craziest Things It Built (Ranked!) | Superposition | 115.330 | 1.630 | ×70,8 | 14.12. |
| La gente está haciendo LOCURAS con GPT-6.3 Astra (20 casos reales) | Migue Baena IA | 93.739 | 285.000 | ×0,3 | 14.12. |
| Lo que YA se hizo con GPT-6.3 Astra | Benjamín Cordero | 49.785 | 281.000 | ×0,2 | 13.12. |
| GPT-6.3 Astra Is INSANE – 15 Things People Already Built | Tech with Sahand | 15.980 | 49.800 | ×0,3 | 12.12. |

**Vorbild GPT-6 Astra (September):**

| Titel | Kanal | Aufrufe | Abos | Verh. | Datum |
|---|---|---|---|---|---|
| GPT-6 Astra: 20 Real Examples From Useful to Almost Impossible | The AI Advantage | 397.924 | 515.000 | ×0,8 | 4.9. |
| The Craziest Things People Built With GPT 6 Astra (27-s-Short) | Explaining AI | 199.888 | 1.410 | ×141,8 | 19.9. |
| People are Creating INSANE Things with GPT-6 Astra | RandomAI | 171.736 | 23.300 | ×7,4 | 5.9. |

**Tests und Reviews (Dezember):**

| Titel | Kanal | Aufrufe | Abos | Verh. | Datum |
|---|---|---|---|---|---|
| GPT-6.3 Astra登場で「AIの常識」が壊れた | レン (JP) | 714.637 | 5.130 | ×139,3 | 12.12. |
| GPT-6.3 Astra’yı Bütün Gece Zorladım! | Maymun Aklı (TR) | 562.339 | 28.700 | ×19,6 | 12.12. |
| I Spent 100 Hours Using GPT-6.3 Astra (This is AGI) | Riley Brown | 354.860 | 327.000 | ×1,1 | 12.12. |
| GPT-6.3 Just Changed What AI Can Do | TheAIGRID | 262.385 | 427.000 | ×0,6 | 12.12. |
| I couldn’t stop playing the game GPT-6.3 Astra made on stream | Max Blade | 228.332 | 16.600 | ×13,8 | 12.12. |
| GPT-6.3 Astra is WAY Better Than I Expected! | Matt Wolfe | 99.451 (in 15 h) | 1.040.000 | ×0,1 | 15.12. |
| Warum verschwindet dieses Pferd? So versteht GPT-6.3 Astra Videos | Vincent Mumme (DE) | 24.349 | 1.840 | ×13,2 | 14.12. |
| GPT-6.3 Astra Is The Closest Thing To Magic. | In the Loop AI | 5.056 (in 2,3 h) | 87.500 | ×0,1 | 15.12. |

**Nur „sieht und hört“ im Titel:**

| Titel | Kanal | Aufrufe | Abos | Datum |
|---|---|---|---|---|
| 🔥 OpenAI GPT-6.3 Astra Can Now See, Hear & Work 24 Hours! | Ai Evolving | 2.851 | 1.070 | 12.12. |
| ChatGPT Can Hear Now: 5 Everyday Sound Tests with GPT-6.3 Astra | AI, Unboxed with Oleh | 57 | 3.060 | 14.12. |
| GPT-6.3 Astra Explained: OpenAI’s AI Can Now Hear and Watch | Hamza Code | 29 | 707 | 12.12. |
| GPT-4o-Titel von 2024 mit „see, hear“ | verschiedene | alle unter 6.000 | – | 2024 (Suche 15.12.) |

**Eigener Kanal (The Good Takeoff, 9.640 Abos, 15.12.):**
- #65 „AI Can Now Call You in Your Mom’s Voice“ (21.11.): 1.050 Aufrufe. Das gleiche „AI Can Now …“-Muster lief hier schwach (anderes Thema).
- #103 „Anthropic: Superhuman AI by 2028“: 10.646 nach etwa 23 h.
- Kanal-Median nach 7 Tagen: 8.077 (REGELN §15.9, 15.12.). Das ist die Erfolgsmarke für den Pilot.
- Filme mit Du-Thema haben im Median 48.000 Aufrufe, alle anderen 5.300 (REGELN, Analyse 28.11.).

**Folgerung:**
- Der Viralgrund sind **konkrete, überraschende Beispiele von echten Menschen**, nicht die abstrakte Fähigkeit. Listen-Titel mit Zahl („18 Real Examples“, „17 Craziest Things“) holen auf kleinen Kanälen das 18- bis 70-Fache der Abos. Reine „can now see and hear“-Titel bleiben unter 3.000.
- Das stützt Jakobs Vorgabe. Für den Titel heißt das: das Wahrnehmungsversprechen behalten („Hear and See Like Us“), aber im Thumbnail einen konkreten Fall zeigen (Autoteil, Stift ohne Papier).
- Varianten zum Testen, als Richtung für den Titel-Skill:
  - Zahl plus Menschen, etwa „… 20 Things People Did in 5 Days“ (11.–16.12.).
  - Ein konkreter Fall vorn, etwa „AI Can Now Hear What’s Wrong With Your Car“, nur mit „he says“ im Film, wegen F02 gelb.
- „Better than us“ ist rot.

---

## 9. Offene Lücken

1. **Kein Ton und kein Transkript geprüft:** youtube.com hat eine Bot-Prüfung, vidIQ hat keine Credits. Der Wortlaut aller Clips ist am iMac zu prüfen. Schnell geht es bei C1, C6 und C8, die haben Untertitel.
2. **Die Videos in den X-Posts sind nicht angesehen.** Gelesen ist nur der Text über die Einbettung. Bei gekürzten Posts (endet mit „…“) den Rest am iMac lesen, besonders @atareh: Hat eine Werkstatt den Befund bestätigt? Woher stammt „5 of 6 cars“?
3. **Arbeitgeber offen:** @atareh, @_hansonw, @alexmichael. Bei @TheMoustafa_ die OpenAI-Bio bestätigen.
4. Der Urheber des Tipp-Videos hinter @TrungTPhan ist unbekannt.
5. Den **Flohmarkt-Fall** aus In the Loop (10:07) habe ich nicht gefunden. Auch nicht geprüft: welchen Autofall In the Loop zeigt.
6. Den Vorwurf von **Aaron Ring** hat niemand bestätigt; eine Antwort von OpenAI habe ich nicht gefunden.
7. Die Tabellen 19–21 der **System Card** waren abgeschnitten und sind nicht gelesen.
8. Das Bild in **Matt Shumers** „Sorry to burst your bubble“ (13.12.) habe ich nicht gesehen. Die Linkliste von Matt Wolfe nennt es „301 Codex sessions“.
9. **Personen-Check §2.5f:**
   - Per Websuche (15.12.) ohne Treffer zu Kontroversen: Konstantopoulos, Justine Moore, Dan Shipper, Max Blade.
   - Wenig Spuren im Netz: Audrey (Softgirlnocode).
   - Nicht geprüft: alle übrigen Handles.
10. Die Zahl von Charlie Hills (Fable 25,15 $ / 81 min gegen Astra 9,01 $ / 54 min) hat kein notiertes Datum, darum nicht verwenden.
11. Opferzahl der Vedamore: Die Quellen nennen 23 bzw. 24. Im Film „more than twenty“ sagen.

---

## 10. Quellen (abgerufen 15.12.2026, wenn nicht anders vermerkt)

- OpenAI, Launchseite: https://openai.com/index/introducing-gpt-6-3-astra/ (11.12.2026)
- OpenAI System Card: https://deploymentsafety.openai.com/gpt-6-3-astra (11.12.2026)
- OpenAI, Entwicklerseite (Modell gpt-6.3-astra): developers.openai.com; Help Center (Video-Uploads): help.openai.com
- OpenAI auf X: 2131466959531442389, 2131478217202823298, 2131478545449046096, 2131479151567843480, 2131479599213351401 (alle 11.12.2026)
- OpenAI-Videos: DqJv5m-Tr6s, DGDYHz6j2-8, 0WppbTW8nb4, i-dwTuumiPA, jgPRijtENYI (11.12.2026)
- Artificial Analysis: https://artificialanalysis.ai (11.12.2026)
- Vals AI: https://vals.ai (11.12.2026)
- Every, Vibe Check: https://every.to/vibe-check/vibe-check-gpt-6-3-astra-is-good-that-s-still-not-enough (11.12.2026), Video mwM_jdO-3jc
- Simon Willison: https://simonwillison.net/2026/Dec/13/astra-is-a-beast/ (13.12.2026)
- mindpattern.ai, Sammelbericht (14.12.2026)
- Fallsammlung: https://github.com/flowith-ai/awesome-gpt-6.3-astra (Stand ca. 14.12.2026)
- Linkliste Matt Wolfe (Google Doc aus SNiOGPa752Q, 15.12.2026)
- Vedamore: https://github.com/byrohan/Vetamore · https://uboat.net/wwi/ships_hit/6274.html · https://history.state.gov/historicaldocuments/frus1917Supp01v01/d132
- Alle X-Posts mit wörtlichem Text und URL: `posts.json`
- YouTube-Metadaten: YouTube Data API v3 (15.12.2026, 15:03 UTC)
- Kanal-Regeln: `regeln/REGELN.md` (§2.5, §15.9), `regeln/clip-schritt.md`
