# Kritik der Tiefenanalyse vom 9.12.2026

Unabhängige Prüfung von `synthese.md` und `merkmale-codierung.csv` gegen `master.csv`, `tc.txt`, `api2.json` und die Thumbnails. Alles selbst in Python nachgerechnet (Rangtest, Permutationstest mit 20.000 Ziehungen, Tests ohne den größten Film, Tests auf Ebene von Themenfamilien).

## Gesamturteil

Die Zahlen sind fast alle richtig abgeschrieben und gerechnet. Die Schwächen liegen in der Deutung:

1. **Ein Befund trägt wirklich: das Thema.** „Gesamtbild/Zeitplan“ hält jeden Test, den ich angelegt habe.
2. **Zeitanker im Bild, Zeitangabe im Titel und Gesamtbild sind weitgehend ein Merkmal.** Dahinter stehen 6 Themenfamilien, nicht 9 Filme. Der behauptete saubere Beleg aus Test & Compare ist deutlich dünner als dargestellt.
3. **„Klickrate erklärt 72 %“ ist als Beschreibung richtig, als Ursache nicht belegt.** Klickrate und Reichweite sind beide Folge derselben Anziehungskraft von Thema und Verpackung.
4. **Die Abbruchkriterien der Änderungen 1 und 3 funktionieren nicht.** Sie lösen auch ohne jeden Effekt häufig aus oder können den erwarteten Effekt gar nicht messen.

## 1. Stimmen die Zahlen?

Nachgerechnet und bestätigt: alle Rang-Korrelationen aus Abschnitt 1 (0,99 / 0,86 / 0,70 / 0,50 / 0,45 / 0,01 / 0,11), die 72 % (genau 72,5 % bei 43 Filmen, 73,3 % bei 49), die Klickraten-Stufen, die Drei-Gruppen-Tabelle, die Phasen-Mediane der Bindung, die Bereichs-Tabelle und fast alle Merkmal-Mediane.

Abweichungen:

| Stelle | Synthese | Nachgerechnet |
|---|---|---|
| B5 Verneinung | 7 Filme, 1.056 gegen 4.180, p = 0,002 | In der CSV sind nur 5 Filme markiert (1.243 gegen 3.864, p = 0,03). Die 7 ergeben sich erst mit #11 und #7, die in der CSV auf 0 stehen. Text und Tabelle widersprechen sich. |
| Änderung 1, Ausgangswert | 11 von 26 Filmen ab 6.11. mit ≥ 10.000 | 13 von 33 (alle ab 6.11.) oder 11 von 27 (nur volle 7 Tage). 26 gibt es nicht. |
| „Reichweite ist nicht mitgekommen“ | Median blieb bei 5.000–6.000 | Stimmt nur von November auf Dezember (5.295 → 5.944, und 6 der 8 Dezember-Filme sind unvollständig). Von Oktober auf November stieg der Median von 1.344 auf 5.295. |
| B1 im Test & Compare | Jahr vorn in 6 von 6 Tests, +9,5 Punkte | Nicht nachvollziehbar, siehe Abschnitt 2. |
| Th5 Wiederholung | 6 Fälle | CSV hat 7 (mit #79, dessen Welle noch fehlt). Kleinigkeit. |
| Zweite Welle | 32 Filme, 12 mit Welle | Bestätigt (33 Filme, bei #76 fehlt der Wert). |

Nicht nachprüfbar mit den Dateien im Ordner: S3 (33 von 36 Knicke, Zeitpunkte der Abo-Aufrufe fehlen für die meisten Filme), S6, H5 und die Kommentar-Anteile im Missions-Befund.

## 2. Kausalitäts-Fallen

**Klickrate.** Aufrufe sind rechnerisch Impressionen mal Klickrate. Die Klickrate schwankt um den Faktor 4 (2,1 bis 8,8 %), die Reichweite um den Faktor 400. Die Reichweite kommt also fast ganz aus den Impressionen (98 % der Unterschiede), und die Klickrate hängt mit den Impressionen zusammen (0,79). Drei Dinge sprechen dagegen, das als „Verpackung verursacht Reichweite“ zu lesen:

- Schon der erste Tag sagt die Tage 2 bis 7 fast vollständig voraus (Rang-Korrelation 0,91, 33 Filme ab 29.10.). Die Lifetime-Klickrate hängt mit Tag 1 mit 0,81 zusammen. Die Entscheidung fällt also früh, bei einem Publikum, das Kanal und Thema schon kennt.
- Mit Thema und Zeitanker im Modell bleibt von beiden nichts übrig, sobald die Klickrate dazukommt. Die Klickrate ist die Messung der Themenwirkung, kein zweiter Hebel daneben.
- Das Alter der Filme verzerrt die Klickrate kaum (Zusammenhang −0,12). Ohne die 8 Filme mit spät getauschtem Thumbnail sinkt der Wert leicht (69 % statt 72 %).

Die Stufen-Tabelle bleibt nützlich als Frühwarnung: unter 5 % kein Treffer, ab 7 % nur Treffer.

**„Bindung trennt Treffer und Flops nicht.“** Nur eingeschränkt haltbar. Die Bindung schwankt bei uns kaum (Ø gesehen: Streuung 4,7 Punkte), und Treffer erreichen kältere Zuschauer, was ihre Bindung drückt (#22: 66.000 Reichweite, 31 % gesehen). Richtig ist: In unserem Bereich von 27 bis 48 % unterscheidet die Bindung nicht. Falsch wäre: Bindung ist egal.

**Zeitanker, Titel-Zeit, Gesamtbild: ein Merkmal?** Weitgehend ja.

- Bild-Zeitanker und Titel-Zeit decken sich fast (Zusammenhang 0,79; 7 von 10 Filmen haben beides).
- 6 der 9 Zeitanker-Filme sind zugleich Gesamtbild-Filme.
- Die 9 Zeitanker-Filme sind 6 Themenfamilien: Leben im Jahr X (#23, #74, #79), Altern (#20, #73), Singularität am Freitag (#22), nächstes Jahr (#31), 5 Jahre (#49), Krebs 2036 (#54). 4 Familien sind Treffer, 2 nicht.
- Alle 9 liegen nach dem 6.11. Im Oktober gab es keinen einzigen.
- Trennversuch: Gesamtbild **ohne** Zeit schlägt den Rest ohne Zeit klar (7.846 gegen 1.983, 7 gegen 32 Filme, p = 0,003). Zeit **innerhalb** Gesamtbild: 21.994 gegen 7.846 (6 gegen 7, p = 0,07). Zeit **außerhalb** Gesamtbild ab 6.11.: 8.849 gegen 3.646 (4 Filme, p = 0,25), und das sind die zwei Altern-Filme plus zwei Flops.
- Titel-Zeit hat neben dem Bild-Zeitanker keinen eigenen Beitrag (im gemeinsamen Modell sogar negativ).

**Test & Compare als Beleg für das Jahr im Bild.** Ich komme auf 7 Tests mit Jahr gegen kein Jahr, nicht auf „6 von 6“:

| Test | Titel gleich? | Jahr-Variante gegen Rest | Sauber? |
|---|---|---|---|
| #22 FRIDAY | ja | +5,9 | ja |
| #73 BY 2032? | ja | +1,2, läuft noch, Gleichstand an der Spitze | ja |
| #16 100 YEARS IN 10 | ja | +17,6 (2 Varianten) | ja, aber Frist statt Jahr |
| #49 5 YEARS | nein | +0,5, kein Sieger | nein |
| #31 2027 | nein | +14,2 | nein, Titel wechselt mit |
| #79 2050 | nein | +15,7 | nein, Titel wechselt mit |
| #76 CLASS OF 2044 | nein | über dem Schnitt, aber verliert gegen den Sieger | nein |

Bei #74 und #23 tragen alle drei Varianten das Jahr, sie sagen dazu nichts. Sauber sind also 3 Tests, alle mit dem Jahr vorn oder gleichauf, im Mittel etwa +8 (ohne #16: +3,5). Das ist ein Hinweis, kein Beleg. Außerdem misst Test & Compare den Anteil an der Wiedergabezeit unter Leuten, die das Bild ohnehin gezeigt bekommen, nicht die Reichweite.

## 3. Zeiteffekte

| Störgröße | Verzerrt sie? |
|---|---|
| Kanalgröße (vor/nach 6.11.) | Ja, stark: Faktor 2,7 bei gleichem Merkmal. Trifft alle Merkmale, die fast nur alt oder nur neu vorkommen: Verneinung im Bild (5 von 7 alt), Einzel-Technik (5 von 9 alt), Inhaltsangabe (7 von 7 alt), Zitat vor 0:30 (4 von 5 alt), Zeitanker (9 von 9 neu). |
| Heiße Phase 8.–18.11. | 6 der 14 Treffer fallen in 11 Tage. Zeitanker und Gesamtbild halten aber auch ab 17.11. allein (p = 0,006 und 0,005). |
| Monetarisierung ab 17.11. | Kein erkennbarer Bruch bei den Hauptmerkmalen. |
| Co-Views ab 16.11. | Trifft Aufrufe, nicht engaged views. Für die Reichweite unkritisch. Erklärt aber einen Teil der sinkenden Abo-Rate je 1.000 Aufrufe (betrifft H1 und Änderung 3). |
| Neu-Uploads #70, #71, #74, #76, #78, #79 | 3 der 6 sind Treffer, darunter der größte. Ohne alle sechs halten Zeitanker (18.612 gegen 2.247, p = 0,001) und Gesamtbild (9.374 gegen 2.089, p = 0,002). Der Abstand bei Gesamtbild schrumpft von 12.397 auf 9.374. |
| Unvollständige Tage ab 3.12. | Kaum: Mit nur vollen 7 Tagen (43 Filme) und mit einem einheitlichen 3-Tage-Fenster bleiben alle Hauptbefunde (Zeitanker p = 0,001, Gesamtbild p = 0,0002). |
| Steigende Bindung über die Zeit | Ja, verzerrt die Skript-Merkmale. Du-Szene ist ein neueres Stilmittel (Zusammenhang mit Datum 0,38). |

## 4. Viele Merkmale, wenige Treffer

27 codierte Merkmale geprüft. Spalten: Rangtest alle 49, Permutationstest innerhalb der Phase (vor/nach 6.11.), nur ab 6.11., ohne den größten Film mit dem Merkmal, Themenfamilien statt Filme.

| Merkmal | alle | in Phase | ab 6.11. | ohne größten | Familien | Urteil |
|---|---|---|---|---|---|---|
| Gesamtbild-Thema | 0,0001 | < 0,0001 | 0,004 | 0,0003 | 0,003 | **hält**, auch nach Korrektur für 27 Versuche |
| Zeitanker im Bild | 0,0003 | 0,0007 | 0,003 | 0,0004 | 0,002 | hält als Zusammenhang, auch ohne #74, #22 und #20 (p = 0,007) |
| Ankunft im Bild | 0,01 | 0,003 | 0,04 | 0,04 | 0,007 (3 Familien) | hält knapp |
| Titel-Zeit | 0,005 | 0,03 | 0,04 | 0,02 | 0,02 | kein eigenes Merkmal neben Zeitanker |
| Bewohnte Szene | 0,003 | 0,01 | 0,02 | 0,01 | 0,01 (4 Familien) | fällt wegen Codierung, siehe 5 |
| Einzel-Technik | 0,004 | 0,01 | 0,09 | 0,001 | 0,06 | abschwächen |
| Verneinung im Bild | 0,03 | 0,08 | (2 Filme) | 0,03 | – | abschwächen |
| Du/Wir im Bild | 0,01 | 0,003 | 0,004 | 0,005 | – | zu Unrecht verworfen? siehe unten |
| Höchstens 3 Wörter (live) | 0,11 | 0,20 | 0,16 | 0,18 | – | zwischen Filmen kein Effekt |
| alle übrigen | > 0,1 | | | | | kein Effekt |

Nach Korrektur für alle 27 Versuche bleiben über die ganze Zeit Gesamtbild, Zeitanker, Ziffer, Szene und Titel-Zeit unter 1 %, dazu Einzel-Technik (3,5 %) und Inhaltsangabe (1 %, reiner Alterseffekt). Innerhalb der Phase bleiben Gesamtbild, Zeitanker, Ankunft und Du/Wir im Bild.

Auffällig: „Du/Wir im Bild“ (7 Filme, 1.243 gegen 4.004) ist rechnerisch so robust wie Ankunft, wurde aber verworfen, weil Test & Compare keinen Effekt zeigt. Bei B1 wurde umgekehrt argumentiert. Das Urteil selbst ist vertretbar (Themen-Effekt), die Maßstäbe waren aber ungleich.

## 5. Nachcodierung

Zufallsstichprobe von 10 Filmen (#1, #10, #13, #21, #29, #41, #66, #71, #73, #74), 16 Merkmale aus Bild und Titel je Film, anhand der Thumbnails und Titel neu codiert. Einschränkung: Ich kannte die Codierung des Analysten bereits.

- Übereinstimmung: 158 von 160 Einträgen (99 %). Die 2 Abweichungen betreffen beide „Bewohnte Szene“ (#1 und #66 zeigen eine Stadt mit erleuchteten Fenstern unter der Figur, codiert als 0).
- Gezielte Prüfung der strittigen Fälle: #79 ist als Szene codiert (dunkle Straße, eine Figur, ein Turm), #1, #3 und #25 mit detailreicher Stadt nicht. Die Definition „bewohnter Ort“ ist nicht trennscharf. Codiert man streng nach „mindestens zwei Menschen“, bleiben #74, #20, #23, #55, #68, also 3 Treffer aus 2 Familien und 2 Nicht-Treffer.
- #20 „AGING STOPS HERE“ zählt als Zeitanker wegen kleiner Jahreszahlen 1950–2010 unter den Figuren. Das sind vergangene Jahre und kein Datum für den Zuschauer. Die Definition wurde erkennbar um diesen Treffer herum formuliert. Ohne #20 hält der Zeitanker trotzdem (8 Filme, p = 0,0004).

Die Codierung ist also verlässlich, außer bei B4.

## 6. Urteil je Befund

### Abschnitt 1

| Befund | Urteil | Begründung, korrigierte Zahl |
|---|---|---|
| Klickrate erklärt 72 % | **abschwächen** | Zahl stimmt. Formulierung: „Die Klickrate zeigt früh an, ob ein Film trägt.“ Keine Ursache. |
| Klickraten-Stufen | **hält** | Als Frühwarnung. |
| Bindung trennt nicht | **abschwächen** | Gilt nur im engen Bereich, den wir haben. |
| Inhalt besser, Reichweite nicht mitgekommen | **abschwächen** | Gilt nur November → Dezember, Dezember unvollständig. |
| Flops scheitern an Verpackung und Thema, nicht am Film | **abschwächen** | Belegt ist das Thema. Für die Verpackung allein fehlt der Beleg. |
| Treffer brauchen die zweite Welle | **abschwächen** | Tag 1 sagt die Tage 2–7 mit 0,91 voraus. Treffer starten hoch **und** wachsen. |

### Merkmale

| Befund | Urteil | Begründung, korrigierte Zahl |
|---|---|---|
| B1 Zeitanker „belegt“ | **abschwächen** auf „wahrscheinlich“ | Zusammenhang robust, aber 6 Familien, alle nach 6.11., großteils Thema. Im Test nur 3 saubere Fälle. |
| B2 Ankunft | **hält** als „wahrscheinlich“ | 6 Filme, 3 Familien, alles Gesamtbild-Filme. Eher Themen- als Bildmerkmal. |
| B3 Höchstens 3 Wörter | **hält** im Test | 16 von 20 bestätigt, Vorzeichentest p = 0,01 (nicht 0,001). Zwischen Filmen kein Effekt. |
| B4 Bewohnte Szene | **streichen** | Nicht trennscharf codierbar, 2 Familien. |
| B5 Verneinung | **abschwächen** auf „Vermutung“ | Zahl widersprüchlich (5 oder 7), 5 von 7 Filmen aus der kleinen Kanalphase. Test-Hinweis bleibt (in 4 von 8 Tests deutlich hinten), dort wechselt aber oft der Titel mit. |
| B6 Detail statt Folge | **bleibt Vermutung** | Liste nachträglich gebildet, sagt der Analyst selbst. |
| T1 Titel-Zeit | **streichen** als eigenes Merkmal | Deckt sich mit B1, kein eigener Beitrag. |
| T2 Personenname: Boden, niedrige Decke | **abschwächen** auf „Vermutung“ | Welle 0,23 gegen 0,99 bestätigt (6 gegen 20, p = 0,02), aber alle 6 Filme liegen zwischen 15. und 29.11. |
| T3, T4 | **bleiben Vermutung** | T4 von Hand beurteilt. |
| Th1 Gesamtbild „belegt“ | **hält** | Stärkster Befund. Ohne die drei Jahr-X-Filme: 9.374 gegen 2.114 (p = 0,001). |
| Th2 Einzel-Technik „belegt“ | **abschwächen** auf „wahrscheinlich“ | Ab 6.11. nur 4 Filme (2.444 gegen 8.124, p = 0,09). |
| Th3 Bereich | **abschwächen** | „Leben/Gesundheit“ sind 3 Filme aus 2 Familien, einer davon Flop. Keine Kategorie-Aussage. |
| Th4 Tonfall | **hält** | Kein Unterschied (p = 0,48). „Hoffnung ist kein Nachteil“ ist korrekt vorsichtig. |
| Th5 Wiederholung | **bleibt Vermutung** | p = 0,12. |
| Kombination Gesamtbild + Zeit | **abschwächen** | 21.994 bei 6 Filmen aus 4 Familien, innerhalb Gesamtbild p = 0,07. |
| S1 Du-Szene | **abschwächen** auf „Vermutung“ | Mit Datum im Modell bleibt +1,1 Punkte (p = 0,26). Innerhalb November kein Unterschied. |
| S2 Im Bild bleiben | **hält** als „wahrscheinlich“ | Übersteht die Zeitkorrektur: −3,8 Punkte Verlust (p = 0,003), Halt bei 1:00 +5,1. Aber nachträglich von Hand codiert. |
| S3 Abo-Aufruf in der Mitte | **hält** als klein | Nicht nachprüfbar; der Teilbericht findet 8 von 11. Fällt oft mit Kapitelwechsel zusammen. |
| S4, S5 | **streichen** | Reine Alterseffekte. |
| S6 Lösungsteil | **nicht geprüft** | Nur 16 Filme. |

### Hypothesen H1–H8

H2, H4, H7 und H8 wie in der Synthese. H3 und H6 bleiben offen. H1 „widerlegt“ ist zu hart: Die Abo-Rate je 1.000 Aufrufe ist wegen der Co-Views über den 16.11. hinweg nicht vergleichbar, also „nicht belegt“. H5 nicht nachgeprüft.

## 7. Bereinigte Merkmal-Liste

**Hält:**
1. **Thema Gesamtbild/Zeitplan** (Wann kommt es, wie sieht die Welt danach aus): 12.397 gegen 2.114, 13 Filme, 7 Familien.
2. **Klickrate als Frühanzeige:** unter 5 % kein Treffer, ab 7 % nur Treffer. Tag 1 sagt die Woche voraus.
3. **Höchstens 3 Wörter im Bild:** 16 von 20 Tests, etwa +6 Punkte Anteil. Wirkung auf die Reichweite unbekannt.
4. **Nach dem Hook im Bild bleiben:** rund 4 Punkte weniger Verlust zwischen 0:30 und 1:00.
5. **Abo-Aufruf in der Mitte kostet Zuschauer:** klein, etwa 1 Punkt.

**Wahrscheinlich, nicht getrennt belegt:**
6. Jahr oder Datum im Bild (6 Familien, 3 saubere Tests).
7. Ankunfts-Aussage im Bild (3 Familien).
8. Einzel-Technik als Thema zieht nicht (ab 6.11. nur 4 Filme).

**Vermutung:** Verneinung im Bild schadet, Detail statt Folge schadet, Personen-Titel ohne zweite Welle, Wiederholung bremst die Welle.

**Gestrichen:** Bewohnte Szene, Titel-Zeit als eigenes Merkmal, Du-Szene, Inhaltsangabe, Zitat vor 0:30, Bereich Leben/Gesundheit als Kategorie.

## 8. Die drei Änderungen

### Änderung 1 (Verpackungs-Regel) – so nicht

- Sie bündelt fünf Regeln. Am Ende weiß niemand, welche gewirkt hat.
- Eine Jahreszahl im Bild verlangt ein Jahres-Thema. Die Regel ändert also heimlich den Themen-Mix und überschneidet sich mit Änderung 2.
- Ausgangswert falsch (11 von 27, nicht 11 von 26).
- Abbruch „weniger als 4 von 8 Treffer“: Bei der heutigen Trefferquote von 41 % tritt das **ohne jede Verschlechterung in 58 % der Fälle** ein. Selbst bei einer echten Verbesserung auf 60 % noch in 17 %.
- Abbruch „Klickrate nicht über 5,8 %“: Die Klickrate streut zwischen Filmen um 1,4 Punkte. Der Median aus 8 Filmen schwankt zufällig um rund ±0,6. Ein Abstand von 0,4 ist nicht messbar. Außerdem wird eine 48-Stunden-Klickrate mit einem Lifetime-Ausgangswert verglichen.

**Besser, gleich einfach:** Die Frage im Test & Compare klären, wo der Zufall ausgeschaltet ist. Bei jedem Film, dessen Thema ein Datum hergibt: gleicher Titel, gleiches Motiv, drei Bildtexte, die sich nur in einem Punkt unterscheiden (mit Jahr gegen ohne Jahr). Höchstens 3 Wörter und keine Verneinung gelten ab sofort als Standard für alle Varianten.
- Messgröße: Anteil der Jahr-Variante minus Mittel der anderen.
- Entscheidung nach 8 Tests: Liegt die Jahr-Variante in mindestens 7 von 8 vorn, wird das Jahr Pflicht, wo es passt. Bei 4 oder weniger von 8 wird die Regel gestrichen. Dazwischen weitere 4 Tests.

### Änderung 2 (Themen-Mix) – behalten, kleiner und mit Vergleichsgruppe

- Vom stärksten Befund gedeckt.
- 4 von 7 ist zu viel: Bisher 13 Gesamtbild-Filme in 7 Wochen, das wären 16 im Monat. Die Fortsetzungen blieben alle unter dem Original (#79 unter #74, #73 unter #20, #49 unter #31).
- „Leben/Gesundheit“ aus der Quote nehmen (2 Familien).
- „Höchstens 1 Personen-Titel“ und „3 Wochen Abstand“ sind Vermutungen. Als Faustregel in Ordnung, nicht als Befund ausgeben.

**Vorschlag:** 3 von 7 Filmen Gesamtbild/Zeitplan, jeder mit eigener neuer Frage und keine direkte Fortsetzung. Kein Einzel-Technik-Film ohne Folge für den Zuschauer.
- Messgröße: Median der Reichweite der Gesamtbild-Filme gegen die übrigen Filme **derselben Wochen**. So fällt das Kanalwachstum heraus. Heute Faktor 5,9.
- Abbruch nach 12 Gesamtbild-Filmen (4 Wochen): wenn ihr Median unter 8.000 fällt **oder** der Abstand zu den übrigen Filmen unter Faktor 2 sinkt. Falscher Alarm des ersten Kriteriums bei unveränderter Lage: rund 12 % (grob geschätzt).

### Änderung 3 (Abo-Aufruf und Lösungsteil) – trennen

- Der Lösungsteil wird in allen zehn Filmen vorgezogen, es gibt keine Vergleichsgruppe. Der Halt bei 75 % steigt ohnehin (30 % → 34 % im Dezember). Das Rücknahme-Kriterium „unter 30 %“ greift praktisch nie.
- Abo-Aufruf im Wechsel, 5 gegen 5: erwarteter Effekt 1 Punkt, Streuung des Halts bei 75 % zwischen Filmen 4,5 Punkte. Mit 10 Filmen nicht messbar.
- Abo-Rate: Streuung 2,0 je 1.000, dazu fallender Trend. Die Grenze 2,2 ist gegen den Dezemberwert 2,7 reines Rauschen.

**Vorschlag:** Abo-Aufruf aus der Mitte in allen Filmen streichen. Gemessen wird dort, wo es geht, also im Film selbst: der Knick an der bisherigen Stelle (heute Median +1,0 Punkt). Kontrolle der Abo-Rate über 4 Wochen gegen die 4 Wochen davor, zurück nur bei einem Rückgang um mehr als ein Drittel. Den früheren Lösungsteil als eigenen Versuch danach, im Wechsel (jeder zweite Film), gemessen am Halt bei 75 %.

### Zusätzlich, ohne Aufwand: Messung reparieren

Zu jedem Film nach 24 und 48 Stunden Klickrate, Impressionen und engaged views aus dem Studio notieren. Die zentrale Zahl der ganzen Analyse ist die Lifetime-Klickrate, und genau die ist unsauber. Weil Tag 1 die Woche mit 0,91 vorhersagt, ist nach 24 Stunden praktisch klar, ob ein Film trägt. Das ist die schnellste Rückmeldung für jede der drei Änderungen.

## 9. Was diese Prüfung nicht geleistet hat

- S3, S6, H5 und die Kommentar-Zahlen nicht nachgerechnet.
- Die Nachcodierung war nicht blind.
- Die Themenfamilien habe ich selbst gebildet (17 Filme in 7 Familien, der Rest einzeln). Eine andere Einteilung verschiebt die Familien-Tests leicht.
- Zu den Neu-Uploads liegt nicht vor, wie lange die Altversionen online waren. Ich habe nur geprüft, ob die Befunde ohne sie halten.
