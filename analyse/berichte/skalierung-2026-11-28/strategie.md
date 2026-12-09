# Wie The Good Takeoff massiv wächst (Strategie, 28.11.2026)

Datenstand: YouTube Analytics API bis 26.11.2026, 36 lange Filme mit Daten, dazu die Analysen vom 2.11. bis 28.11.

## 1. Die Antwort in 5 Sätzen

Der beste Ansatz ist weder mehr Analytics noch mehr Konkurrenzanalyse, sondern eine **Treffer-Schleife**: Die 30 Sendeplätze im Monat werden wie ein Portfolio gesteuert, und zwar nach Themenfamilien, die nachweislich Treffer liefern. Der Grund ist die Verteilung: 4 Filme bringen 53 % aller Aufrufe und 12 Filme 85 %, also entscheidet die Zahl und Größe der Treffer, nicht die Qualität des Durchschnittsfilms. Analytics und Konkurrenz sind dabei nur Messfühler: Analytics sagt nach 48 Stunden, ob ein Film ein Treffer ist, und die Konkurrenz liefert Themen für den einen Versuchsplatz pro Woche. Die Schleife selbst besteht aus drei Entscheidungen: welches Thema einen Platz bekommt, was nach 48 Stunden passiert und welche Familie nächste Woche mehr Plätze bekommt. Dazu kommen drei Hebel: die erste Minute und die Filmlänge, Tonspuren in anderen Sprachen für Treffer und feste Verkettung der Filme einer Familie.

## 2. Was die Daten wirklich sagen

1. **Der Kanal ist ein Treffer-Geschäft.** 790.000 Aufrufe gesamt, davon 53 % aus 4 Filmen (Singularity Friday 125k, Won't Grow Old 123k, 2037 92k, Jobs in This Order 80k). Die 20 schwächsten Filme zusammen bringen unter 10 %.
2. **Die Themenfamilie erklärt fast alles.** Seit 6.11. haben Filme mit persönlichem Einsatz (Geld, Job, Altern, dein Alltag in einem Jahr) im Median 48.000 Aufrufe, alle anderen (Wissenschaft, Firmen-Nachrichten, Europa) 5.300. Das ist Faktor 9. Bindung, Likes und Abos je 1.000 unterscheiden sich dagegen kaum.
3. **Das Treffer-Tor wirkt schon.** Vor dem 6.11. war 1 von 15 Filmen ein Treffer (Woche 1 mit mindestens 2.500 Aufrufen pro Tag), vom 6. bis 24.11. waren es 10 von 19. Die Trefferquote ist also nicht mehr das Hauptproblem.
4. **Die Treffer werden kleiner.** Alle 4 großen Treffer (über 50.000 in Woche 1) erschienen zwischen 8. und 13.11. Seitdem war der größte 44.000 (Superhuman, 18.11.), danach 22.000 bis 28.000. Der Kanal fiel von 59.000 Aufrufen am 12.11. auf 27.400 pro Tag (20. bis 26.11.).
5. **Die Grundlast ist kleiner und wackliger als gedacht.** Streng gezählt (nur Tage, an denen ein Film älter als 7 Tage ist) liegt der Katalog bei 11.100 pro Tag, am 26.11. bei 9.400. Die 15.800 aus der Grundlast-Analyse enthalten noch Tage aus Woche 1. „Not Allowed to Use“ lag an Tag 7 bei 215 Aufrufen und der Elon-Film fiel in zwei Tagen von 5.074 auf 185 Startseiten-Aufrufe. Wirklich tragen nur 2037 (2.500), Won't Grow Old (1.900), Capitalism (1.300), Jobs (1.200) und noch Superhuman (1.500, fallend).
6. **Alte Treffer laufen in Wellen, und neue Treffer stoßen sie an.** Als der Meta-Film am 23.11. 21.700 Aufrufe holte, stiegen am selben und nächsten Tag der Elon-Film von 2.100 auf 5.100 und Won't Grow Old von 1.200 auf 2.300. Capitalism startete seine zweite Welle am 11.11. mitten in der Treffer-Serie. Der Katalog ist also kein Selbstläufer, er hängt am Takt neuer Treffer. Das sind bisher nur zwei Ereignisse, also eine starke Vermutung.
7. **Unter den Treffern halten die mit längerer Sehdauer.** Capitalism (41 % gesehen) und 2037 (40 %) liegen nach 2 bis 3 Wochen noch bei rund der Hälfte ihres Woche-1-Niveaus, Won't Grow Old (34 %) und Jobs (35 %) bei 12 bis 19 %. Das sind nur 4 Filme, aber es passt dazu, dass die Startseite Sehzeit pro Einblendung belohnt. Die Lücke zwischen 0:30 und 1:00 (im Median 15 Prozentpunkte Verlust) ist seit Film 1 offen.
8. **Der Kanal hat kein Stammpublikum.** 93 % der Aufrufe kommen von Nicht-Abonnenten, „Vorgeschlagen“ liefert 1 bis 2 %, Suche 1 %. Abonnenten schauen aber länger (300 Sekunden gegen 233). Jeder Film fängt also fast bei null an, und die Filme reichen einander keine Zuschauer weiter.

## 3. Optionen im Vergleich

Der Effekt ist eine Schätzung auf Basis von heute rund 820.000 Aufrufen pro Monat.

| Hebel | Erwarteter Effekt pro Monat | Aufwand | Sicherheit |
|---|---|---|---|
| **Treffer-Schleife: Plätze nach Themenfamilie, Treffer nachlegen** (Kern) | +300.000 bis +600.000 | gering, nur Planung | mittel bis hoch |
| Erste Minute reparieren, dazu Test mit 15 bis 20 Minuten Länge | +100.000 bis +300.000 | mittel | mittel bis niedrig |
| Tonspuren Spanisch, Deutsch, Portugiesisch für Treffer (Werkzeug `tools/dub` gibt es, rund 0,80 $ je Sprache) | +80.000 bis +200.000 | gering | niedrig, noch nie gemessen |
| Familien verketten (Endscreen, Reihen-Playlist, angepinnter Verweis) | +30.000 bis +80.000 | gering | mittel |
| Verpackung nach 24 Stunden tauschen (Regel steht, lief nie) | +40.000 bis +80.000 | gering | mittel |
| Remakes von Nischen-Ausreißern | unklar, Test läuft bis 8.12. mit 10 Filmen | schon gebaut | offen |
| Zwei Filme pro Tag | 0 bis +40 %, nur mit genug Familien-Themen | hoch | niedrig |
| Mehr Analytics-Auswertung | kein direkter Effekt | mittel | hoch |
| Konkurrenzanalyse als Routine | indirekt, füllt den Versuchsplatz | gering (300 API-Einheiten) | mittel |
| Katalog über Suche (Evergreen) | +1 bis +3 % | mittel | hoch, Suche ist 1 % |
| Alte Flops neu verpacken | unter +2 % | gering | hoch, am 2.11. ohne Wirkung probiert |
| Shorts als Zubringer | nahe null (2.000 Aufrufe brachten 1 Abo) | mittel | hoch |
| Kollaborationen | nahe null für einen Kanal ohne Gesicht | hoch | mittel |
| Zweite Kanäle | null für diesen Kanal, bindet Aufmerksamkeit | sehr hoch | hoch |

Meine Wahl: die Treffer-Schleife als Kern, dazu erste Minute und Länge, Tonspuren und Verkettung. Alles andere bleibt liegen, bis der Kanal 1,5 Millionen im Monat stabil hält.

## 4. Das empfohlene System

**Grundsatz:** Jeder Sendeplatz ist eine Wette. Die Wette wird vorher einer Familie zugeordnet, nach 48 Stunden ausgewertet, und das Ergebnis verschiebt die Plätze der nächsten Woche.

**Familien und Punktestand.** Eine Tabelle im Repo (`kanalanalyse/familien.json`) führt jede Familie mit den letzten 3 Filmen. Startstand aus den Daten:

- Körper und Lebenszeit: Won't Grow Old 123k
- Dein Alltag in einem Jahr: 2037 92k, Superhuman 48k, 5 Years 12k
- Job: Jobs in This Order 80k, Gates 12k an Tag 1
- Geld: Capitalism 48k, Elon 33k, Altman 23k
- Person mit Ansage plus Du-Thema: Meta 28k, Not Allowed 24k
- Schwach: Wissenschaft und Natur (2,5k bis 10k), Firmen-Nachrichten (1k bis 5,5k), Europa (3k)

**Plätze pro Woche (7 Filme).** 5 Plätze für die vier starken Familien, höchstens 2 pro Familie und immer mit neuer Frage. 1 Platz für Person mit Ansage. 1 Versuchsplatz für ein neues Thema, das bei einem kleinen fremden Kanal in den letzten 30 Tagen über 100.000 geholt hat. Reine Nachrichten nur noch, wenn sie ein Datum und einen Du-Bezug haben. Sie zählen nur für Woche 1, weil sie nicht halten.

**Messpunkte und Entscheidungen im autonomen Ablauf:**

| Wann | Messung | Schwelle | Folge |
|---|---|---|---|
| vor dem Bau | Familie und Marktcheck | keine starke Familie und kein fremder Ausreißer | Thema bekommt keinen Platz |
| 24 Stunden | Aufrufe, Klickrate aus Studio | unter 2.000 Aufrufe und Klickrate unter 6 % | Thumbnail-Variante tauschen (bestehende Regel, jetzt als Pflichtschritt im Release-Check) |
| 48 Stunden | Summe der ersten 2 Analytics-Tage | ab 10.000 | „Treffer“: Nachlege-Film derselben Familie in den nächsten beweglichen Platz (Ziel 7 bis 10 Tage), Tonspuren in 3 Sprachen bauen, Endscreens der letzten 5 Filme auf diesen Film stellen |
| 48 Stunden | wie oben | unter 3.000 | „Flop“: Strich für die Familie |
| Tag 7 | Aufrufe Woche 1 | ab 17.500 Treffer, ab 50.000 großer Treffer | Punktestand der Familie neu rechnen. Zwei Flops in Folge: Familie pausiert 3 Wochen. Großer Treffer: Familie bekommt in der Folgewoche 2 Plätze |
| Tag 14 und 21 | Aufrufe pro Tag, streng nach Alter gezählt | ab 1.000 pro Tag | „Halter“: bleibt Endscreen-Ziel der Familie |
| jeden Montag | Wochenanalyse | Kanal gesamt, Katalog streng, Treffer je Familie | Platzverteilung der Woche steht in einem Satz im Projekt-Chat |

Die 10.000-Schwelle nach 48 Stunden hätte 9 der 10 Treffer seit 6.11. erkannt (nur Capitalism kam später).

**Zwei bewegliche Plätze.** Heute sind die Plätze bis 8.12. belegt, eine Reaktion dauert also 10 Tage. Zwei Plätze pro Woche bleiben deshalb bis 3 Tage vorher offen, damit ein Nachlege-Film hineinpasst.

**Hebel 1: erste Minute und Länge.** Das Prüfskript `regel_check.py` prüft nur Bannwörter. Es bekommt eine harte Prüfung für 0:30 bis 1:00 (keine Rückblende, kein Quellenwechsel, Versprechen bis 0:45 eingelöst). Ziel: Halt bei 1:00 mindestens 60 %. Dazu zwei Filme mit 15 bis 20 Minuten in den Familien Alltag und Geld, weil der Fernseher 48 % der Sehzeit bringt.

**Hebel 2: Tonspuren.** Nur für Treffer und Halter, weil dort jede Sprache sofort auf Startseiten-Reichweite trifft. Deutschland, Brasilien und Polen schauen schon heute auf Englisch mit (zusammen 8 %).

**Hebel 3: Verkettung.** Jede Familie bekommt eine Playlist und einen festen Satz am Filmende, der auf den stärksten Film der Familie zeigt. Ziel: „Vorgeschlagen“ und Endscreen von 2 % auf 8 % der Aufrufe.

## 5. Die nächsten 14 Tage

1. **Familien-Tabelle anlegen** und alle 36 Filme sowie die geplanten Filme bis 8.12. einordnen (1 Stunde).
2. **Die Remake-Staffel als Familientest lesen.** Life in 2050 (30.11.) gegen 2037, Won't Die (5.12.) gegen Won't Grow Old, Worst Case (3.12.) als zweiter Alltagsfilm. Wenn zwei davon nach 48 Stunden über 10.000 liegen, ist „Familie nachlegen“ belegt und die 3-Wochen-Sperre fällt für starke Familien.
3. **Plätze ab 9.12. nach dem Schlüssel 5, 1, 1 vergeben.** Job Apocalypse (#81) vorziehen. #82, #83 und #85 nur bauen, wenn Titel und Hook einen Du-Bezug bekommen.
4. **48-Stunden-Check als geplanten Schritt** in den Release-Check aufnehmen, mit den Schwellen oben und Meldung im Projekt-Chat.
5. **Tonspuren Spanisch, Deutsch, Portugiesisch** für 2037, Won't Grow Old und Jobs in This Order hochladen und 14 Tage messen.
6. **Die 0:30-bis-1:00-Prüfung ins Prüfskript** einbauen und auf alle noch nicht gerenderten Filme anwenden.
7. **Einen 18-Minuten-Film** in der Familie Alltag oder Geld für die Woche ab 9.12. einplanen.

## 6. Was wir noch nicht wissen und wie wir es messen

- **Einblendungen und Klickrate pro Film und Tag.** Die API liefert sie nicht (Abfrage am 28.11. erneut abgelehnt). Lösung: einmal pro Woche den Export aus Studio im erweiterten Modus über Chrome ziehen. Erst damit sieht man, ob kleinere Treffer an weniger Einblendungen oder an weniger Klicks liegen.
- **Ob Nachlegen funktioniert oder sich selbst frisst.** Messung über die drei Familien-Paare aus Schritt 2 bis 8.12.
- **Ob neue Treffer den Katalog wirklich anschieben.** Bei jedem Film über 10.000 in 48 Stunden die Katalog-Aufrufe der zwei Tage davor und danach vergleichen. Nach 6 Treffern ist das klar.
- **Wie lange Halter halten.** Es gibt nur 5 Wochen Daten. Die Tag-14- und Tag-21-Messung beantwortet das bis Mitte Januar.
- **Wirkung von Länge und Tonspuren.** Je ein sauberer Test in den nächsten 14 Tagen, Vergleich mit dem Familien-Median. Bei den Tonspuren zeigt Studio die Aufrufe je Sprache.
- **Warum nur ein kleiner Teil der Aufrufe Werbung zeigt.** In Studio prüfen, ob Mid-Rolls in allen Filmen gesetzt sind und wie hoch der Anteil kurzer Aufrufe ist. (Umsatzzahlen bewusst nicht im öffentlichen Repo.)
- **Ob die Zahl guter Themen reicht.** Für 5 Familienplätze pro Woche braucht es rund 20 neue Fragen im Monat. Ein Themen-Speicher je Familie mit mindestens 10 geprüften Fragen zeigt, wo die Grenze liegt. Erst wenn er voll ist, lohnt der Test mit zwei Filmen pro Tag.
