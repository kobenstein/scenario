# Kanal-Learnings · The Good Takeoff

Gesammelte Erkenntnisse aus den Analysen vom 2.11. bis 30.11.2026, ergänzt am 25.12.2026, mit Datum und Datenstand.
Was als Regel gilt, steht in `regeln/REGELN.md`. Hier steht, **woraus** die Regeln entstanden sind und wie sicher das ist.
Offene und geprüfte Hypothesen führt `analyse/woche/logbuch.md`.

Stärke: **belegt** (mehrere Filme, klarer Abstand) · **wahrscheinlich** (Muster in 2–3 Filmen) · **Vermutung** (ein Film oder nur plausibel).
Umsatzzahlen stehen bewusst nicht im öffentlichen Repo.

## 1. Klick und Thema entscheiden, nicht die Bindung

- **Klickrate trägt die Reichweite** (Tiefenanalyse 20.11., 27 Filme): Klickrate ↔ log(Aufrufe) r = 0,78, Bindung nur r = 0,29. Klickrate ≥ 6,5 % → 64k–443k Impressionen, unter 5 % → höchstens 54k. · belegt
- **Treffer = persönlicher Einsatz oder Ereignis mit Datum** (2.11., 20.11.): Altern, Job, Geld, „dein Alltag 2037“, „Singularity Friday“. Flops: Technik ohne Du-Bezug, Psyche, Macht/Regeln, einzelne Wissenschafts-Durchbrüche, Ratgeber. · belegt
- **Zeit-Szenarien und große Ansagen gewinnen** (echte Aufrufe 20.11.): Singularity Friday 124k, Won't Grow Old 111k, 2037 68k, Jobs in This Order 67k, Capitalism 38k. Schwach: Biocomputer 2,6k, Science 1,6k, AI Crash 1,6k. · belegt
- **Thema nicht binnen 2–3 Wochen wiederholen** (AI Crash eine Woche nach Bubble: 2.353 Impressionen in 17 h). · Vermutung
- **Lösungsfilme wandeln gut, klicken schlecht** (2.11.): Flops hatten die meisten Abos pro 1.000 Aufrufe (Grow Forever 10/1k). Lösungen als zweiten Akt in eine Ereignis-Verpackung legen. · wahrscheinlich

## 2. Titel und Thumbnail

- **Muster der Top 3** (8.11.): KI als Ganzes, Thumbnail-Text als Feststellung im Jetzt („is going“, „has started“), keine Frage, kein „could“; ohne Vorwissen verständlich; ein Riesen-Symbol und eine winzige Figur; Titel höchstens 32–45 Zeichen.
- **Vorbild Altern** (8.11.): „AGING STOPS HERE“ + „The First Generation That Won't Grow Old“ = Klickrate 11,6 % in den ersten 2 h. Drei klare Wörter, Feststellung, Bild sagt sofort, worum es geht. · belegt
- **Personentitel** (20.11. → 29.11.): Person + Haltung im Titel wirkte zunächst neugieriger (Musk-Titel 18k). Ab 15.11. trugen 5 von 8 Filmen „[Person] says“, und keiner bekam eine zweite Welle. Seit 1.12.: Autorität („MIT“) statt Personenname. · wahrscheinlich
- **Kurz und direkt schlägt spezifisch** (26.11., #81): „AI IS TAKING JOBS“ vor „AI TOOK THE ENTRY JOBS“. Symmetrische Thumbnails mit großem Kurztext oben mittig liefen besser. · Vermutung
- **Erste 10 Sekunden = stumme Vorschau** (5.11.): Bindung bei 0:10 Gewinner 91–92 %, Rest 88–89 %. Motiv und Versprechen ab Sekunde 0, These als großer Text. · wahrscheinlich

## 3. Skript und Bindung

- **Größte Abbruchstelle immer 0:16–0:45** (20.11.): Kanten bei ~0:20 („So …?“-Frage) und ~0:42 (Wechsel zu Rückblende, Statistik, Quelle oder „In the next ten minutes“). Median −11,6 Prozentpunkte zwischen 0:36 und 0:54. · belegt
- **Was hält**: durchgehende Szene, Rangliste, Antwort direkt nach der Frage, Mitmachen, Mensch mit Namen; in der Mitte eine Uhr (Countdown, Stunde für Stunde) oder ein Rätsel mit Fortschritt (5.11.). · wahrscheinlich
- **Was kostet**: Zitat- oder Zahlwechsel bei 0:10–0:30, Rückblick in Minute 1, 3–4 Fragen gleichzeitig, „just a scenario“-Ansagen. · wahrscheinlich
- **Hook-Werte flach seit Film 1** (5.11.): Bindung bei 0:30 60–72 %, Hook-Regeln vom 28.10. haben nichts angehoben. Deshalb setzt `tools/regel_check.py` 0:30–1:00 jetzt hart durch (REGELN §15). · belegt
- **Abo-Aufruf im Film ist nicht der Grund für mehr Abos** (13.11.). · belegt

## 4. Lebenslauf eines Films

- **Normalwert** (8.11.): Median ~4.050 Aufrufe, Tag 1 ~2.600, bis Tag 2 ~3.500. Stand 30.11.: Median 6,4k, Bestwert 129k.
- **Tag 1 ist nicht das Problem, die zweite Welle fehlt** (29.11.): Treffer haben Tag 3–7 ÷ Tag 1 = 2,8–7,5; seit 14.11. höchstens 1,75 (Meta 21,7k → 4,5k → 1,4k). Bindung, Traffic-Mix, Takt und Monetarisierung erklären es nicht. · belegt
- **Frühsignal**: Tag 2 ÷ Tag 1 unter ~0,5 = keine zweite Welle (29.11., bestätigt an #68: 0,17). · wahrscheinlich
- **Wer im Katalog hält** (28.11.): Woche-1-Schnitt ≥ 2.500/Tag und ein zeitloses Du-Thema. Kein Film unter 1.500/Tag in Woche 1 hielt später mehr als 50/Tag. Halter bekommen 93–96 % ihrer späten Aufrufe von der Startseite. · wahrscheinlich
- **Alte Treffer laufen in Wellen, neue Treffer stoßen sie an** (28.11., zwei Ereignisse). · Vermutung
- **Der typische Film ist nach einer Woche fast fertig** (25.12., 38 lange Filme, älter als 28 Tage, Tagesaufrufe aus der Analytics API): im Median 57 % aller Aufrufe in 2 Tagen, 89 % in 7, 95 % in 14. Nach Aufrufen gewichtet 72 % in 7 Tagen, weil große Treffer länger laufen. Folge: Ein Test & Compare über zwei Wochen endet für die meisten Filme zu spät, Titel und Thumbnail müssen zum Start sitzen. · belegt

## 5. Publikum und Ausspielung

- 85–91 % Startseite, Suche ~1 %. 95,8 % neue Zuschauer. TV ~45 % der Wiedergabezeit. 85–93 % Männer, Kern 35–54 (20.11.).
- Publikum wurde nach dem Altern-Film älter (45+ von 36 auf 47 %), TV von 21 auf 37 % (13.11.).
- Abo-Aufrufe pro Film konstant ~220–265; der Startseiten-Test bei Fremden entscheidet (7.11.).

## 6. Ziel und Größenordnung (30.11.)

- 1 Mio Aufrufe pro Film als Regel ist unrealistisch. Basisrate ≥ 1 Mio je Film: Kanäle unter 10k Abos 0,2 %, 100–500k Abos 1,9 %.
- Realistische Untergrenze: Median 10–15k in 3–6 Monaten, 20–30k ab ~100k Abos.
- 1-Mio-Ausreißer der Nische: Warnung oder Insider-Zitat („Ex-OpenAI Scientist WARNS“ 5,7 Mio) oder unheimliches Staunen, meist 15–25 Minuten lang. Kanalgröße ist keine Sperre.

## 7. YouTube-Algorithmus (Schätzung 14.11., keine offiziellen Zahlen)

Wiedergabezeit/Bindung ~30 % · Klickrate ~20 % (nur zusammen mit Wiedergabezeit) · Zufriedenheit/Umfragen ~20 % · Verhalten nach dem Video ~10 % · wiederkehrende Zuschauer ~10 % · negative Signale ~5 % (pro Person fast ein Veto) · Likes/Kommentare/Teilen ~5 %.
Belegt sind nur Richtung und Signalliste (Paper 2016/2019, YouTube-Blog 2021, Mozilla 2022). Bericht: `analyse/berichte/algorithmus-signale-2026-11-14.md`.

## 8. Mess-Methoden

- Impressionen und Klickrate gibt die Analytics API nicht her (`videoThumbnailImpressions` „query not supported“). Quelle ist YouTube Studio (Erweiterter Modus, Kurve hovern → „Erste X Stunden“).
- Die Analytics API hinkt ~2 Tage. Für 24-h- und 48-h-Messpunkte deshalb Studio.
- Rechnen tut immer ein Skript (`kanalanalyse/kanalanalyse.py`, `tools/treffer_schleife.py`), damit die Zahlen jede Woche gleich entstehen.
