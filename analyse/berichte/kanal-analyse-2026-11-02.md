# Kanal-Analyse The Good Takeoff (Stand 2.11.2026, 08:30 UTC)

Quellen: YouTube Analytics API (Daten bis 30.10., Analytics hinkt ~2 Tage), YouTube Data API (Live-Aufrufe), Jakobs Studio-Screenshot vom 2.11. 09:25, frühere Analysen (ausstiegsstellen-2026-10-28.md, kommentare-auswertung-2026-10-27.md, film-01-auswertung-2026-10-22.md). Rohdaten: `kanal-analyse-2026-11-02/api-rohdaten.json`.

**Was die API nicht liefert:** Impressionen und Klickrate (CTR) pro Video, Endscreen-Klicks. Die gibt es nur in Studio. Ohne sie bleibt die wichtigste Frage („Lag es am Klick oder am Zuschauen?“) teilweise eine begründete Vermutung. Siehe „Was ich noch brauche“ am Ende.

## Kurz gesagt

1. **Der Kanal lebt fast nur von der Startseite.** 84 % aller Aufrufe kommen aus „Browse“ (Startseite/Abo-Feed), 8 % aus „Vorgeschlagen“, gut 1 % aus der Suche. Jeder Film bekommt von YouTube einen Test auf der Startseite. Wird er geklickt, explodiert er für 2–4 Tage, dann ist er fast tot. Ein Film ist also im Kern **eine Wette auf den Klick in den ersten 24–48 Stunden**.
2. **Gewinner und Verlierer trennt die Verpackung, nicht das Zuschauen.** Die Bindung ist bei allen Filmen ähnlich (0:30 bei 63–76 %, Ø 25–42 %). Der Film mit der *besten* Bindung (Grow Forever, 63 % bei 1:00) hat am wenigsten Aufrufe. Der Unterschied von 1.000 zu 23.000 Aufrufen entsteht fast sicher beim Klick (Thema + Titel + Thumbnail).
3. **Das Muster der Gewinner:** Ein großes Ereignis, das *gerade mit der KI selbst passiert*, im Präsens behauptet: „AI Progress Is Going Vertical“, „The Arrival of Superintelligence“ (Thumbnail „THE TAKEOFF HAS STARTED“), „How to Survive the Singularity“ („THE SINGULARITY HAS BEGUN“), „Superintelligence Is Getting a Body“, „The AI Bubble Could Pop“. **Das Muster der Verlierer:** Wirtschafts- und Gesellschaftsmodelle oder sanfte Fragen: „You Should Own a Piece of AI“, „Can Superintelligence Grow Forever?“, „The Rise of AI-Native Companies“.
4. **Aber: Genau die Lösungsfilme machen am meisten Fans.** Pro 1.000 Aufrufe holen Grow Forever (10 Abos, 21 Likes), Own a Piece (8,5 / 23) und Work (6,8 / 22) die meisten Abos und Likes. Conscious (0,8 Abos) und Smarter (1,0) bekommen Aufrufe, aber fast keine Abos. Das Publikum liebt die Lösungen, klickt aber nicht auf sie. **Konsequenz: Lösungen in eine Ereignis-Verpackung stecken**, statt Lösungsfilme als Lösung zu verpacken.
5. **Die neue Stimme startet gut, ist aber noch nicht messbar.** The AI Bubble (5.421 Aufrufe nach ~44 h) und Keys (2.619 nach ~17 h) liegen im oberen Drittel der Startgeschwindigkeit. Bindungskurven gibt es erst ab ~3.–4.11. Erst dann ist ein ehrlicher Vergleich George ↔ neue Stimme möglich.
6. **Shorts bringen nichts für den Kanal** (2.032 Aufrufe, 1 Abo insgesamt). Die Pause war richtig.
7. **Der Kanal flacht ab:** Spitzen am 22.10. (11.310 Aufrufe/Tag) und 26.10. (17.964), seit 28.10. nur noch ~3.400–4.700/Tag. Grund: Nach dem Singularity-Treffer kamen zwei Filme, die nicht gezündet haben (AI-Native, Smarter), und alte Filme laufen nach 4–5 Tagen aus. Mit Bubble und Keys zieht es gerade wieder an.

## 1. Die Zahlen pro Film

Aufrufe = Live-Zähler (Data API, 2.11.). Alles andere aus Analytics bis 30.10. (bei Body, Bubble, Keys also unvollständig bzw. leer).

| # | Film | Start | Aufrufe live | Ø Dauer | Ø % | 0:30 | 1:00 | Ende | Abos/1k | Likes/1k | Startseite |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | The Arrival of Superintelligence | 19.10. | 16.629 | 4:18 | 36 % | 75 % | 53 % | 22 % | 5,9 | 11 | 86 % |
| 2 | You Should Own a Piece of AI | 20.10. | 711 | 3:40 | 42 % | 69 % | 51 % | 34 % | 8,5 | 23 | 70 % |
| 3 | AI Progress Is Going Vertical | 21.10. | 24.469 | 4:34 | 38 % | 70 % | 53 % | 21 % | 7,3 | 15 | 89 % |
| 4 | 1,000,000 Geniuses… | 22.10. | 4.258 | 3:55 | 37 % | 67 % | 54 % | 23 % | 8,8 | 18 | 78 % |
| 5 | You Don't Have to Work Anymore | 23.10. | 5.879 | 3:31 | 37 % | 74 % | 56 % | 23 % | 6,8 | 22 | 86 % |
| 6 | AI Isn't Conscious. That's the Problem. | 24.10. | 4.741 | 3:12 | 30 % | 63 % | 51 % | 18 % | **0,8** | 7 | 94 % |
| 7 | Can Superintelligence Grow Forever? | 25.10. | 907 | 4:42 | 39 % | 70 % | **63 %** | 21 % | **10,1** | 21 | 63 % |
| 8 | How to Survive the Singularity | 26.10. | 10.197 | 4:04 | 33 % | **76 %** | 54 % | 15 % | 5,1 | 14 | 85 % |
| 9 | The Rise of AI-Native Companies | 27.10. | 997 | 3:19 | 32 % | 69 % | 48 % | 19 % | 7,2 | 19 | 79 % |
| 10 | How Superintelligence Will Make You Smarter | 28.10. | 2.055 | 2:47 | **25 %** | 67 % | **43 %** | 13 % | **1,0** | 12 | 93 % |
| 11 | Superintelligence Is Getting a Body | 29.10. | 5.760 | 3:13 | 29 % | 72 % | 49 % | 17 % | 4,2 | 11 | 93 % |
| 13 | The AI Bubble Could Pop. Superintelligence Won't Stop. | 31.10. | 5.421 | – | – | – | – | – | – | – | – |
| 14 | The Keys to Superintelligence | 1.11. | 2.619 | – | – | – | – | – | – | – | – |

(„0:30/1:00/Ende“ = Anteil der Zuschauer, die an dieser Stelle noch dabei sind, nur organisch. Nummern 10–14 nach Ablage-Ordnern.)

**Startgeschwindigkeit (Aufrufe am Starttag + Folgetag):** Singularity 9.154, Vertical 6.491, Body 3.555, Work 3.328, Conscious 1.896, Smarter 1.849, AI-Native 946, Geniuses 651, Grow Forever 599, Arrival 18 (zündete erst am 3. Tag), Own a Piece 9. Bubble liegt live bei ~5.400 nach 44 h, Keys bei ~2.600 nach 17 h.

**Verlauf:** Typisch ist ein Ausschlag von 2–4 Tagen, dann Absturz unter 10 %. Ausnahmen: Arrival und Vertical bekamen nach 5–7 Tagen eine zweite Welle (26.10., als Singularity lief: Zuschauer von Singularity wurden zu den alten Filmen weitergeschickt).

## 2. Ebene für Ebene

### Themenwahl — größter Hebel

| Spur | Filme | Ø Aufrufe | Abos/1k |
|---|---|---|---|
| **Ereignis „KI passiert gerade“** (Fortschritt, Ankunft, Singularität, Körper, Blase) | Vertical, Arrival, Singularity, Body, Bubble | ~12.500 | 4–7 |
| **„Was heißt das für dich?“** (Arbeit, klüger, Bewusstsein) | Work, Smarter, Conscious, Geniuses | ~4.200 | 1–9 (sehr gemischt) |
| **System/Wirtschaft als Lösung** | Own a Piece, Grow Forever, AI-Native | ~870 | 7–10 |

- Das Publikum (85 % Männer, Kern 35–64 Jahre, 14 % über 65, 43 % USA, **34 % schauen am Fernseher**) klickt auf „Etwas Großes passiert gerade mit der KI“. Es klickt nicht auf Begriffe aus Wirtschaft oder Politik.
- Conscious und Smarter wurden breit gezeigt (93–94 % Startseite), aber die Zuschauer haben nicht abonniert und weniger lange geschaut. Diese Themen locken ein Publikum an, das nicht zum Kanal passt. Das ist nicht schlimm, bringt aber kein Wachstum.
- Die Kommentare sagen dasselbe: Die meistgestellte Frage ist „Wer kontrolliert das, wo ist der Haken?“ Deshalb ist **Keys** (Wer hält die Schlüssel?) richtig gewählt, und die Startzahlen bestätigen das.

**Empfehlung:** Jeder Film steht auf einer Ereignis-Säule („Superintelligenz tut gerade X / kommt / ist schneller als gedacht“), und die Lösung ist der zweite Akt. Also nicht „Can Superintelligence Grow Forever?“, sondern z. B. „Superintelligence Will Hit a Wall“. Nicht „You Should Own a Piece of AI“, sondern „AI Giants Just Promised to Share. Here's the Catch.“

### Titel

- **Gewinner-Titel** behaupten etwas im Präsens oder Perfekt und haben „Superintelligence/AI/Singularity“ vorne: *Is Going Vertical*, *Is Getting a Body*, *Could Pop*. Kurz, ein Claim, kein Fachwort.
- **Verlierer-Titel** sind Fragen ohne Spannung („Can … Grow Forever?“), Business-Begriffe („AI-Native Companies“) oder Ratschläge („You Should …“).
- „How Superintelligence Will Make You Smarter“ wurde zwar gezeigt, versprach aber einen Ratgeber. Die Zuschauer stiegen früh aus (43 % bei 1:00, schlechtester Wert), weil der Film etwas anderes erzählte.
- Suche spielt kaum eine Rolle (876 Aufrufe gesamt). Die Suchwörter, die doch kommen: „ai progress“ (135), „singularity“ (57+21+17), „emad mostaque“, „robert pape“. **Titel also für den Feed schreiben, nicht für SEO.**

**Regel:** Claim im Präsens + großes Wort am Anfang + ein überraschender Dreh. Keine reinen Fragen, kein Wirtschaftsvokabular, keine Ratgeber-Form, wenn der Film keine Anleitung ist.

### Thumbnails

- Alle Thumbnails sehen sich sehr ähnlich: Nachtblau, goldenes Licht oder Mond, cremeweiße Schrift oben links. Das ist gut für den Wiedererkennungswert, aber im Feed wirken die Filme dadurch wie ein und derselbe. Wer einen schon gesehen hat, scrollt beim nächsten leichter weiter.
- Der einzige Ausreißer mit **Figur** (Body: gelbe Gestalt + „WHO OWNS THE ROBOTS?“) hat aus dem Stand stark gestartet, obwohl das Thema eher speziell ist.
- Die besten Thumbnail-Texte sind Ereignis-Sätze: „THE TAKEOFF HAS STARTED“, „THE SINGULARITY HAS BEGUN“, „AI PROGRESS IS GOING VERTICAL“. Schwächer sind Fragen und Wiederholungen des Titels: „CAN IT GROW FOREVER?“, „AI-NATIVE COMPANIES ARE RISING“.
- 34 % der Aufrufe laufen am Fernseher und 45 % am Handy: Text muss mit 3–4 Wörtern auf Briefmarkengröße lesbar sein.

**Empfehlung:** Den Stil behalten, aber pro Film **ein klares, unterscheidbares Motiv** (eine Figur, ein Objekt) und eine Farbabweichung (z. B. Rot/Orange für Warnung, Grün für Lösung). Thumbnail-Text = eine zusätzliche Behauptung, nicht der Titel noch einmal. Test & Compare weiter immer mit 3 Varianten nutzen (misst Wiedergabezeit-Anteil, nicht nur CTR).

### Hook und Off-Text

- Bei 0:30 liegen alle Filme zwischen 63 und 76 %, das ist ordentlich. Das neue Ziel aus der Ausstiegsanalyse (>75 % bei 0:30, >60 % bei 1:00) hat bisher nur Grow Forever bei 1:00 erreicht.
- Die teuerste Stelle bleibt 0:35–0:50 (Vorschau-Satz, Biografie, Bedingung). Singularity war bei 0:30 am stärksten (76 %), verlor dann aber genau beim Fahrplan-Satz. Die Regeln vom 28.10. gelten seit Bubble und Keys. **Ob sie wirken, sehen wir ab 3.–4.11. an deren Kurven.**
- Die Mitte verliert bei allen gleichmäßig (~1 % pro 20 s). Ab der Hälfte sind nur noch 22–41 % da, das Ende sehen 13–23 %. Meta-Ansagen („Path one“, „Let's imagine it's 2035“) kosten jeweils ~4 %.
- Die „relative Bindung“ (YouTube-Vergleich mit ähnlich langen Videos) liegt im Schnitt bei 0,44–0,64, also um den Durchschnitt. Kein Film fällt klar heraus, am schwächsten sind Body (0,44) und Singularity (0,45).

**Empfehlung:** Nach dem Hook alle 60–90 s eine neue offene Frage oder Wendung setzen („Aber es gibt ein Problem, das kaum jemand sieht…“), damit die Mitte nicht abflacht. Szenario-Teile per Einblendung markieren, nicht ansagen. Schluss knapp halten, den letzten Satz direkt vor das Endbild setzen.

### Sprecherstimme

- Mit George (bis Body): Kritik in ~7 von 80 Kommentaren, zweimal „Ich bin raus“. In der Kurve gibt es keinen messbaren Knick in den ersten 10 Sekunden (0:01 meist ~90 %). Die Stimme kostet also eher Vertrauen und Abos als Klicks.
- Neue Stimme (ab Bubble): Startgeschwindigkeit im oberen Drittel, 12 bzw. 5 Kommentare. Noch keine Bindungsdaten.

**Empfehlung:** Am 4.11. Bubble, Keys und Free Time bei 0:10/0:30/1:00 gegen die George-Filme legen, außerdem die Kommentare nach „AI voice“ durchsuchen. Bis dahin die neue Stimme beibehalten. Langfristig bleibt die eigene geklonte Stimme mit einem Ich-Satz der stärkste Hebel gegen „AI slop“.

### Visuelle Animation

- Aus den Daten lässt sich kein Animations-Effekt herauslesen. Die Filme mit dem stärksten Bild-Feedback (Body, Bubble 8/10) haben keine bessere Bindung als ältere. Die Bindung hängt am Text, und die Ausstiegsstellen fallen immer auf Sätze, nicht auf Bilder.
- Am Fernseher (34 %) wirkt ruhige, großflächige Animation gut, kleine Schrift dagegen nicht.

**Empfehlung:** Den Bildstandard halten, aber keine zusätzlichen Kosten für max-Polish ausgeben. Jedes zusätzliche Budget bringt bei Titel/Thumbnail/Hook mehr. Das Thumbnail-Motiv in den ersten 30 s zeigen (Regel bleibt).

### Länge

- 8:50 bis 12:20 Minuten, gemessen ~4 Min. Wiedergabe pro Aufruf. Zwischen Länge und Erfolg gibt es keinen Zusammenhang: Die längsten Filme (Vertical, Singularity, Arrival mit 12 Min.) sind die Gewinner, aber nur wegen ihres Themas.
- Für die Monetarisierung zählt die Wiedergabezeit, deshalb sind 10–12 Min. bei gleicher Bindung besser als 8.

**Empfehlung:** 10–12 Minuten beibehalten. Kürzen nur dort, wo die Kurve eine Stelle zeigt.

## 3. Weitere Hebel

| Hebel | Befund | Empfehlung |
|---|---|---|
| **Upload-Frequenz** | Täglich 1 Film seit 19.10. Jeder Film lebt 2–4 Tage, alte Filme bekommen Schübe, wenn ein neuer Treffer läuft (26.10.). Flops bremsen den Kanal-Schwung sichtbar (28.–30.10.). | Lieber 4–5 starke Filme pro Woche als 7 mit 2 schwachen. Thema vor dem Bau gegen die Ereignis-Regel prüfen. |
| **Nach einem Treffer nachlegen** | Nach Vertical (Fortschritt) kamen Geniuses, Work, Conscious; nach Singularity kamen AI-Native und Smarter. Keiner davon bediente dieselbe Neugier. | Innerhalb von 1–2 Tagen nach einem Treffer einen Film in derselben Spur (Versors-Lehre). Beispiel: nach Bubble „Is AI Hitting a Wall?“. |
| **Veröffentlichungszeit** | 17:00 Wien (= 11/12 Uhr US-Ostküste) passt zu 43 % USA. Bubble um 13:00 Wien am Samstag lief ebenfalls gut. | Beibehalten, kein Hebel. |
| **Abonnenten** | Abonnierte Zuschauer machen nur **2,4 %** der Aufrufe aus (1.813), Glocke 80 Aufrufe. Der Kanal hat noch keine Stammzuschauer. | Normal bei 550 Abos. Den Abo-Satz zur Mission im Film beibehalten. Community-Posts (sobald freigeschaltet) zum Ankündigen nutzen. |
| **Endscreens/Playlists** | Endscreen bringt 189 Aufrufe, Playlist 331, Vorgeschlagen 8 %. Bei „Vorgeschlagen“ landen wir vor allem neben eigenen Filmen (Arrival 265, Vertical 249). | Eine Playlist „Start here“ mit den 5 Ereignis-Filmen anlegen und in jeden Endscreen als linke Kachel setzen statt „Für Zuschauer am besten geeignet“. |
| **Shorts** | 2.032 Aufrufe, 1 Abo. Keine Wirkung. | Pausiert lassen. Wenn wieder: nur Ereignis-Momente aus Filmen mit direktem Link. |
| **Beschreibung/SEO** | Suche ~1 %. Externe Quellen minimal (WhatsApp 19, Google 13). | Kein Aufwand hineinstecken. Die ersten 2 Zeilen der Beschreibung als Feed-Teaser schreiben. |
| **Kommentare** | 0 beantwortet (Stand 27.10.). Keys und Bubble haben je 5–12 frische Kommentare. | In den ersten 24 h 3–5 Kommentare beantworten, vor allem die „Wo ist der Haken?“-Fragen. Das kostet wenig und ist ein echtes Signal an YouTube. |
| **Test & Compare** | Läuft bei mehreren Filmen. | Weiter immer 3 Varianten. Die Gewinner aus Studio notieren, damit die Thumbnail-Lehren auf Daten stehen. |
| **Serien/Verknüpfung** | Jeder Film steht für sich. | Wiederkehrende Klammer im Titel testen, z. B. Ereignis + „…Here's What Happens Next“, und im Film auf den Vorgänger verweisen („In the last film we saw…“). |

## 4. Was wir bei den nächsten Filmen anders machen

1. **Themen-Filter vor jedem Gerüst:** Kann man es als „Superintelligenz tut/wird gerade X“ formulieren? Wenn nicht, wird es ein Kapitel in einem anderen Film und kein eigener Film. Wirtschafts- und Systemthemen (Miteigentum, Genossenschaft, Wachstumsgrenzen) als **zweiten Akt** eines Ereignis-Films bringen.
2. **Titel-Formel:** großes Wort vorne + Claim im Präsens + Dreh („The AI Bubble Could Pop. Superintelligence Won't Stop.“ ist das Muster). Keine Ratgeber-Titel, keine reinen Fragen.
3. **Thumbnail:** ein eigenes Motiv pro Film (gern mit Figur), eine Farbabweichung pro Film, 3–4 Wörter Ereignis-Satz, der den Titel ergänzt.
4. **Hook:** Regeln vom 28.10. bleiben. Neu dazu: alle 60–90 s eine frische offene Frage in der Mitte.
5. **Treffer nachlegen:** Läuft ein Film in den ersten 24 h über 5.000, in 1–2 Tagen einen zweiten aus derselben Spur bringen.
6. **Weniger, dafür stärker:** Einen Film, der den Themen-Filter nicht besteht, lieber weglassen als hochladen.
7. **Messen statt raten:** Am 4.11. Bubble/Keys/Free Time auswerten (Stimme + Hook-Regeln). Danach einmal pro Woche diese Tabelle neu (das Skript liegt bereit).

## 5. Was ich noch brauche

- **Impressionen + CTR pro Film** aus Studio (Analytics → Erweiterter Modus → Spalten „Impressionen“ und „Klickrate der Impressionen“, Zeitraum „Seit Veröffentlichung“). Damit lässt sich belegen, ob die Flops am Klick scheitern (meine Vermutung) oder am kleinen Test, den YouTube ihnen gegeben hat.
- Optional: Test-&-Compare-Ergebnisse der Filme, bei denen er abgeschlossen ist.

## Nachtrag 2.11. 09:40: Engaged Views (Studio-Screenshot)

Anteil „Engaged Views“ an allen Aufrufen (= Zuschauer, die wirklich dranbleiben): Singularity 60 %, Own a Piece 58 %, Arrival 57 %, Work 57 %, AI-Native 54 %, Vertical 53 %, Grow Forever 53 %, Geniuses 47 %, Body 36 %, Bubble 35 %, Smarter 33 %, **Conscious 23 %**. Bestätigt: Conscious und Smarter wurden einem unpassenden Publikum gezeigt. Bubble/Body niedrig → am 4.11. mit Bindungskurven prüfen (Stimme oder Publikum?). Impressionen/CTR weiter offen (Spalten über ⊕ → Reichweite).

## Nachtrag 2.11. 09:45: Impressionen + Thumbnail-CTR (Studio, gesamte Laufzeit)

| Film | Impressionen | CTR |
|---|---|---|
| AI Progress Is Going Vertical | 103.176 | **7,7 %** |
| The Arrival of Superintelligence | 85.018 | 6,5 % |
| How to Survive the Singularity | 54.640 | 6,6 % |
| You Don't Have to Work Anymore | 32.344 | 5,9 % |
| Superintelligence Is Getting a Body | 21.715 | 5,9 % |
| 1,000,000 Geniuses… | 20.719 | 6,1 % |
| AI Isn't Conscious. That's the Problem. | 19.844 | **3,6 %** |
| The AI Bubble Could Pop… (2 Tage) | 17.269 | 4,8 % |
| How Superintelligence Will Make You Smarter | 9.002 | 4,9 % |
| Can Superintelligence Grow Forever? | 5.793 | 5,0 % |
| The Rise of AI-Native Companies | 5.141 | 5,7 % |
| You Should Own a Piece of AI | 3.674 | 4,6 % |
| **Kanal gesamt** | 380.519 | 6,4 % |

**Was das zeigt:**
1. **Klick-These bestätigt.** Alle drei großen Filme haben eine CTR von 6,5 % oder mehr, und YouTube hat ihnen 55.000–103.000 Impressionen gegeben. Die Filme mit 4,6–5,0 % CTR (Own a Piece, Grow Forever, Smarter) bekamen nur einen kleinen Test (4.000–9.000 Impressionen) und wurden dann nicht weiter gezeigt. Etwa ab 6 % erweitert YouTube die Reichweite, unter 5 % bleibt es beim Test.
2. **AI-Native ist ein Sonderfall:** 5,7 % CTR, aber nur 5.141 Impressionen. Die Erstzuschauer wurden geklickt, aber YouTube hat trotzdem nicht erweitert. Wahrscheinlich war das Thema für die Testgruppe zu speziell (Business), sodass Wiedergabedauer pro Impression zu niedrig blieb.
3. **Conscious hat die schwächste Verpackung:** breiter Test mit 20.000 Impressionen, aber nur 3,6 % CTR. Dazu kommen 23 % Engaged Views und 0,8 Abos/1k. Das Thumbnail „IS ANYONE IN THERE?“ ist eine Rätsel-Frage ohne Ereignis, also genau das Muster, das auch bei Versors floppte.
4. **Die CTR sinkt über die Zeit:** Die ersten Filme hatten 6,1–7,7 %, die Filme ab dem 24.10. nur 3,6–5,9 %. Mögliche Gründe sind schwächere Themen und Thumbnails, die sich alle zu ähnlich sehen (Ermüdung bei wiederkehrenden Zuschauern). Bubble mit 4,8 % nach 2 Tagen ist ein Warnsignal, Test & Compare mit B/C genau beobachten.
5. **Zielwert für neue Filme: CTR ≥ 6 % in den ersten 24 h.** Liegt ein Film nach 24 h darunter, sofort eine Test-&-Compare-Variante mit stärkerem Ereignis-Satz bzw. anderem Motiv nachschieben.

## Nachtrag 4.11.: Neue Stimme gegen George (Bindung, API-Stand bis 3.11.)

| Film | Stimme | 0:10 | 0:30 | 1:00 | 3:00 |
|---|---|---|---|---|---|
| Bubble | neu | 88 % | 65 % | 50 % | 36 % |
| Keys | neu | 88 % | 66 % | 54 % | 38 % |
| Vertical | George | 92 % | 70 % | 53 % | 45 % |
| Singularity | George | 91 % | 76 % | 54 % | 44 % |
| Arrival | George | 92 % | 75 % | 53 % | 41 % |
| Work Anymore | George | 89 % | 74 % | 56 % | 42 % |
| Body | George | 89 % | 70 % | 48 % | 33 % |
| Conscious | George | 88 % | 63 % | 51 % | 35 % |
| Dumber | George | 88 % | 67 % | 44 % | 30 % |

Free Time: noch keine Bindungsdaten (Analytics hinkt 2 Tage).

Befund: Die neue Stimme liegt im unteren Bereich der George-Filme (0:30 65–66 % vs. George 63–76 %, Median ~70 %), bei 1:00 gleichauf. Kein messbarer Vorteil, aber auch kein klarer Nachteil; nur 2 Filme und Thema/Hook vermischen sich mit der Stimme. Die neuen Hook-Regeln vom 28.10. zeigen bei 0:30 keinen Gewinn.
Kommentare: 1 Stimmen-Kommentar zur neuen Stimme („Why does your AI narrators accent change?“, Bubble). Bei George 2 negative („fake british accent“, Singularity; „not listening to fake voice“, Arrival).
Empfehlung: Stimme bei Free Time + nächsten 2 Filmen erneut messen; auf gleichbleibenden Akzent achten (Regie-Tags/Stabilität).
