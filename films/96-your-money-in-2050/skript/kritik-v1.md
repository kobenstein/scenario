# Film #96 „Your Money in 2050 If We Get AI Right": Kritik zu skript-v1 und Einarbeitung in skript-v2

Stand: 12. Dezember 2026 · Kritiker, gelesen als normaler Zuschauer: 45 Jahre, kein Ökonom, Startseite, Fernseher
Geprüft: `skript-v1.md` (1.545 gesprochene Wörter, inkl. „Unsicher 1–7" des Texters) gegen `REGELN.md` (Stand 7.12., §1–§7, §10, §11 bindend), `geruest-v1.md`, `faktenzettel.md` (einzige Faktenquelle, Korrekturen 1–25), `clips.json`, die Reihen-Regeln „The Good 2050" (Bibel `12-filme-und-verpackung.md`, Pfadkarte, Entwurf §16) und die Sprechtexte von #87 (vo-v6), #95 (vo-v2), #89, #74, #97, #99, #100.
Ergebnis: `skript-v2.md`, `vo-v2.txt` (Prüfskript-Eingabe), `vo-v2-hoerfassung.txt` (Sprachausgabe) im selben Ordner.
Zeiten: geschätzt bei 140 Wörtern/Minute plus Clip-Dauer. Die echte Filmstimme spricht laut #87 timing.json rund 151 Wörter/Minute; dann ist alles etwa 7 % früher.

---

## Kurzurteil

- **Was trägt:** Der Auszug „PAYDAY · MARCH 2050" ist eine starke Uhr, die man auch ohne Bild versteht. Hook-Szene, Kinderkonto, Maricá, die 240.000 $ für Fabrikarbeiter, Kenia → Boden und Stoltenbergs Geduld sind echte Staunen-Momente. Der Kernsatz („A.I. can fill in the numbers. But we have to write the lines.") ist zitierbar und kehrt zurück. Lösung klar benannt (§1.7a), Gegenstimmen beantwortet, alle Pflichtmarken an der richtigen Stelle.
- **Wo ich aussteige (v1):** (1) **Zeile 1, ~1:05–1:45:** Bericht-Ton mit zwei Zuschreibungen hintereinander („one simulation this year found …", „A report for Congress found …"), Bundeshaushalt statt mein Geld, keine Frage bis 2:27. (2) **Zeile 3, ~3:30–4:45:** „Three ideas could fill it. First … Second … Third …" ist eine Aufzählung mit vier Zahlen, einem 35-Wörter-Satz und sechs Orten/Personen in 2:46 Minuten. (3) **Schluss:** „a bill, or a share?" versteht nur, wer #87 gesehen hat (dort ging es um die Stromrechnung); „the confiscation Sacks objects to" bezieht sich auf etwas, das im Film nie zu hören war.
- **Fakten:** Keine Zahl außerhalb des Faktenzettels, nichts mit ✗. Aber: ~-Werte als harte Fakten (70 Mio. „children have accounts like that", 40 Mrd. $ als Zehnjahres-Hochrechnung), Alaska „about a thousand" (2026 waren es 1.200 $, Korrektur 18) und sieben Zeitwörter, die je nach Erscheinungsdatum falsch werden („this year" 4×, „next year", „since this summer", „already in Congress"; der 119. Kongress endet am 3.1.2027, die Schweizer Rückzahlung sinkt 2027 auf 57 Fr.).
- **Überschneidung:** „a bill, or a share?" wörtlich und „it isn't charity" aus #87; „tax the land's value, not the house" fast wörtlich aus #95 („Tax the land, not the house").
- **Regel-Check §1–§9: v1 35/45, v2 44/45.** Abweichung in v2: §3.6, ein hörbarer Zeitsprung im Hook (2050 → „Today", aus der gewählten Hook-Variante A, bewusst).
- **v2:** 1.533 Wörter, ≈ 11:40 mit Clips (+15 s Schlussbild). `regel_check.py`: 0 HART, 1 Hinweis (der erlaubte Kurs-Satz). `clip_check.py`: GRÜN, 6,0 %.

---

## 1. Als Zuschauer: leicht zu folgen? Sprünge? Betrifft es mich? Wo steige ich aus?

| Zeit v1 | Stelle | Eindruck (45, Fernseher) | Ausstiegsrisiko | v2 |
|---|---|---|---|---|
| 0:00–0:29 | Szene: Auszug 2050, Lohn kleiner, Summe größer → „who pays you?" | Sofort klar und persönlich. Staunen bei „bigger than your paycheck today". | niedrig | unverändert (Frage endet ~0:29) |
| 0:29–0:45 | „Today, your paycheck doesn't just pay you …" → „But a new kind of line has already started paying." | Die Wendung ins Heute ist verständlich, aber „a new kind of line has already started paying" ist leer; das Ergebnis (Kinderkonto) kommt erst bei 0:45,0. Hier liegt das 0:30–1:00-Leck. | **mittel** | „But a new line already pays." → Kinderkonto ab ~0:43 |
| 0:45–1:04 | Kinderkonto, „The slice is small …", Kernsatz | Staunen („a newborn … slice of the stock market"). Kernsatz dank Auszug verständlich. | niedrig | unverändert |
| 1:04–1:46 | Zeile 1: Bundeseinnahmen, Simulation, Bericht für den Kongress | Klingt nach Nachrichten. „Federal revenue" ist nicht mein Geld. Zwei Quellen im Satz, „To be fair" bremst. Keine Frage bis 2:27 (119 s). | **hoch** | Lohnzettel: „look at your pay stub today: income tax, Social Security, Medicare"; Quellen ins Bild; Frage „Could they ever add up to a good life?" (~1:35) |
| 1:46–3:03 | Zeile 2: Konto, 70 Mio., Jahrgänge, 24.000 $, Cowen | Staunen, aber „U.S. citizens born from twenty twenty-five through twenty twenty-eight" sind drei Zahlen in einem Atemzug. „This line needs a second stream" verwirrt: Ist der Anteil Teil des Kontos oder eine eigene Zeile? | mittel | „American babies born now …"; „So you need a line that pays at any age: a share of what the machines earn." |
| 3:03–5:49 | Zeile 3: Maricá, drei Ideen, Sacks, vier Tests | Maricá ist die stärkste Szene. Danach Liste: Washington/Intel, drei Bundesstaaten, 40 Mrd. in zehn Jahren, Bridgewater 2030, Kühlfirma, Sacks/Sanders. Zu viele Orte, keine Frage von 3:03 bis 4:47 (104 s). | **hoch** (3:30–4:45) | Kette mit Grenze je Weg, Kapitelleiste „1 PUBLIC MONEY · 2 WORKERS · 3 EVERYONE", ≈ 4 Mrd. $ pro Jahr statt Hochrechnung, Fragen bei ~3:26 und ~4:44 |
| 5:49–7:28 | Zeile 4: Miete, Frankreich, Kenia, Boden, Dänemark, Schweiz | Gut zu folgen, Kenia ist ein Aha. „In return, what everyone's money adds to land flows back to everyone" verstehe ich nicht. Keine Frage 5:45–7:30 (105 s). | mittel | Frage „So does every extra dollar end up in the rent?" (~6:07); Dänemark-Satz gestrichen |
| 7:28–9:08 | Summe: Alaska, Norwegen, Preis, Etappen | Ehrlich und ruhig. Alaska-Zahl veraltet. | niedrig | Alaska ohne Zahl; Frage „And what does it cost?" |
| 9:08–11:45 | Entscheiden: große Antwort, Rat, Kernsatz | Große Antwort sitzt. „Deadline" und „confiscation Sacks objects to" machen Druck bzw. verwirren; „a bill, or a share?" ist für Fremde ein Rätsel. | mittel | „Ask now, and it's a trade, not a taking."; Rat mit Zweck; kein #87-Wortlaut |

**Sprünge (v1):** (a) Hook 2050 → heute bei ~0:29 (mit hörbarer Brücke „Today", aus Variante A, bleibt als einzige Abweichung); (b) Zeile 2 → 3 über den unklaren „second stream" (in v2 behoben); (c) Zeile 3 mit sechs Schauplätzen/Personen in Folge (in v2 als Kette mit sichtbarer Leiste, bleibt der dichteste Abschnitt); (d) „the K-shaped split from our earlier film" setzt #87 voraus (in v2 nur noch Bildkarte).

**Betrifft es mich?** Ja: Lohnzettel, Kinder/Enkel, Miete, die Frage „wovon lebe ich". Schwäche: Die Zahlen und das Kinderkonto sind US-amerikanisch. Für Zuschauer außerhalb der USA sinkt die Nähe in Zeile 2 und beim ersten Rat; v2 sagt das offen („If there's an American child in your family") und hält mit Brasilien, Kenia, Dänemark, der Schweiz und Norwegen dagegen.

---

## 2. Regel-Checkliste §1–§9 (je bestanden ✓ / nicht bestanden ✗)

| Nr | Regel | v1 | v2 | Eine Zeile |
|---|---|---|---|---|
| 1 | §1.1 Staunen vor Bericht | ✓ | ✓ | Auszug, Kinderkonto, Maricá, CoolIT, Kenia tragen; erst das Wunder, dann die Erklärung. |
| 2 | §1.2 Kein Bericht-Ton, Quellen ins Bild | ✗ | ✓ | v1 Zeile 1: „one simulation this year found …", „A report for Congress found …"; v2 Lohnzettel, Quellen und Daten in der Einblendung. |
| 3 | §1.3 Hoffnung, kein Doom, kein Hype | ✓ | ✓ | Jede Gefahr (Steuerbasis, Miete) bekommt im selben Abschnitt einen Ausweg. |
| 4 | §1.4 Blick nach vorn, Geschichte höchstens ein Satz | ✓ | ✓ | Norwegens Vorgeschichte ein Satz, erst nach 7 Minuten. |
| 5 | §1.5 Hauptperson „du" | ✓ | ✓ | Dein Auszug, dein Lohnzettel, dein Anteil. |
| 6 | §1.6 Keine Ich-Sätze (außer Kurs-Satz) | ✓ | ✓ | Einziger Treffer ist der Kurs-Satz. |
| 7 | §1.7/§1.7a Fairness, Lösung klar benannt und vertreten | ✓ | ✓ | „a share of what the machines earn" für alle, vier Tests, „a trade, not a taking"; keine Bösewichte. |
| 8 | §1.9a Aussagen von Promis kritisch | ✓ | ✓ | Sacks ist Einwand und wird beantwortet; Dells Geschenke: „only a rule reaches everyone". |
| 9 | §1.10 Keine Anthropic-Offenlegung im Film | ✓ | ✓ | Nur in der Beschreibung (siehe Abschnitt 11, Cowen). |
| 10 | §2.4 Kernsatz im Hook und am Schluss | ✓ | ✓ | „fill in the numbers … write the lines" bei ~0:57 und ~11:03. |
| 11 | §2.5/§2.5g Neue Aspekte, keine Wiederholung früherer Filme | ✗ | ✓ | v1: „a bill, or a share?" und „it isn't charity" (#87), „tax the land's value, not the house" (#95); v2 nur Halbsatz-Rückgriffe (Abschnitt 6). |
| 12 | §2.5b Aktuell, mit Datum; ~ nicht als harte Aussage | ✗ | ✓ | v1: sieben Zeitwörter, 70 Mio. „children have accounts", 40-Mrd.-Hochrechnung, Alaska „about a thousand"; v2 ohne Zeitwörter, ~ zugeschrieben, Daten im Bild. |
| 13 | §2.5f Personen in den Nachrichten | ✓ | ✓ | Stichprobe Websuche 12.12.: kein aktueller Skandal zu Sacks, Dell, Cowen, Stoltenberg; Hinweise in Abschnitt 11. |
| 14 | §3.1 Fragen-Kette, große Antwort im letzten Fünftel | ✓ | ✓ | v2: „In the good version, yes." ~9:14 (79 %), „The share." ~9:33 (82 %). |
| 15 | §3.2 Uhr mit Fortschritt | ✓ | ✓ | Die Zeilen des Auszugs werden nacheinander aufgedeckt. |
| 16 | §3.3 Alle 60–90 s eine neue offene Frage | ✗ | ✓ | v1 Lücken von 119, 104 und 105 s; v2 höchstens ~78 s. |
| 17 | §3.3a/§3.3b Keine Aufzählung, but/therefore, wenige Sprünge | ✗ | ✓ | v1 „First … Second … Third"; v2 jeder Weg endet mit seiner Grenze, die den nächsten begründet. |
| 18 | §3.3c Klickfrage ehrlich beantwortet | ✓ | ✓ | „In the good version, yes. Not from one giant check." |
| 19 | §3.3d Nach dem Hook erst persönlich, dann systemisch | ✗ | ✓ | v1 beginnt Zeile 1 mit Bundeseinnahmen; v2 mit dem eigenen Lohnzettel. |
| 20 | §3.5 Lösungen als 2. Akt, Zweifel gebündelt | ✓ | ✓ | Ein ehrlicher Moment pro Abschnitt (Maricá gekürzt, Cowen, Tax Foundation). |
| 21 | §3.6 Szenario markiert, hörbare Brücke, im Hook keine Sprünge | ✗ | ✗ | Der Hook springt bei ~0:29 von 2050 ins Heute (Brücke „Today" plus Einblendung), aus Hook-Variante A. Bewusste Abweichung. |
| 22 | §3.6a Utopie gekennzeichnet | ✓ | ✓ | Titel plus Einblendung „SCENARIO · 2050 · IF WE GET A.I. RIGHT", „In the good version". |
| 23 | §3.7 Keine Alltagsabläufe ohne Einsatz | ✓ | ✓ | Die Hook-Szene hat Einsatz (Lohn kleiner, Summe größer). |
| 24 | §3.8 Zwei Abo-Aufrufe mit Mission, Kurs-Satz wörtlich direkt danach | ✓ | ✓ | v2: Abo bei ~7:24 (nach Auflösung der Mietzeile) und ~11:21 (nach dem Kernsatz), Kurs-Satz ~11:22. |
| 25 | §3.9 Drei Mid-Roll-Haken | ✓ | ✓ | v2: ~2:53 / ~5:46 / ~9:02, jeweils nach echter Frage, letzter 2:38 vor Ende. |
| 26 | §3.10 Weg nach vorn, Gegenfilm angerissen | ✓ | ✓ | Drei Schritte für die nächsten 12 Monate; Gegenbild K (#87) als Bildkarte. |
| 27 | §4 0–3 s: Titelworte, Thumbnail-Motiv, These groß | ✓ | ✓ | Erste Worte „Your money in twenty fifty, if we get A.I. right", Bild = Thumbnail-Motiv „2050 PAYDAY". |
| 28 | §4 3–30 s: Szene mit Einsatz, eine Hauptfrage | ✓ | ✓ | Frage endet bei ~0:29 (Wort 67). |
| 29 | §4/§15.4 Erstes echtes Ergebnis vor 0:45 | ✗ | ✓ | v1 Kinderkonto ab 0:45,0; v2 Satzanfang ~0:40, Kinderkonto ~0:43. |
| 30 | §4 Verbote in Minute 1 | ✓ | ✓ | Eine Zahl („twenty fifty"), eine Frage, keine Rückblende, kein Zitatwechsel, kein Fahrplan (Prüfskript). |
| 31 | §4 Ohne Bild verständlich, Beispiel betrifft mich | ✓ | ✓ | „Statement", „pay stub", „line" funktionieren auch im Ohr. |
| 32 | §5.1 Fürs Ohr: höchstens 25 Wörter, ~1 Zahl pro Minute | ✗ | ✓ | v1 vier Sätze über 25 Wörter (35, 32, 30, 28), ~21 Zahlen ≈ 1,8/Min; v2 keiner, 14 ≈ 1,2/Min. |
| 33 | §5.2 Bann-Liste | ✓ | ✓ | 0 Treffer. |
| 34 | §5.3 Neuheit gezeigt, nicht behauptet | ✓ | ✓ | Mit Ort, Zahl oder Ereignis (Maricá, CoolIT, Kenia). |
| 35 | §5.4 „A.I.", keine Flüster-Tags | ✓ | ✓ | Durchgehend „A.I.", keine Regie-Tags. |
| 36 | §5.5 Länge (Auftrag 1.400–1.550) | ✓ | ✓ | v1 1.545, v2 1.533. |
| 37 | §6.1 Titel konkret eingelöst bis 1:30 | ✓ | ✓ | Kinderkonto (~0:43) und Lohnzettel (~1:10). |
| 38 | §6.2/§6.3 Mitnehm-Fakt pro Akt, Kenner-Test | ✓ | ✓ | Siehe Abschnitt 3. |
| 39 | §6.4 Zweifel dosiert, dann Urteil | ✓ | ✓ | Je Einwand ein Satz, danach Urteil („Fair worry. So …"). |
| 40 | §6.5 Rat sagt, wovor er schützt oder wobei er hilft | ✗ | ✓ | v1 „ask: a bill, or a share?" und „ask your representatives" ohne Zweck; v2 „free money in a child's name", „A full room is hard to ignore", „That's how a plan becomes a line on your statement." |
| 41 | §6.6 Staunen-Probe | ✓ | ✓ | Minute 1 zweimal, jeder Akt mindestens einmal (Abschnitt 3). |
| 42 | §6.7/§2.5h Fremden-Test | ✓ | ✓ | Alle drei Antworten tragen (Abschnitt 3). |
| 43 | §7 Clips | ✓ | ✓ | 4 Clips, 4–15 s, 6,0 %, Stoltenberg 2 Clips/19 s, Abstände ≥1:44, je mit Einordnung, ganze Sätze; `clip_check.py` GRÜN. |
| 44 | §8 Titel | ✓ | ✓ | Fest (Jakob), 37 Zeichen, KI im Titel, Utopie gekennzeichnet, der Film löst „your money" konkret ein. |
| 45 | §9 Bildtext | ✓ | ✓ | „2050 PAYDAY": zwei Wörter, allein verständlich, erstes Bild = Thumbnail-Motiv. |

**Ergebnis: v1 35/45, v2 44/45. Abweichung v2: §3.6 (ein Zeitsprung im Hook, hörbar überbrückt, bewusst aus der Hook-Wahl).** Wer ihn tilgen will, muss den Hook im Heute beginnen; das kostet den Kaltstart 2050, den die Reihe vorsieht. Empfehlung: so lassen.

---

## 3. Payoff (§6)

**Nach dem Film weiß ich, dass …** (v2, Zeit der Stelle)
1. … rund zwei Drittel dessen, was die US-Regierung einnimmt, aus Steuern auf Arbeit kommen; mein Lohnzettel bezahlt den Staat mit (~1:15).
2. … amerikanische Babys 1.000 $ im Aktienindex bekommen, wenn die Eltern das Konto abholen, und daraus bis zur Rente rund 24.000 $ werden können (~1:52–2:06).
3. … eine brasilianische Stadt über 70.000 Menschen jeden Monat Ölgeld in einer eigenen Währung zahlt (~2:58).
4. … drei US-Staaten Rechenzentren rund 4 Mrd. $ Steuern im Jahr erlassen, ohne Anteile dafür zu bekommen (~3:36).
5. … Fabrikarbeiter eines Kühlsystem-Herstellers für KI-Rechenzentren beim Verkauf im Schnitt 240.000 $ bekamen (~4:06).
6. … in Kenia Bargeld im Umfang von über 15 % der lokalen Wirtschaft die Preise nur um ein Zehntelprozent hob; nur der Boden zog an (~6:13).
7. … Norwegen erst nach Jahrzehnten Sparen rund 11.000 $ pro Einwohner aus seinem Fonds nimmt, und der Finanzminister von der anfangs unbeliebten Geduld erzählt (~7:36, kurz vor dem letzten Drittel ab ~7:47).
8. … der Anteil jetzt entschieden werden muss, solange die Öffentlichkeit noch einzahlt: jetzt ein Tausch, später eine Enteignung (~9:33–9:38, **letztes Drittel**).
9. … mehr als neun von zehn Dell-Geschenken auf Kinderkonten noch nicht abgeholt sind (~10:21, **letztes Drittel**).
10. … Gesetzentwürfe für einen öffentlichen KI-Fonds und für eine Token-Steuer, die Menschen-Jobs bezahlt, schon eingebracht sind (~10:49, **letztes Drittel**).

Das ist kein Artikel-Wissen: Punkte 2–6 und 9 sind konkret, überraschend und neu für den Kanal.

**Kenner-Test:** Wer drei Videos zu Grundeinkommen oder KI-Dividende gesehen hat, lernt neu: den Anteil der Arbeit an den Steuern, die Kinderkonten samt nicht abgeholter Dell-Milliarden, Maricás Mumbuca, die CoolIT-Auszahlung, den Boden-Effekt in Kenia, die Schweizer Rückzahlung pro Kopf, Norwegens Geduldsregel und die vier Tests für einen Bürgeranteil. Fremde Thesen sind offen zugeschrieben (Bridgewater, Cowen, Sacks, Stoltenberg, Tax Foundation). Bestanden.

**Staunen-Probe (v2):** ~0:18 die Summe ist größer als der heutige Lohn · ~0:43 ein Baby bekommt ein Stück Börse · ~2:06 aus 1.000 werden 24.000 $ · ~2:58 eine Stadt mit eigener Währung · ~4:06 240.000 $ für Fabrikarbeiter · ~6:13–6:20 Kenia: 15 % mehr Geld, 0,1 % Preise · ~6:49 Baby oder Großmutter, gleicher Betrag · ~7:55 Stoltenberg „3 % of big fund" · ~10:21 neun von zehn Geschenken nicht abgeholt. Minute 1 zweimal, jeder Akt mindestens einmal.

**Fremden-Test (§2.5h/§6.7, v2):**
- **Ein Satz:** „Wenn 2050 Maschinen fast alle Arbeit machen, kommt dein Geld auf vier Zeilen, und eine davon muss jetzt entschieden werden." Man will wissen: welche Zeilen, welche jetzt, reicht es? Trägt.
- **Selbstbild:** „Ich weiß schon heute, wovon wir leben, wenn KI die Arbeit macht, und was ich jetzt tun kann (Kinderkonto abholen, bei der Anhörung einen Anteil verlangen)." Trägt.
- **Gefühl:** Erleichterung und Hoffnung („in the good version, yes"), dazu Überraschung. Schwächste Stelle: Die Mitte hat wenig Gesichter. Bau: echte Bilder aus Maricá (Mumbuca-App, Laden) und aus der CoolIT-Halle, nicht nur Grafik.

---

## 4. Bann-Liste und Prüfskript

- **Bann-Liste** (§5.2, Textsuche): v1 0, v2 0. Zusätzlich gesucht: „imagine", „let's", „nobody", „secret", „twist", „deadline", „too late", „this year", „next year", „this summer": v2 0 Treffer (v1: „deadline" 1, „this year" 4, „next year" 1, „this summer" 1).
- **`regel_check.py` v1** (`/tmp`-Auszug des Sprechtexts): 1.545 Wörter, 0 HART, 1 Hinweis (Kurs-Satz).
- **`regel_check.py` v2** (`vo-v2.txt`): „1533 Wörter ≈ 10.6 Min · ICH-SATZ? I will share my knowledge soon. · KRITIKER 0:30–1:00 … · 1 Hinweis(e), 0 HART" (Exit 1). Kritiker-Frage „Titelversprechen bis 0:45 hörbar eingelöst?": ja, Kinderkonto ab ~0:43 (bei 145 Wörtern/Min ~0:41).
- **`clip_check.py` v2:** „4 Clips, 43.0 s von 715 s = 6.0 % · GRÜN".
- **Satzlänge v2:** 0 Sätze über 25 Wörter (v1: 4).

---

## 5. Jede Zahl gegen den Faktenzettel

| Aussage in v1 | Faktenzettel | Befund | v2 |
|---|---|---|---|
| „about two-thirds" aus Steuern auf Arbeit | Nr. 6 ✓ (RAND 31.8.2026), Korrektur 1 | richtig | unverändert, Quelle im Bild |
| „one simulation this year found … „highly vulnerable"" | Nr. 7 ✓ (RAND 25.8.2026) | richtig, aber „this year" kippt mit dem Erscheinungsdatum | „In simulations, that money is „highly vulnerable" …", Datum im Bild |
| „most evidence so far shows no A.I. effect on jobs" | Nr. 9 ✓ (CRS 18.11.2026), Korrektur 23 | richtig | „So far, most evidence shows no A.I. effect on jobs." |
| „Since this summer, nearly seventy million children have accounts like that." | Nr. 11 ~, Nr. 12 ~ („created"), Korrektur 4 | **~ als harte Aussage; irreführend:** angelegt ist nicht bespart (Geld liegt in gut 27 Mio. Konten) | „By the government's count, nearly seventy million accounts have already been set up …", im Bild „~70 million accounts created · 1 Dec 2026" |
| „U.S. citizens born from twenty twenty-five through twenty twenty-eight get a thousand dollars … if their parents claim it" | Nr. 17 ✓, Korrektur 3 | richtig, aber drei Zahlen am Stück | „American babies born now get a thousand dollars …"; Bedingungen im Bild |
| „about twenty-four thousand by retirement" | Nr. 21 ✓ (23.840 $ mit 65 bei 5 % real) | richtig, Annahme im Bild | unverändert |
| Cowen-Clip „half a percentage point" | Nr. 48 ✓, Korrektur 11, Stand 2025 | richtig | unverändert |
| Maricá: über 70.000, bedarfsgeprüft, Mumbuca, Öl-Abgaben; „list has been cut" | Nr. 52 ✓, 53 ✓/~, 56 ✓, Korrektur 13 | richtig (Kürzung Nov. 2026 ✓) | Fonds-Satz (R$ 2,1 Mrd., Nr. 54 ✓) nur noch im Bild |
| „as Washington did with Intel" | nicht im Faktenzettel #96 | Rückgriff auf #87 (dort belegt), ohne Zahl | unverändert, als Rückgriff markiert (Unsicher 8) |
| „more than forty billion dollars over ten years" | Nr. 27 ~ (Hochrechnung, eng 41 Mrd.), Korrektur 12 | **~ als harte Aussage**, knapp über der Grenze, Zehnjahres-Rechnung schwer zu hören | „about four billion dollars a year" (Nr. 22 ✓ 1,2 + Nr. 24 ~ 1,6 + Nr. 26 ✓ 1,3), im Bild mit „~" und Quellen |
| CoolIT: „hundreds of workers, mostly on the factory floor", „about two hundred forty thousand dollars", „life-changing"; „sold this year" | Nr. 50 ✓ (Fortune 29.3.2026) | richtig; „this year" kippt | „When the company was sold" |
| Bridgewater: „hundreds of billions a year by twenty thirty", Aktien für jeden Bürger, „on an equal footing to every investor" | Nr. 28 ✓, 29 ✓, Korrekturen 5, 8 | richtig als Schätzung; Satz 35 Wörter | geteilt: „estimates it could raise hundreds of billions a year within a few years. It proposes …" |
| Sacks-Zitat „accelerate the corporate-government fusion …", Rolle | Nr. 44 ✓ (X-Post 5.6.2026), Nr. 46 ~, Korrektur 10 | richtig | unverändert; Namenszeile „Former White House A.I. adviser" |
| Sanders: „half of the biggest A.I. companies" | Nr. 39 ✓, 41 ~ | richtig | unverändert |
| „the confiscation Sacks objects to" | Nr. 44 ✓ („arbitrary confiscations of wealth", nur im X-Post) | im Film nie zu hören, wirkt wie Fehlzitat | gestrichen |
| Frankreich „most of each extra euro" | Nr. 58 ✓ Stand 2006, Korrektur 14 | richtig („one French study") | unverändert, „Fack 2006" im Bild |
| Kenia: „more than fifteen percent", „a tenth of a percent", Boden „seemed to move" | Nr. 62 ✓, 63 ✓, Korrektur 15, Stand 2022 | richtig | unverändert |
| Dänemark „Homeowners there pay most of it"; „In return, what everyone's money adds to land flows back to everyone" | Nr. 68 ✓ (59,9 %), Stand 2025 | erster Satz richtig; zweiter nicht im Faktenzettel und mehrdeutig | zweiter Satz gestrichen |
| Schweiz „This year, sixty-one francs eighty", „mostly paid back" | Nr. 69 ✓ (2026), 70 ✓ (2027: 57 Fr.), 71 ~, Korrektur 17 | 2027 falsch | „About sixty francs a year."; im Bild beide Werte |
| Alaska „about a thousand dollars" | Nr. 81 ~, Korrektur 18 (2026: 1.000 + 200 = 1.200 $) | **ungenau** | ohne Zahl: „welcome, but it's not a living" |
| Norwegen: „Next year … about eleven thousand dollars per resident … to the budget"; „thirty years"; Regel „expected return" | Nr. 78 ✓/~, 80 ✓, 79 ~, Korrektur 19 | richtig; „next year" kippt | „Norway's newest budget takes about eleven thousand dollars per resident … for the state"; „decades of saving" |
| Tax Foundation „would slow its adoption" | Nr. 42 ✓ | richtig | unverändert |
| Dell: „billions", „more than nine in ten … still unclaimed" | Nr. 14 ~, Nr. 15 ✓ (CNBC 1.12.2026) | richtig, aber Stand 1.12. | Datum im Bild; Unsicher 3 |
| „Bills for a public A.I. fund and a token tax are already in Congress" | Nr. 35, 37, 39 ✓; Korrektur 5 | ab 3.1.2027 (Ende des 119. Kongresses) falsch | „have already been introduced"; Token-Steuer korrekt als „would pay for human jobs" |
| Etappen 2030 / 2035 / 2040 | Szenario | als „good version" markiert | unverändert |

Keine Zahl außerhalb des Faktenzettels (Intel ohne Zahl als Rückgriff), kein ✗-Punkt (DE 49 Mrd. €, Steyer/Khosla, OpenResearch-Erstfassung, Umfrage-Wortlaut) verwendet.

---

## 6. Überschneidungen

**Mit #87 (vo-v6):**

| #87-Element | v1 | v2 | Urteil |
|---|---|---|---|
| Alaska-Szene (1.200 $, „a floor, not a wage") | „Alaska's yearly check: about a thousand dollars. Welcome, not a living." | „Alaska's yearly oil check is welcome, but it's not a living." | ein Satz Rückgriff, ohne Zahl ✓ |
| Norwegen ~400.000 $ pro Kopf, „sends no checks" | 11.000 $ Entnahme, „to the budget, not to people" | dto., „for the state, not for people" | neue Zahl, neuer Gedanke (Geduldsregel, Clip); Halbsatz-Anklang ✓ |
| Intel-Anteil (9 → 36 Mrd. $) | Halbsatz ohne Zahl | Halbsatz ohne Zahl | ✓ |
| Eigentumslücke | nicht genutzt | nicht genutzt | ✓ |
| „a bill, or a share?" | **wörtlich** im Rat | raus („ask for a stake in return") | v1 ✗, v2 ✓ |
| „That is not charity" | „And it isn't charity." | „And a share is a return on what the public puts in." | v1 ✗, v2 ✓ |
| Trump/Sanders/Altman-Woche | nur Sanders' Plan als Kontext für Sacks | dto. | ein Satz ✓ |
| Catches („Will the government run the companies?", „enough to live on?", „early is now") | gleiche Fragen, andere Belege | Staatsfrage mit Sacks-Clip und vier Tests; „reicht es?" ist die eigene Uhr mit anderer Antwort; „early" als „trade, not a taking" | andere Antworten und Belege ✓ |
| Schritt 1 „public money in, shares back" und „The public already pays in … tax breaks for data centers" | Weg 1 plus Hochrechnung | Weg 1 als ein Satz plus neue Zahl (≈ 4 Mrd. $ pro Jahr) und Grenze; im Schluss ein Satz | gleicher Gedanke, aber Kernbotschaft der Reihe für Geld („Gegenleistung statt Geschenk", Bibel); vertretbar, für Stammzuschauer erkennbar |

**Mit anderen Filmen:**
- **#95 (vo-v2, erscheint vorher):** „land before dividend. Tax the land, not the house." → v1 fast wörtlich; v2 „So two fixes come first: let people build, and tax the value of the land, not the buildings on it." · „public money in a data center buys the public a stake" → v2 Weg 1 mit anderem Wortlaut und neuer Zahl · „When land or a data center comes before your council, show up and ask what the town keeps" → v2-Rat ähnlich (Unsicher 4, mit Ausweichsatz).
- **#89:** Hinton-Clip (gleiche Pointe) nicht genutzt; Steuern-auf-Arbeit-Gedanke hier mit RAND-Zahlen und Lohnzettel, eigener Zugang.
- **#74:** kein Dividenden-Tag, kein Taiwan, kein Südkorea; „trade, not a taking" klingt an „nothing was seized" an, ein Satz, Kanalhaltung.
- **#97:** Cowen dort als Zitatkarte (Jobs ändern sich), hier als Clip (Wachstum +0,5 Punkte), andere Aussage.
- **#99:** Norwegens NVIDIA-Anteil nicht genutzt.
- **#100 (skript-v1):** dieselbe Kenia-Studie, dort „PRICES +0.1 %" im Bild; hier für den Boden-Punkt. Abstimmen (Unsicher 5).

---

## 7. Reihen-Regeln „The Good 2050"

| Regel (Bibel/Entwurf §16) | v1 | v2 |
|---|---|---|
| Zielbild-Szene 2050 zuerst | ✓ | ✓ |
| Lösung klar benannt bis 40 % | ✓ (~2:20) | ✓ („a share of what the machines earn" ~2:16 ≈ 19 %, vier Tests ~5:18) |
| 2–4 Wege mit je Vor- und Nachteil | teils (Nachteile fehlen bei zwei Wegen) | ✓ (jeder Weg endet mit seiner Grenze) |
| Preis: wer zahlt, wer verliert | ✓ | ✓ (Anleger, teurere KI, Hausbesitzer in Dänemark, gekürzte Liste in Maricá) |
| Feste Gegenstimme ehrlich beantwortet (Pfadkarte: Tyler Cowen) | ✓ | ✓ (Cowen → „starts small: a top-up, not a living"; dazu Sacks → vier Tests) |
| Etappen 2030 / 2035 / 2040 | ✓ | ✓ |
| Nächste 12 Monate | ✓ (ohne Zweck) | ✓ (mit Zweck) |
| Szene im Globalen Süden, Menschen handeln selbst | ✓ Maricá | ✓ Maricá („The town did this itself.") |
| Zeile zur Natur | ✓ Schweiz | ✓ Schweiz |
| Was es von uns verlangt | ✓ | ✓ („Decide while the sums still look small. Share … leave the fund alone in hard years.") |
| Nie „die Maschine rettet uns" | ✓ | ✓ („A.I. will fill in the numbers. We write the lines.", „No rule writes itself.") |
| Nie „Danach ist es zu spät" | knapp („because it has a deadline") | ✓ („Ask later, and the same share would have to be taken.") |
| Nie „Wachstum kommt von selbst", „Schuld sind die Bösen" | ✓ | ✓ |
| Kernbotschaft Geld: Gegenleistung statt Geschenk, Anteil festschreiben, solange die Vielen gebraucht werden | ✓ | ✓ |
| Zuschauer-Alter ansprechen (Entwurf §16.6, nicht bindend) | – | – (nur „if you're already grown"); optional |

---

## 8. Pflichtmarken

| Marke | Regel | v1 | v2 |
|---|---|---|---|
| „subscribe" 1 | Mitte, direkt nach einer Auflösung, mit Mission, als Frage | ~7:28 nach „your share stays yours" ✓ | ~7:24, gleiche Stelle ✓ |
| „subscribe" 2 | nach dem Kernsatz, mit Mission | ~11:26 ✓ | ~11:21 ✓ |
| Kurs-Satz wörtlich, 1×, direkt nach Abo 2 | „Want to learn how films like this are made? I will share my knowledge soon. The waitlist is in the pinned comment." | ✓ (~11:36) | ✓ (~11:22–11:31) |
| Nie im Hook | – | ✓ | ✓ |
| [MID-ROLL] 1 | ≥ 2:00, nach echter Frage | ~3:03 „So where would a stream of that size come from?" | ~2:53 „So who would pay you a share of that?" |
| [MID-ROLL] 2 | 2–4 min Abstand | ~5:49 (Abstand 2:46) | ~5:46 (2:53) „So what could swallow your share before you ever spend it?" |
| [MID-ROLL] 3 | ≥ 75 s vor Ende | ~9:08 (3:19; 2:37 vor Ende) | ~9:02 (3:16; 2:38 vor Ende) „And if we never decide any of it, what does your statement say then?" |

---

## 9. Länge und Zeit (140 Wörter/Minute plus Clips)

| Abschnitt | v1 | v2 |
|---|---|---|
| 0 Hook | 0:00–1:04 | 0:00–1:02 |
| 1 Wage | 1:04–1:46 | 1:02–1:42 |
| 2 Your account | 1:46–3:03 | 1:42–2:53 |
| 3 Your share | 3:03–5:49 | 2:53–5:46 |
| 4 Minus rent | 5:49–7:28 | 5:46–7:24 |
| 5 Total | 7:28–9:08 | 7:24–9:02 |
| 6 Decide | 9:08–11:45 | 9:02–11:40 |
| Gesamt mit 15 s Schlussbild | 12:00 | 11:55 |

Clips v2: C4b ~2:31 (14 s), C4a ~5:04 (10 s), C2b ~7:55 (11 s), C2c ~9:50 (8 s). Bei ~151 Wörtern/Minute (echte Filmstimme) läuft v2 ≈ 10:52 plus Schlussbild. Unter 12 Minuten, daher 3 Haken (nicht 4).

---

## 10. Antworten auf die offenen Punkte des Texters

1. **Hook-Gewinn zu spät?** Ja, bei 140 Wörtern/Min 0:45,0. Nicht „The slice is small" kürzen (das ist die Brücke zum Kernsatz), sondern die Wendung: „But a new line already pays." → Kinderkonto ab ~0:43.
2. **Maricá:** „The town did this itself" passt (kommunales Programm, die Stadt handelt). „The list has been cut before" ist durch die Kürzung vom Nov. 2026 gedeckt (✓, Folha do Leste), nicht nur durch die 20.000 (~). Bleibt.
3. **„Denmark taxes land":** bleibt (grundskyld ✓). Der Folgesatz „In return …" ist gestrichen.
4. **„the confiscation Sacks objects to":** gestrichen; das Wort fällt nur im X-Post, nicht im Clip.
5. **„more than forty billion":** ersetzt durch die heutige Jahressumme „about four billion dollars a year" (eng gerechnet 4,1 Mrd. $, keine Hochrechnung).
6. **„trade, not a taking":** bleibt, ein Satz. Es ist die Kernbotschaft des Geld-Films in der Bibel („Gegenleistung statt Geschenk").
7. **Hinton weggelassen:** richtig (#89 K4, gleiche Pointe).

---

## 11. Was v2 ändert, und was offen bleibt

**Geändert** (Liste mit Zitaten in `skript-v2.md`, Abschnitt „Änderungen gegenüber v1"): Hook-Wendung gestrafft · Zeile 1 vom Lohnzettel aus, Quellen ins Bild, neue Frage · Zeile 2 ohne Jahrgangs-Kette und ohne „second stream" · Zeile 3 als Kette mit Grenzen statt Aufzählung, Jahressumme statt Hochrechnung, Bridgewater-Satz geteilt · Zeile 4 mit neuer Frage, Bodenzeile in eigenen Worten (#95), Schweiz ohne Jahreszahl · Zeile 5 Alaska ohne Zahl, Norwegen ohne „next year" · Zeile 6 ohne „deadline", ohne ungehörte Sacks-Zuschreibung, ohne #87-Wortlaut, Rat mit Zweck, „introduced" statt „in Congress", Kernsatz ohne „this year". Alle Fragen, Haken und Pflichtmarken stehen an der alten Stelle.

**Offen / Restrisiken:**
1. Clips C4a, C2b, C2c aus Maschinentranskripten: Wortlaut und In/Out im Video ±10 s prüfen.
2. ~-Werte im Text: 70 Mio. Konten (im Sprechtext der Regierung zugeschrieben), Virginia 1,6 Mrd. $, Norwegens Regel, „mostly paid back", Dell-Summe.
3. Erscheinungsdatum: Dell-Quote ist Stand 1.12.2026 (Datum im Bild), bei spätem Termin neu prüfen.
4. #95 hat einen ähnlichen Anhörungs-Rat; v2 behält ihn, weil er die große Antwort dieses Films umsetzt. Ausweichsatz in `skript-v2.md`, Unsicher 4.
5. #100 und #96 nutzen dieselbe Kenia-Studie; der spätere Film kürzt.
6. §2.5f/§1.9a, Stichprobe Websuche 12.12.2026 (kein aktueller Skandal gefunden, aber drei Hinweise, alle nicht im Faktenzettel): Sacks stand Ende Nov. 2025 wegen Interessenkonflikten in der Kritik (NYT-Recherche zu seinen vielen KI-Beteiligungen; [Gizmodo](https://gizmodo.com/silicon-valley-ghouls-melt-down-over-report-on-david-sacks-business-conflicts-2000694009), [Ground News](https://ground.news/article/trumps-ai-and-crypto-czar-faces-ethics-scrutiny)); falls der Faktenzettel das bestätigt, könnte die Namenszeile sein Interesse nennen. **Tyler Cowen sitzt laut Websuche seit April 2025 im Economic Advisory Council von Anthropic** ([Wikiwand](https://www.wikiwand.com/en/articles/Tyler_Cowen)) → in der Beschreibung offenlegen (Bibel: Filme mit Anthropic-Bezug). Stoltenberg wurde 2025 für den Umgang mit den Ethik-Regeln des Ölfonds kritisiert ([Ground News](https://ground.news/article/stoltenberg-accused-of-undermining-norways-oil-funds-ethics-norways-news-in-english-wwwnewsinenglishno)); geringes Risiko, weil der Clip nur die Ausgaberegel betrifft. Zu Michael Dell nichts Skandalöses gefunden ([Wikipedia](https://en.wikipedia.org/wiki/Michael_Dell)).
7. Name „Trump Account" nur klein im Bild; im Bau entscheiden, ob er im Sprechtext fällt.
8. Laufzeit bei 140 Wörtern/Min 11:55 inklusive Schlussbild, knapp unter der 12-Minuten-Grenze für einen vierten Haken; bei echter Stimme ~11:07. Bleibt bei 3 Haken.
