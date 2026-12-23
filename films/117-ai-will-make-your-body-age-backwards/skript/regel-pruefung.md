# Regel-Prüfung #117 „AI Will Make Your Body Age Backwards“

Eingang: `skript-v5.md` (Sprechtext) · Ausgang: `vo-v5.txt` (mit Marken `[CLIP]`, `[MID-ROLL]`, `[LÖSUNG]`) · Maßstab: `regeln/REGELN.md` (Stand 21./23.12.2026) · Prüfer-Lauf 23.12.2026

## Ergebnis regel_check.py (`python3 -I tools/regel_check.py vo-v5.txt`)

Vorher (Sprechtext aus skript-v5.md, ohne Pflichtteile): 2544 Wörter, 7 Hinweise, 0 HART
- BANN/FAHRPLAN „Most of us picture“ bei ~4:55
- MINUTE 1: 5 Zahl-Wörter (sixty, three, thirty, thirteen, thirty)
- ABO 0×, KURS 0×, [LÖSUNG] fehlt, MID-ROLL 0 (Soll 5)
- KÜRZEL 3× „AI“

Nachher (vo-v5.txt): 2676 Wörter ≈ 18,5 Min (Tool, 145 W/Min), **0 HART**, 2 Hinweise:
- ICH-SATZ? „I will share my knowledge soon.“ (2×) = fester Kurs-Satz, erlaubte Ausnahme (§1.6, §3.8)
- Kritiker-Frage 0:30–1:00: Titelversprechen bis 0:45 eingelöst? **Ja** („About thirty years younger.“ bei ~0:43)
- Wiederholungen ≥3× (§5.4b): keine. Kürzel: keine. Bann-Liste: keine.

## ueberschneidung.py (5-Wort-Folgen, HART ab >1 % oder gleichem Satzanfang)

| Vergleich | Anteil | Satzanfänge gleich |
|---|---|---|
| #22 vo-v5 (Maßstab) | 0,0 % | keine |
| #20 vo-v4 (Maßstab) | 0,0 % | keine |
| #25 vo-v4 (Maßstab) | 0,0 % | keine |
| #105 vo-v3 | 0,0 % | keine |
| #98 vo-v3 | 0,0 % | keine |
| #101 vo-v2 | 0,04 % (1 Folge: „is only half of that“) | keine |
| #103 vo-v2 | 0,0 % | keine |
| #82 vo-v4-vor-faktencheck | 0,0 % | keine |

Höchstwert 0,04 % → kein HART, keine Umformulierung nötig. Exit-Code 0.

## Änderungen (jede Zeile eine)

1. Hook Satz 2: „Not slower. Backwards.“ → „Not slower aging. Reverse aging.“ (Suchbegriff „reverse aging“ wörtlich bei ~0:05; Titelworte „age backwards“ bleiben in Satz 1)
2. „three weeks old, still open“ → „weeks old, still open“ (§4 Minute 1 höchstens eine Zahl)
3. „Everything your cells knew at thirty“ → „Everything your cells knew when you were young“ (§4 Zahl/Rechenzahl in Minute 1; „thirty“ bleibt im Ergebnis „About thirty years younger“ und im Schluss)
4. „nudged them backwards for thirteen days“ → „for a couple of weeks“ (§4 Zahlen in Minute 1; sachlich gleich, 13 Tage)
5. `[MID-ROLL]` 1 nach „Now a machine looks, and it needs surprisingly little.“ (~2:02, 11 %)
6. „Show an AI a single photo of it“ → „Show artificial intelligence a single photo of it“ (§5.4)
7. `[MID-ROLL]` 2 nach „But what is actually moving, while one of those clocks runs ahead?“ (~4:59, 27 %)
8. „Most of us picture aging as rust.“ → „We tend to picture aging as rust.“ (Prüfskript-Fund; Missverständnis-Satz bleibt inhaltlich gleich)
9. „Some AI models“ → „Some artificial intelligence models“ (§5.4)
10. `[MID-ROLL]` 3 nach „…went straight for something you could swallow?“ (~8:34, 45 %)
11. „One AI system combed“ → „One artificial intelligence system combed“ (§5.4)
12. „Nobody designed it to make anyone younger.“ → „Nobody designed it as a reverse aging drug.“ (Suchbegriff 2)
13. Erster Abo-Aufruf mit Mission als Frage, neu formuliert, nach der Auflösung „…never falls in love with its own first guess.“ (~55 % der Wörter): „If software like this ends up working for every patient, not just a lucky few, superintelligence will have gone right. Making sure it does is the whole point of this channel. Is that a future you want to help push for? Subscribe.“
14. Kurs-Satz Mitte direkt danach, fester Wortlaut: „Want to learn how films like this are made? I will share my knowledge soon. The waitlist is in the pinned comment.“
15. `[MID-ROLL]` 4 nach „Which part of you would feel it first?“ (~11:06, 59 %; ~40 s Abstand zum Kurs-Satz)
16. `[LÖSUNG]` vor „The map would come from your blood.“ (58,9 % der Wörter; Lösungsteil = Weg der Behandlungen, Zeitrahmen, Prüfstein, was du heute tust)
17. „A treatment you take simply because you're getting older“ → „A reverse aging treatment you take…“ (Suchbegriff 3)
18. `[MID-ROLL]` 5 nach „And that whole future rests on one thing.“ (~15:05, 79 %); „The readings have to be trustworthy.“ beginnt nach der Pause
19. „His worry isn't that the dream is false.“ → „His worry isn't that reverse aging is a false dream.“ (Suchbegriff 4)
20. Zweiter Abo-Aufruf über dem Schlussbild nach dem Kernsatz: „A future where that help reaches everyone, not only the first in line, is what superintelligence should bring, and it's what this channel works toward. Would you like to be part of that? Subscribe.“
21. Kurs-Satz Schluss direkt danach, fester Wortlaut (wie 14).

Nicht geändert: beide Verweise auf Simons Kanal Life Unlimited (Vorgabe Kanalinhaber, 2× vorhanden); alle `[CLIP]`-Stellen; Absätze inhaltlich unverändert.

## Einzelprüfungen

| # | Regel | Ergebnis |
|---|---|---|
| 1 | Bann-Liste §5.2 | ✓ keine Treffer (manuell: „nobody notices“ ist keine „nobody has noticed“-Enthüllung) |
| 2 | Fahrplan/Verbote Minute 1 §4 | ✓ |
| 3 | Minute 1: keine Vergangenheits-Jahreszahl | ✓ |
| 4 | Minute 1: höchstens eine Zahl | ✓ nach Änd. 2–4 (sixty, thirty) |
| 5 | Minute 1: eine Hauptfrage | ✓ |
| 6 | HART 0:30–1:00 §15.4 | ✓ 0 Funde |
| 7 | Ich-Sätze §1.6 | ✓ nur Kurs-Satz (Ausnahme) |
| 8 | AI/AGI/ASI ausgeschrieben §5.4 | ✓ nach Änd. 6, 9, 11 |
| 9 | Keine Wendung >2× §5.4b | ✓ |
| 10 | Länge 15–25 Min §5.5 | ✓ 2676 Wörter |
| 11 | Clips 5–10 §7 | ✓ 6 |
| 12 | Clip-Anteil ≤10 % §7 | ✓ 96 s ≈ 8,2 % (Ziel ≤8 % knapp verfehlt) |
| 13 | Clip-Abstand ≥45 s, je Quellvideo max 2 Clips/20 s §7 | ✗ siehe Notiz 1 |
| 14 | Abo 2× mit Mission, als Frage §3.8 | ✓ |
| 15 | Abo neu formuliert, nicht wie letzte 5 Filme §16.4 | ✓ (kein „This channel exists…“, kein „Want that too? Then subscribe.“) |
| 16 | Erster Abo + Kurs bei 40–60 % | ✓ 55 % |
| 17 | Kurs-Satz 2×, Wortlaut, je direkt nach Abo, nicht neben `[MID-ROLL]` | ✓ |
| 18 | `[LÖSUNG]` ≤65 % §3.4a | ✓ 58,9 % |
| 19 | `[MID-ROLL]` Anzahl §3.9 (17–21 Min: 5) | ✓ 5 |
| 20 | `[MID-ROLL]` Lage: erster ≥2:00, Abstand 2,5–4 min, letzter ≥75 s vor Ende, nach offener Frage/Cliffhanger | ✓ 2:02 · 4:59 · 8:34 · 11:06 · 15:05 (Abstände 2:57, 3:35, 2:32, 3:59; Ende ~19:26) |
| 21 | Suchbegriff „reverse aging“ in ~30 s + 2–3× §4/§8.15 | ✓ bei ~0:05, dann 49 %, 72 %, 87 % |
| 22 | Überschneidung <1 %, keine gleichen Satzanfänge §16 | ✓ max 0,04 % |
| – | Sponsoren (`sponsoren-aktiv.md`) | – keine Buchung aktiv (Stand 19.11.), nichts einzusetzen |

**Regel-Check: 21/22**

## Notizen (nicht umgebaut, weil es die Geschichte verbiegen würde)

1. **Clip-Regeln §7 verletzt, für den Clip-Schritt:** Kaeberlein C13, C14, C15 stammen alle aus einem Video (8mlRkXZFvi8, zusammen 40 s; Regel max 2 Clips/20 s je Quelle), und zwischen ihnen liegen nur ~10 s bzw. ~18 s eigener Film (Regel ≥45 s). Zhavoronkov C6 + C7 aus einem Video (CIcRu_wUOE0, 31 s > 20 s). Vorschlag ohne Umbau: C15 als Zitatkarte statt Clip (der Einordnungssatz „His point goes deeper than sloppy kits.“ trägt weiter), C14 auf ~12 s kürzen; dann bleibt nur der Abstand C13→C14 offen, den der Clip-Schritt mit `tools/clip_check.py` entscheidet. Clip-Anteil ist 8,2 % (Ziel ≤8 %, hart ≤10 %).
2. `[LÖSUNG]` ist so gelesen: Der Lösungsteil dieses Films ist der Weg der Behandlungen (Karte aus dem Blut, Reihenfolge Auge/Haut/Thymus/Muskel, Zeitrahmen, Prüfstein, was du heute tust). Er beginnt nach der 4. Werbepause bei 58,9 %.
3. Werbepausen-Abstand 3→4 ist mit 2:32 knapp über der Untergrenze; die Schätzung hängt am Sprechtempo. Bei langsamerer Stimme wird er größer, nicht kleiner.
4. Kurs-Satz löst im Prüfskript 2× „ICH-SATZ?“ aus: erlaubte, feste Ausnahme.
5. Minute-1-Änderungen (Änd. 2–4) sind Wortersatz ohne Bedeutungswechsel; „13 Tage“ steht als „a couple of weeks“ (Faktencheck: sachlich deckungsgleich).

## Geschätzte Laufzeit

2676 Wörter / 150 W/Min ≈ 17:50 + 6 Clips 96 s ≈ **19:26**, dazu 15 s Schlussbild für Endcards ≈ **19:41**. (Prüfskript-Rechnung 145 W/Min ohne Clips: 18,5 Min.) Liegt im Ziel 18–22 Min.
