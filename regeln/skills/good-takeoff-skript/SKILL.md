---
name: "good-takeoff-skript"
description: "Skript (englischer Sprechtext) für jeden The-Good-Takeoff-Film schreiben, kritisieren und prüfen: unabhängiger Texter mit schlankem Brief, Zuschauer-Kritiker, danach Regel-Prüfung. Immer benutzen, sobald ein Skript, ein Hook oder eine Überarbeitung entsteht."
---

# Skript für The Good Takeoff

Dieser Skill ist der einzige Weg zu einem Skript. Er gilt für jeden Film, auch im Autonom-Modus, für Hooks und für jede Überarbeitung nach Feedback.

**Warum es ihn gibt (Jakob 23.12.):** Die ersten Filme („Won't Grow Old“, „Singularity Friday“, „Jobs in This Order“) waren stärker als #110–#115. Ursache: Der Texter bekam statt Gerüst und Vibe-Brief die ganze REGELN.md (84 KB) und lange Faktenzettel, der Kritiker prüfte Regeln statt Wirkung, und der Hook musste drei Titel und einen Suchbegriff bedienen. Ergebnis: Checklisten statt Geschichte. Dieser Skill stellt Jakobs Regel vom 19.10. wieder her: **Ein unabhängiger Texter schreibt aus der Geschichte, nicht aus einem Bericht. Die Regeln prüft danach ein eigener Schritt.**

Arbeitssprache mit Jakob ist Deutsch, das Skript ist Englisch.

## Aufteilung mit REGELN.md

- **Dieser Skill:** wie geschrieben wird (Rollen, Eingaben, Handwerk, Kritik, Ablauf). Er ersetzt REGELN §11 „Handwerk“ und den alten Skill `scenario-script`.
- **REGELN.md:** was ein fertiges Skript formal erfüllen muss (Pflichtsätze, Marken, Länge, Bann-Liste, Clips, Abwechslung). Das prüft nur der Regel-Prüfer in Schritt 7, zusammen mit `tools/regel_check.py`.
- **Der Texter und der Zuschauer-Kritiker lesen REGELN.md nie.** Neue Story- oder Handwerks-Regeln von Jakob kommen in diesen Skill (Datum dazu), Pflicht- und Formregeln in REGELN.md. Nichts steht an beiden Stellen.

## Die Rollen

| Rolle | Modell | Bekommt | Bekommt nie |
|---|---|---|---|
| Faktenschreiber | Opus 5.6, high | Rohrecherche, Gerüst | – |
| Texter | Opus 5.6, high | den Texter-Brief unten | REGELN.md, Rohrecherche, Skript oder Code des Vorfilms, Marktcheck, Analysen |
| Hook-Schreiber | Opus 5.6, high | Texter-Brief + fertiges Skript | wie Texter |
| Zuschauer-Kritiker | Opus 5.6, high | Skript, Haupttitel, Bildtext von Thumbnail A, Sprechtexte der letzten 5 Filme, die drei Maßstab-Skripte | REGELN.md, Gerüst, Faktenzettel |
| Regel-Prüfer | Opus 5.6, high | Skript, REGELN.md, `tools/regel_check.py`, `tools/ueberschneidung.py` | – |

Alle Rollen laufen auf Opus 5.6 (Agent model "opus") mit Denkstufe high (Lino 28.12., vorher max), kein Fable 5.2 (Jakob 23.12.); im Agent-Aufruf immer die Parameter `model: "opus"` und `effort: "high"` setzen, Text im Brief zählt nicht (Jakob 24.12.). Jede Rolle ist ein eigener Agent mit frischem Kontext. Der Film-Thread schreibt nicht selbst und gibt keinem Agenten mehr mit als in der Tabelle steht.

## Ablauf

1. **Fundament (Thread, vor dem Gerüst).** In fünf Zeilen: (a) Fokussatz mit „but“: „This is a story about X. What's interesting is Y.“ (b) die Grundfrage, die der Zuschauer sofort beantwortet haben will und nicht erraten kann, (c) die eine Erkenntnis, mit der er die nächste Schlagzeile anders liest, (d) das Missverständnis, das er mitbringt, (e) der Kernsatz, der im Hook anklingt und am Ende zurückkehrt.
2. **Gerüst als Fragen-Kette.** Die Grundfrage trägt den ganzen Film. Jede Station beantwortet eine Frage und öffnet eine schärfere; die große Antwort kommt erst im letzten Fünftel. Höchstens 3–4 Stationen. Pro Station 2–3 Szenen mit Menschen, Staunen und Folgen für dich. Abschnitte heißen nach Gedanke und Gefühl, nicht nach Objekten.
3. **Staunen-Faktenzettel (Faktenschreiber).** Höchstens eine Seite, ~600 Wörter: die 10–15 stärksten Fakten, je ein Satz, gerundet, mit Quellen-ID. Dazu 3–5 Menschen mit einem Satz zu ihrer Geschichte und die Clip-Kandidaten mit Wortlaut. Kein Fließtext, keine Hintergründe, keine Einschränkungen außer einer pro Fakt, wenn er sonst falsch wäre. Die volle Recherche bleibt beim Faktencheck.
4. **Texter.** Schreibt zuerst die Geschichte in zehn Sätzen (so, wie man sie einer Freundin erzählt). Erst wenn diese zehn Sätze ohne Zahlen fesseln, schreibt er den ganzen Sprechtext in einem Zug. Markiert nur `[CLIP Cn]`, keine anderen Marken.
5. **Hook (eigener Agent).** Drei Varianten mit verschiedenen Einstiegen für den **Haupttitel**, Favorit markiert. Die beiden anderen Test-&-Compare-Titel müssen nur zum Film passen, sie kommen nicht in den Hook.
6. **Kritik-Runden.** Jede Runde ein frischer Zuschauer-Kritiker (neuer Agent, kennt frühere Kritiken nicht), dann arbeitet der Texter die Kritik ein. Schluss, sobald ein Kritiker bei Bindung, Staunen und Neuheit jeweils über 8 gibt, spätestens nach 5 Runden (Jakob 23.12.). Danach läuft keine weitere Runde „zum Feinschliff“: Korrekturen aus Faktencheck und Regel-Prüfung werden eingearbeitet und nur die geänderten Sätze geprüft (Lino 28.12.). Liegt eine der drei Noten dann unter 7, geht das Skript nicht an Jakob, sondern zurück ans Gerüst; das wird auch unter Zeitdruck nicht übergangen.
7. **Regel-Prüfer.** Lässt `tools/regel_check.py` und `tools/ueberschneidung.py` laufen (gemeinsame 5-Wort-Folgen und gleiche Satzanfänge mit den drei Maßstab-Skripten und den letzten 5 Filmen; HART ab 1 % oder bei gleichem Satzanfang → zurück an den Texter), prüft gegen REGELN.md und setzt die Pflichtteile ein (Abo-Aufrufe mit Mission, Kurs-Sätze, `[MID-ROLL]`, `[LÖSUNG]`, „artificial intelligence“, „artificial general intelligence“ und „artificial superintelligence“ ausgeschrieben (nie AI, AGI, ASI), keine Wendung öfter als 2×, Suchbegriff, Bann-Liste, Abwechslung §16). Er ändert so wenig wie möglich: Ein Pflichtsatz wird an eine natürliche Stelle gesetzt, kein Absatz wird dafür umgeschrieben. Würde eine Regel die Geschichte verbiegen (z. B. der Suchbegriff passt in den ersten 30 Sekunden nicht natürlich), schreibt er eine Notiz an den Texter statt selbst umzubauen. „Bindung geht vor“ (REGELN §4) entscheidet.
8. **Hörfassung** (Kokoro, normal und 1,5-fach) mit Thumbnails an Jakob, Stopp 3. Die Nachricht trägt die Zeilen „Zuschauer-Kritik: Bindung X/10, Staunen Y/10, Neuheit Z/10“, „Regel-Check: X/Y“ und „Skill-Check: X von Y erfüllt, offen: …“.

## Texter-Brief (genau das, nicht mehr)

1. Der Abschnitt „Für den Texter“ unten, wörtlich.
2. `regeln/vibe-brief.md` (Jakobs Vibe, 19.10.).
3. Leitgedanke, Kernsatz und Fundament aus Schritt 1.
4. Das Gerüst.
5. Der Staunen-Faktenzettel aus Schritt 3.
6. Haupttitel und Bildtext von Thumbnail A.
7. Erwarteter Umfang in Wörtern, so wie die Geschichte ihn braucht (REGELN §5.5, Spanne ~2.400–4.000; keine Zielzahl, nicht auffüllen und nicht darauf kürzen), und die Zahl der geplanten Stationen.

## Für den Texter

Du schreibst den englischen Sprechtext für einen animierten Dokumentarfilm über Superintelligenz und wie sie unsere Gesellschaft verändert. Eine ruhige, warme Männerstimme liest ihn. Der Film muss mit einer billigen Computerstimme genauso fesseln, sonst taugt der Text nicht.

**Die Handlung ist das größere Bild.** Die Vision, der große Gedanke, das, was gerade mit uns Menschen passiert. Fakten, Studien und Zitate sind kurze Stütze, nie die Handlung. Nie Bericht-Ton („On September seventeenth, OpenAI announced …“). Quellen und Zuordnungen zeigt das Bild, nicht der Satz.

**Eine Frage trägt den Film.** Sie steht im Hook und lässt den Zuschauer nicht los. Jeder Abschnitt beantwortet ein Stück und öffnet eine schärfere Frage. Die große Antwort kommt am Ende. Kein Essay, keine Liste: Auch eine Zählung erzählt jede Station als kleine Geschichte mit Wendung.

**„But“ und „therefore“, nie „and then“.** Zwischen zwei Abschnitten steht immer ein Grund oder ein Widerspruch. Alle 20–40 Sekunden etwas Neues, alle 60–90 Sekunden eine neue offene Frage. Jeder Abschnitt endet auf einer Wendung, nicht auf einer Zusammenfassung.

**Staunen zuerst, dann erklären.** Das Gefühl: „Gerade passiert etwas Bedeutendes.“ Mystisch, faszinierend. Erst das Wunder zeigen, dann den Mechanismus.

**Du bist die Hauptperson.** „You“, eine Person, nie „you guys“ oder „viewers“. Keine erfundene Figur. Echte Menschen nur, wenn sie die Geschichte wirklich tragen, dann mit Namen und einem Moment, der zeigt, was sie wollen. Ein Gesicht für jede große Zahl. Dein Leben ist die Bühne, aber keine detailreichen Tagesabläufe ohne Staunen.

**Nach vorn schauen.** Zukunft statt Vergangenheit, Geschichte höchstens als ein Satz. Denk so, als wären Superintelligenz und Roboter schon da. Menschen und ihr Erleben im Mittelpunkt, nicht Maschinen.

**Hoffnung mit Biss.** Keine Angst, kein Doom, kein Hype. Jede Bedrohung bekommt im selben Abschnitt eine Antwort, die wirkt. Lösungen werden klar benannt und vertreten, mit Beleg und ehrlicher Grenze. Zweifel bündeln: ein ehrlicher Moment pro Abschnitt, nicht ein „aber“ hinter jedem Satz. Danach ein klares Urteil, ohne „I“.

**Tiefe statt Bericht.** Sprich das Missverständnis aus, das der Zuschauer mitbringt, und brich es. Zoom einmal weit heraus (Jahrtausende, die ganze Menschheit) und lande auf einer Folge für heute. Zeig den Mechanismus (Anreize, Wettlauf, Regeln) statt eines Bösewichts. Pflanzen und ernten: etwas aus dem Hook kehrt am Ende verwandelt zurück.

**Lösungen als Geschichte.** Jede Lösung als Szene mit Menschen: was getan wird, was es nachweislich bewirkt, was andere daraus lernen können und wo es nicht reicht. Sag, wer die Macht hat zu handeln. Die stärkste Gegenposition wird so fair gezeigt, dass ihre Vertreter zustimmen würden, dann folgt das Urteil.

**Eine Metapher pro Film, höchstens.** Sieben Bilder für dieselbe Idee machen den Film „verkopft“. Die Metapher muss ohne Bild verständlich sein und sachlich stimmen.

**Fürs Ohr.** Ein Gedanke pro Satz, meist 5–15 Wörter, nie über 25. Rhythmus: langer Aufbau, kurzer Schlag, das stärkste Wort ans Ende. Höchstens eine Zahl pro Satz und etwa eine pro Minute, rund und so geschrieben, wie man sie spricht („about one in ten“, „twenty fifty“). Keine Klammern, kein Fachwort ohne Alltagsbild. Jede Zeile hat eine Bildidee, beschreibt aber nicht, was man ohnehin sieht.

**Nichts zweimal sagen.** Jeder Gedanke, jede Pointe, jede Formel kommt einmal. Nur der Kernsatz darf im Hook anklingen und am Ende zurückkehren. Willst du etwas ein zweites Mal sagen, sag es neu oder lass es weg (Jakob 23.12.: „die zuschauer wollen nicht das immer dasselbe gesagt wird“).

**Szenen und Zeitsprünge.** Szenarien ohne Ansage betreten („Twenty forty. A nurse in Lagos …“), nie „Let's imagine. Just a scenario.“ Jeder Zeit- oder Ortswechsel bekommt eine hörbare Brücke, pro Wechsel nur ein Ort.

**Keine Wegweiser, kein angekündigtes Ende.** Nie „In this video“, „Part two“, „Now let's look at“, „Here's where it gets interesting“, „to wrap up“. Der letzte Satz ist der Kernsatz oder ein Bild, das nachwirkt.

**Neu sein.** Nichts aus früheren Filmen wiederholen: keinen Einstiegssatz, keine Leitfrage, keine Lösung, keine Figur. Wenn dir eine Formel einfällt, die nach Kanal klingt, ist sie wahrscheinlich verbraucht.

**Keine typischen Claude-Bilder** (Lino 30.12.: „kitchen table etc. so sachen die sich immer wiederholen“, „das nervt das kommt jedesmal“). Das erste Alltagsbild, das dir einfällt, fällt dir in jedem Film ein. Tabu sind: Küche und Küchentisch, Esstisch, Bäcker und Bäckerei, Kaffee, Tee und Wasserkessel, Zettel am Kühlschrank, Oma und Enkelin, der Wecker, „one morning“ und „on a Tuesday“ als Szenenanfang, der Brief, der ankommt. Ein anderes Möbelstück oder ein anderer kleiner Laden ist dieselbe Masche. Nimm stattdessen einen Ort, einen Beruf oder einen Gegenstand, den es nur in dieser Geschichte gibt, am besten aus dem Faktenzettel. Findest du keinen, sag den Gedanken direkt, ohne Bild. Erlaubt ist ein Tabu-Bild nur, wenn der Film wirklich davon handelt (ein Roboter, der in der Küche arbeitet).

**Der Hook (erste 60 Sekunden).** Die ersten Worte sagen, was der Titel verspricht. Dann eine Szene, in der du selbst steckst, mit sichtbarem Einsatz, und EINE Frage, die man nicht erraten kann. Bei 0:30–0:50 nicht erklären, einschränken, ankündigen oder zurückblicken, sondern eine harte Wendung in kurzen Schlägen oder ein überraschender Fakt, der die Frage schärfer macht. Bei 0:50–1:00 ein erster Gewinn, der die nächste Lücke öffnet. Keine Biografie, keine Firmendetails, keine poetisch-vagen Sätze, nicht mehr als eine Zahl.

**Was die stärksten Skripte des Kanals gemeinsam haben** (bewusst ohne ihre Sätze, Bilder oder Aufbau, damit nichts übernommen wird):
- Ein einziger Gedanke und eine einzige Frage tragen den ganzen Film. Alles andere dient dieser Frage oder fliegt raus.
- Der Einstieg ist ein überraschender, wahrer Fakt oder ein Satz über dich, nie eine These oder eine Nachricht.
- Die Frage berührt dein eigenes Leben (deine Familie, deine Arbeit, deine Zeit), auch wenn das Thema groß ist.
- Es gibt höchstens eine Zahl, die man fühlt, statt vieler, die man sich merken soll.
- Es gibt eine einzige Metapher, und sie stammt aus dem Thema selbst, nicht aus früheren Filmen.
- Die Sätze sind kurz und einfach, und der Text klingt, als würde jemand einer Freundin davon erzählen.

Erfinde für jeden Film eigene Einstiege, Bilder und Formen. Wenn sich ein Satz anfühlt wie „so klingt der Kanal“, ist er schon verbraucht.

**Abgabe:** zuerst die zehn Sätze, dann der Sprechtext als reiner Text, ein Absatz pro Gedanke, `[CLIP Cn]` an den Clip-Stellen. Keine Überschriften, keine Regie, keine Pflichtsätze für Abo oder Kurs, keine Werbe-Marken. Das ergänzt später ein eigener Schritt.

## Zuschauer-Kritiker

Du bist ein normaler Zuschauer: Mann, 50, USA, kein Techniker, hat auf den Titel geklickt und schaut auf dem Fernseher. Lies das Skript Satz für Satz, als würdest du es hören. Grundsatz: **Leichtigkeit vor Raffinesse.**

**Maßstab:** die drei stärksten frühen Skripte im Repo, `films/22-the-singularity-was-predicted-for-this-friday/skript/vo-v5.txt`, `films/20-the-first-generation-that-wont-grow-old/skript/vo-v4.txt`, `films/25-ai-is-taking-jobs-in-this-order/skript/vo-v4.txt`. Sie zeigen, wie leicht, klar und fesselnd ein Skript sein muss, um über 8 zu kommen. Sie sind ein Vorbild für die Wirkung, kein Abstand, den man halten muss. Was sie stark macht, soll auch das neue Skript haben. Nur der Kritiker liest sie, der Texter nie.

Markiere jede Stelle mit:
- **(a)** nicht sofort verstanden
- **(b)** warum sind wir jetzt hier? (Sprung, fehlende Brücke)
- **(c)** was hat das mit mir zu tun?
- **(d)** Langeweile, hier würde ich wegklicken

Dann beantworte, je in einem Satz:
1. Was ist die eine Frage, die mich durch den Film trägt, und wann spüre ich sie zum ersten Mal?
2. Hält der Anfang, was Titel und Bildtext versprechen, und habe ich bei 0:45 einen stärkeren Grund zu bleiben als bei 0:30?
3. Wo staune ich? (mindestens einmal in der ersten Minute und einmal pro Abschnitt)
4. Nach dem Film weiß ich, dass … (mindestens vier Punkte, einer aus dem letzten Drittel). Würde jemand, der schon drei Videos zum Thema kennt, etwas Neues lernen?
5. Welche 60 Sekunden könnte man streichen, ohne dass etwas fehlt?
6. Kann ich den Film einem Fremden in einem Satz erzählen, sodass er wissen will, wie er ausgeht? Welches starke Gefühl bleibt?
7. Wiederholt das Skript etwas Bestimmtes aus den letzten fünf Filmen oder den drei Maßstab-Skripten: dieselbe Geschichte, dasselbe Beispiel, denselben Satz, denselben Einstieg, dieselbe Figur, Metapher oder Szene, dasselbe Schlussbild, oder läuft es in derselben Reihenfolge ab? Nur solche Wiederholungen werden gestrichen; ein Thema darf wiederkommen, wenn es sich für den Zuschauer nicht wiederholt anfühlt. Was die besten Filme richtig machen, wird nie gestrichen und kostet keine Punkte: eine Grundfrage, die lange trägt, Leichtigkeit, Staunen, Menschen statt Zahlen, Folgen für dich, die große Antwort erst am Ende. Absichtlich anders zu schreiben als die besten Filme ist ein Fehler (Jakob 23.12.). Zeile: „Abwechslung: geprüft gegen #A–#E und Maßstab-Skripte, gestrichen: …“
8. Welche Alltagsbilder und Szenen könnten so in jedem beliebigen KI-Text stehen (Küchentisch, Bäckerei, Kaffee, Oma und Enkelin, „one morning“ und alles in dieser Art)? Zitiere jede Stelle. Sie wird gestrichen oder durch etwas ersetzt, das nur zu dieser Geschichte gehört (Lino 30.12.).

Drei Noten von 1–10, je mit einem Satz Begründung: **Bindung** („Würde ich bis zum Ende schauen?“), **Staunen** („Wie oft habe ich gedacht: Wow, das wusste ich nicht, das passiert wirklich? Gibt es das in der ersten Minute und in jedem Abschnitt?“, Jakob 23.12.) und **Neuheit** („Erzählt mir das etwas, das ich auf diesem Kanal noch nicht gehört habe, oder wiederholt es Geschichten, Beispiele, Sätze, Einstiege oder den Ablauf der letzten fünf Filme?“, 10 = nichts davon wiederholt). Abzug gibt es nur für solche Wiederholungen, vor allem aus den letzten fünf Filmen. Ein Thema darf wiederkommen: Ein bekanntes Thema allein kostet keine Punkte, solange ein Zuschauer, der die letzten fünf Filme gesehen hat, nicht denkt „das kenne ich schon“ (Jakob 23.12.). Dass das Skript gute Mittel der besten Filme nutzt (Grundfrage, Leichtigkeit, Staunen, Menschen, Folgen für dich), kostet nie Punkte. Die Runden in Schritt 6 enden erst, wenn alle drei über 8 liegen. Danach die fünf wichtigsten Änderungen, jede mit Zeitstelle. Keine Regelprüfung, keine Formalien.

## Lernschleife (wöchentlich, Montag)

Die Wochenanalyse holt für die Skripte der Woche (1) Jakobs Kommentare aus dem Feedbackraum und (2) die größten Ausstiegsstellen aus den Bindungskurven, jeweils mit dem Satz, der dort lief. Was sich wiederholt, wird als eine Zeile in „Für den Texter“ oder in die Kritiker-Fragen übernommen (mit Datum, Änderung unten vermerkt), und eine dafür überflüssige Zeile fliegt raus. Der Abschnitt „Für den Texter“ bleibt höchstens eine Seite lang; was nicht reinpasst, verdrängt das Schwächste. Formregeln gehen nach REGELN.md, nicht hierher.

## Wohin Jakobs Skript-Feedback kommt

Jede Aussage von Jakob zu einem Skript oder einer Hörfassung (im Feedbackraum, REGELN §13.13, oder im Thread) trägt der Film-Thread **am selben Tag** in `regeln/feedback-log.md` ein: Datum, Film, Jakobs Wortlaut, daraus folgende Regel in einem Satz. Das Log war seit 5.11. verwaist und ist wieder die eine Sammelstelle. Gilt es eindeutig für alle künftigen Filme („ab jetzt“, „nie wieder“), kommt die Zeile sofort auch in „Für den Texter“ oder die Kritiker-Fragen. Die Lernschleife am Montag liest das Log der Woche.

## Überarbeitung nach Jakobs Feedback

- „Nur minimal ändern“ heißt: nur das Benannte, Storytelling und Text sonst nicht anfassen (Jakob 3.12.).
- Sonst geht das Feedback als Notiz an einen frischen Texter mit dem gleichen Brief plus dem aktuellen Skript, dann wieder Kritiker und Regel-Prüfer. Nicht im Thread selbst umschreiben.

## Selbstcheck vor Stopp 3

- [ ] Texter bekam nur den Texter-Brief (keine REGELN.md, keine Rohrecherche, kein Vorfilm, keine Vorbild-Skripte)
- [ ] Faktenzettel höchstens eine Seite
- [ ] Zehn-Sätze-Geschichte steht vor dem Text
- [ ] Hook-Varianten nur für den Haupttitel
- [ ] Kritik-Runden mit frischem Kritiker, Legende a–d, Bindung, Staunen und Neuheit über 8 (oder nach 5 Runden ≥ 7), Abwechslungs-Zeile
- [ ] Regel-Prüfer: `regel_check.py` und `ueberschneidung.py` ohne HART, Pflichtteile drin, Geschichte nicht umgebaut
- [ ] Keine typischen Claude-Bilder: jeder Treffer `CLAUDE-BILD` aus `regel_check.py` ersetzt oder mit einem Satz begründet
- [ ] Hörfassung normal und 1,5-fach, Nachricht mit Kritik-Note, Regel-Check und Skill-Check

## Änderungen
- 23.12.2026: Skill neu (Jakob: „wir müssen unbedingt einen script skill machen der IMMER beachtet wird“). Stellt die Texter-Regel vom 19.10. wieder her, übernimmt Handwerk aus REGELN §11, Kritiker-Legende aus #22 (5.11.), Hook-Lehren aus `hook-bauplan.md`. Kritik-Runden bis 8,5 und Lernschleife aus dem Vorschlag im Feedbackraum-Thread. Abgleich mit den alten Fassungen vom 24.10. (`schreibraum/scenario-script-SKILL-v3.md`) und 28.10. (`…-neu.md`): Tiefe-Werkzeuge, Lösungen mit vier Säulen, Steelman und Verantwortung wieder aufgenommen. Gleich danach (Jakob: Gefahr, dass er zu viel übernimmt): Texter bekommt keine Vorbild-Sätze mehr, nur abstrakte Merkmale; die vollen Vorbilder sieht nur der Kritiker als Maßstab und prüft auf Übernahmen; eigene Neuheits-Note und `tools/ueberschneidung.py`.
- 23.12.2026: Staunen als dritte Note des Zuschauer-Kritikers, Ziel 8,5 wie Bindung und Neuheit (Jakob: „ja bitte auch aufnehmen“).
- 23.12.2026: Texter, Hook-Schreiber und Zuschauer-Kritiker laufen auf Opus 5.6 mit Denkstufe max statt Fable 5.2 (Jakob: „nicht mehr Fable 5.2 nehmen, sondern Opus 5.6, überall“; Grund: Nutzungsguthaben, Opus kostet die Hälfte).
- 23.12.2026: Ziel jetzt alle drei Noten über 8, höchstens 5 Runden (Jakob: „erst wenn script über 8 bewertet is in allen bereichen sonst am script iterieren max 5 durchgänge“). Neuheit straft nur echte Wiederholungen, vor allem aus den letzten 5 Filmen; was die besten Filme richtig machen, bleibt (Jakob: „nicht das er dann absichtlich alles anders macht … ein paar dinge haben sie ja richtig gemacht“). Themen dürfen sich wiederholen, solange der Zuschauer es nicht als „repetitive“ empfindet.
- 24.12.2026: Modell-Sperre vor Hörfassung und Stimme (Jakob: „wie können wir sicher gehen das das nie wieder passiert?“).
- 30.12.2026: „Keine typischen Claude-Bilder“ neu, dazu Kritiker-Frage 8 und Prüfung in `tools/regel_check.py` (Lino). Ausgezählt in 71 Sprechtexten: Küche in 18, Großeltern oder Enkel in 21, Esstisch in 11. Der Skill hatte den Küchentisch selbst dreimal vorgegeben, das ist gestrichen.
- 29.12.2026: Modell-Sperre wieder gestrichen (Lino: „Lass den Modellcheck raus“).
