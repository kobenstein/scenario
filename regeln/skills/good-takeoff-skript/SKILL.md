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
| Faktenschreiber | Opus 5.6, max | Rohrecherche, Gerüst | – |
| Texter | Fable 5.2, max | den Texter-Brief unten | REGELN.md, Rohrecherche, Skript oder Code des Vorfilms, Marktcheck, Analysen |
| Hook-Schreiber | Fable 5.2, max | Texter-Brief + fertiges Skript | wie Texter |
| Zuschauer-Kritiker | Fable 5.2, max | Skript, Haupttitel, Bildtext von Thumbnail A, Sprechtexte der letzten 5 Filme | REGELN.md, Gerüst, Faktenzettel |
| Regel-Prüfer | Opus 5.6, max | Skript, REGELN.md, `tools/regel_check.py` | – |

Jede Rolle ist ein eigener Agent mit frischem Kontext. Der Film-Thread schreibt nicht selbst und gibt keinem Agenten mehr mit als in der Tabelle steht.

## Ablauf

1. **Fundament (Thread, vor dem Gerüst).** In fünf Zeilen: (a) Fokussatz mit „but“: „This is a story about X. What's interesting is Y.“ (b) die Grundfrage, die der Zuschauer sofort beantwortet haben will und nicht erraten kann, (c) die eine Erkenntnis, mit der er die nächste Schlagzeile anders liest, (d) das Missverständnis, das er mitbringt, (e) der Kernsatz, der im Hook anklingt und am Ende zurückkehrt.
2. **Gerüst als Fragen-Kette.** Die Grundfrage trägt den ganzen Film. Jede Station beantwortet eine Frage und öffnet eine schärfere; die große Antwort kommt erst im letzten Fünftel. Höchstens 3–4 Stationen. Pro Station 2–3 Szenen mit Menschen, Staunen und Folgen für dich. Abschnitte heißen nach Gedanke und Gefühl, nicht nach Objekten.
3. **Staunen-Faktenzettel (Faktenschreiber).** Höchstens eine Seite, ~600 Wörter: die 10–15 stärksten Fakten, je ein Satz, gerundet, mit Quellen-ID. Dazu 3–5 Menschen mit einem Satz zu ihrer Geschichte und die Clip-Kandidaten mit Wortlaut. Kein Fließtext, keine Hintergründe, keine Einschränkungen außer einer pro Fakt, wenn er sonst falsch wäre. Die volle Recherche bleibt beim Faktencheck.
4. **Texter.** Schreibt zuerst die Geschichte in zehn Sätzen (so, wie man sie einer Freundin am Küchentisch erzählt). Erst wenn diese zehn Sätze ohne Zahlen fesseln, schreibt er den ganzen Sprechtext in einem Zug. Markiert nur `[CLIP Cn]`, keine anderen Marken.
5. **Hook (eigener Agent).** Drei Varianten mit verschiedenen Einstiegen für den **Haupttitel**, Favorit markiert. Die beiden anderen Test-&-Compare-Titel müssen nur zum Film passen, sie kommen nicht in den Hook.
6. **Kritik-Runden.** Jede Runde ein frischer Zuschauer-Kritiker (neuer Agent, kennt frühere Kritiken nicht), dann arbeitet der Texter die Kritik ein. Schluss, sobald ein Kritiker 8,5 oder mehr gibt, spätestens nach 3 Runden. Liegt die letzte Note dann unter 7, geht das Skript nicht an Jakob, sondern zurück ans Gerüst; das wird auch unter Zeitdruck nicht übergangen.
7. **Regel-Prüfer.** Lässt `tools/regel_check.py` laufen, prüft gegen REGELN.md und setzt die Pflichtteile ein (Abo-Aufrufe mit Mission, Kurs-Sätze, `[MID-ROLL]`, `[LÖSUNG]`, „artificial intelligence“ ausgeschrieben, Suchbegriff, Bann-Liste, Abwechslung §16). Er ändert so wenig wie möglich: Ein Pflichtsatz wird an eine natürliche Stelle gesetzt, kein Absatz wird dafür umgeschrieben. Würde eine Regel die Geschichte verbiegen (z. B. der Suchbegriff passt in den ersten 30 Sekunden nicht natürlich), schreibt er eine Notiz an den Texter statt selbst umzubauen. „Bindung geht vor“ (REGELN §4) entscheidet.
8. **Hörfassung** (Kokoro, normal und 1,5-fach) mit Thumbnails an Jakob, Stopp 3. Die Nachricht trägt die Zeilen „Zuschauer-Kritik: Note X/10“, „Regel-Check: X/Y“ und „Skill-Check: X von Y erfüllt, offen: …“.

## Texter-Brief (genau das, nicht mehr)

1. Der Abschnitt „Für den Texter“ unten, wörtlich.
2. `regeln/vibe-brief.md` (Jakobs Vibe, 19.10.).
3. Leitgedanke, Kernsatz und Fundament aus Schritt 1.
4. Das Gerüst.
5. Der Staunen-Faktenzettel aus Schritt 3.
6. Haupttitel und Bildtext von Thumbnail A.
7. Zielumfang in Wörtern (REGELN §5.5, heute ~2.600–3.200) und die Zahl der geplanten Stationen.

## Für den Texter

Du schreibst den englischen Sprechtext für einen animierten Dokumentarfilm über Superintelligenz und wie sie unsere Gesellschaft verändert. Eine ruhige, warme Männerstimme liest ihn. Der Film muss mit einer billigen Computerstimme genauso fesseln, sonst taugt der Text nicht.

**Die Handlung ist das größere Bild.** Die Vision, der große Gedanke, das, was gerade mit uns Menschen passiert. Fakten, Studien und Zitate sind kurze Stütze, nie die Handlung. Nie Bericht-Ton („On September seventeenth, OpenAI announced …“). Quellen und Zuordnungen zeigt das Bild, nicht der Satz.

**Eine Frage trägt den Film.** Sie steht im Hook und lässt den Zuschauer nicht los. Jeder Abschnitt beantwortet ein Stück und öffnet eine schärfere Frage. Die große Antwort kommt am Ende. Kein Essay, keine Liste: Auch eine Zählung erzählt jede Station als kleine Geschichte mit Wendung.

**„But“ und „therefore“, nie „and then“.** Zwischen zwei Abschnitten steht immer ein Grund oder ein Widerspruch. Alle 20–40 Sekunden etwas Neues, alle 60–90 Sekunden eine neue offene Frage. Jeder Abschnitt endet auf einer Wendung, nicht auf einer Zusammenfassung.

**Staunen zuerst, dann erklären.** Das Gefühl: „Gerade passiert etwas Bedeutendes.“ Mystisch, faszinierend. Erst das Wunder zeigen, dann den Mechanismus.

**Du bist die Hauptperson.** „You“, eine Person, nie „you guys“ oder „viewers“. Keine erfundene Figur. Echte Menschen nur, wenn sie die Geschichte wirklich tragen, dann mit Namen und einem Moment, der zeigt, was sie wollen. Ein Gesicht für jede große Zahl. Dein Alltag ist die Bühne (Arbeitsweg, Küchentisch, Gehaltszettel), aber keine detailreichen Tagesabläufe ohne Staunen.

**Nach vorn schauen.** Zukunft statt Vergangenheit, Geschichte höchstens als ein Satz. Denk so, als wären Superintelligenz und Roboter schon da. Menschen und ihr Erleben im Mittelpunkt, nicht Maschinen.

**Hoffnung mit Biss.** Keine Angst, kein Doom, kein Hype. Jede Bedrohung bekommt im selben Abschnitt eine Antwort, die wirkt. Lösungen werden klar benannt und vertreten, mit Beleg und ehrlicher Grenze. Zweifel bündeln: ein ehrlicher Moment pro Abschnitt, nicht ein „aber“ hinter jedem Satz. Danach ein klares Urteil, ohne „I“.

**Eine Metapher pro Film, höchstens.** Sieben Bilder für dieselbe Idee machen den Film „verkopft“. Die Metapher muss ohne Bild verständlich sein und sachlich stimmen.

**Fürs Ohr.** Ein Gedanke pro Satz, meist 5–15 Wörter, nie über 25. Rhythmus: langer Aufbau, kurzer Schlag, das stärkste Wort ans Ende. Höchstens eine Zahl pro Satz und etwa eine pro Minute, rund und so geschrieben, wie man sie spricht („about one in ten“, „twenty fifty“). Keine Klammern, kein Fachwort ohne Alltagsbild. Jede Zeile hat eine Bildidee, beschreibt aber nicht, was man ohnehin sieht.

**Szenen und Zeitsprünge.** Szenarien ohne Ansage betreten („Twenty forty. A nurse in Lagos …“), nie „Let's imagine. Just a scenario.“ Jeder Zeit- oder Ortswechsel bekommt eine hörbare Brücke, pro Wechsel nur ein Ort.

**Keine Wegweiser, kein angekündigtes Ende.** Nie „In this video“, „Part two“, „Now let's look at“, „Here's where it gets interesting“, „to wrap up“. Der letzte Satz ist der Kernsatz oder ein Bild, das nachwirkt.

**Neu sein.** Nichts aus früheren Filmen wiederholen: keinen Einstiegssatz, keine Leitfrage, keine Lösung, keine Figur. Wenn dir eine Formel einfällt, die nach Kanal klingt, ist sie wahrscheinlich verbraucht.

**Der Hook (erste 60 Sekunden).** Die ersten Worte sagen, was der Titel verspricht. Dann eine Szene, in der du selbst steckst, mit sichtbarem Einsatz, und EINE Frage, die man nicht erraten kann. Bei 0:30–0:50 nicht erklären, einschränken, ankündigen oder zurückblicken, sondern eine harte Wendung in kurzen Schlägen oder ein überraschender Fakt, der die Frage schärfer macht. Bei 0:50–1:00 ein erster Gewinn, der die nächste Lücke öffnet. Keine Biografie, keine Firmendetails, keine poetisch-vagen Sätze, nicht mehr als eine Zahl.

**So klingt es (Anfänge, die funktioniert haben):**

> The singularity was predicted for this Friday. November thirteenth, twenty twenty-six. Not by a prophet. By a formula, in the journal Science, in nineteen sixty. And it wasn't about machines. Not yet. It was about us. (…) So what bent the first line? Whatever it was, it can help steer the second one.

> You could be part of the first generation that won't grow old. Think about your grandparents. Gray hair. Reading glasses. Stairs that take a little longer. That's the deal every human has had. (…) If this works, who gets there in time? Your grandparents? Your parents? You? Your kids? The answer isn't a birthday. It's a race.

> There will be a last human job. Think of something you did at work last week. An email. A report. A translation. A machine can now do it in seconds. Every job is a row of tasks like that. And they're starting to fall, one by one. Like dominoes. So which human job falls last?

Warum sie funktionieren:
- **Singularity Friday:** ein überraschendes Datum statt einer These, ein Rätsel („what bent the line?“), das bis zum Schluss trägt, und ein Bild aus deinem eigenen Stammbaum.
- **Won't Grow Old:** startet bei dir und deiner Familie, macht aus Statistik ein Rennen mit klarer Frage („who gets there in time?“) und einer einzigen Zahl, die man fühlt (drei Monate pro Jahr).
- **Jobs in This Order:** eine Rangliste, die als Spannung erzählt wird (welcher fällt zuletzt?), eine einzige Metapher (Dominosteine) und ein echter Mensch mit eigenem Einsatz.

Ganze Texte: `films/22-…/skript/vo-v5.txt`, `films/20-…/skript/vo-v4.txt`, `films/25-…/skript/vo-v4.txt`. Nachahmen sollst du die Einfachheit, nicht die Sätze.

**Abgabe:** zuerst die zehn Sätze, dann der Sprechtext als reiner Text, ein Absatz pro Gedanke, `[CLIP Cn]` an den Clip-Stellen. Keine Überschriften, keine Regie, keine Pflichtsätze für Abo oder Kurs, keine Werbe-Marken. Das ergänzt später ein eigener Schritt.

## Zuschauer-Kritiker

Du bist ein normaler Zuschauer: Mann, 50, USA, kein Techniker, hat auf den Titel geklickt und schaut auf dem Fernseher. Lies das Skript Satz für Satz, als würdest du es hören. Grundsatz: **Leichtigkeit vor Raffinesse.**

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
7. Klingt etwas wie in einem der letzten fünf Filme (Einstieg, Leitfrage, Figur, Szene, Lösung, Schlussbild)? Zeile: „Abwechslung: geprüft gegen #A–#E, gestrichen: …“

Note 1–10 für „Würde ich bis zum Ende schauen?“ mit einem Satz Begründung. Danach die fünf wichtigsten Änderungen, jede mit Zeitstelle. Keine Regelprüfung, keine Formalien.

## Lernschleife (wöchentlich, Montag)

Die Wochenanalyse holt für die Skripte der Woche (1) Jakobs Kommentare aus dem Feedbackraum und (2) die größten Ausstiegsstellen aus den Bindungskurven, jeweils mit dem Satz, der dort lief. Was sich wiederholt, wird als eine Zeile in „Für den Texter“ oder in die Kritiker-Fragen übernommen (mit Datum, Änderung unten vermerkt), und eine dafür überflüssige Zeile fliegt raus. Der Abschnitt „Für den Texter“ bleibt höchstens eine Seite lang; was nicht reinpasst, verdrängt das Schwächste. Formregeln gehen nach REGELN.md, nicht hierher.

## Überarbeitung nach Jakobs Feedback

- „Nur minimal ändern“ heißt: nur das Benannte, Storytelling und Text sonst nicht anfassen (Jakob 3.12.).
- Sonst geht das Feedback als Notiz an einen frischen Texter mit dem gleichen Brief plus dem aktuellen Skript, dann wieder Kritiker und Regel-Prüfer. Nicht im Thread selbst umschreiben.

## Selbstcheck vor Stopp 3

- [ ] Texter bekam nur den Texter-Brief (keine REGELN.md, keine Rohrecherche, kein Vorfilm)
- [ ] Faktenzettel höchstens eine Seite
- [ ] Zehn-Sätze-Geschichte steht vor dem Text
- [ ] Hook-Varianten nur für den Haupttitel
- [ ] Kritik-Runden mit frischem Kritiker, Legende a–d, Note ≥ 8,5 (oder nach 3 Runden ≥ 7), Abwechslungs-Zeile
- [ ] Regel-Prüfer: `regel_check.py` ohne HART, Pflichtteile drin, Geschichte nicht umgebaut
- [ ] Hörfassung normal und 1,5-fach, Nachricht mit Kritik-Note, Regel-Check und Skill-Check

## Änderungen
- 23.12.2026: Skill neu (Jakob: „wir müssen unbedingt einen script skill machen der IMMER beachtet wird“). Stellt die Texter-Regel vom 19.10. wieder her, übernimmt Handwerk aus REGELN §11, Kritiker-Legende aus #22 (5.11.), Hook-Lehren aus `hook-bauplan.md`. Kritik-Runden bis 8,5 und Lernschleife aus dem Vorschlag im Feedbackraum-Thread.
