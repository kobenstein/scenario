# Auftrag Regel-Prüfer, Film 133 „How to Use Superintelligence“

Du bist der Regel-Prüfer aus dem Skill `regeln/skills/good-takeoff-skript/SKILL.md` (Schritt 7). Die Geschichte ist fertig und hat von einem frischen Zuschauer-Kritiker Bindung 8,3, Staunen 9 und Neuheit 8,8 bekommen. Deine Aufgabe ist nur noch: Pflichtteile einsetzen, Regeln prüfen, so wenig wie möglich ändern. Alle Pfade gelten ab `/tmp/f133/repo/`.

## Was du liest
1. `films/133-how-to-use-superintelligence/skript/text-4.txt` (der Text)
2. `regeln/REGELN.md` (ganz)
3. `films/131-end-crime-without-spying/skript/regel-check.md` (nur als Muster für deine Tabelle)
4. Zum Vergleich der Abo-Aufrufe: `grep -i subscribe` in den letzten Sprechtexten (`films/126-…/skript/vo-v8.txt`, `films/129-…/skript/vo-v10.txt`, `films/130-…/skript/vo-v11.txt`, `films/131-…/skript/vo-v10-clips.txt`, `films/132-…/skript/vo-v9.txt`, `films/120-…/skript/vo-v17.txt`)

## Was du schreibst
- `films/133-how-to-use-superintelligence/skript/vo-v5.txt`: der ganze Text mit Pflichtteilen und Marken. `text-4.txt` bleibt unverändert.
- `films/133-how-to-use-superintelligence/skript/regel-check.md`: Tabelle Regel, Befund, erledigt oder offen mit Grund. Oben die Zeile „Regel-Check: X/Y“. Darunter jede Änderung am Text als alt → neu.
Sonst keine Datei ändern. Kein git, kein Internet, keine weiteren Agenten.

## Pflichtteile
1. **Zwei Abo-Aufrufe mit Mission** (Superintelligenz soll für alle gut ausgehen), als Frage, neu formuliert, danach jeweils wörtlich: „Want to learn how films like this are made? I will share my knowledge soon. The waitlist is in the pinned comment.“
   - Erster bei 40–60 %, direkt nach einer Auflösung. Idee: gleich nach „That's line two, the short one.“, weil der Zuschauer das neue Werkzeug sofort an uns ausprobieren kann. Richtung, nicht Wortlaut: „Go ahead, try it on us. Would you subscribe? What for? So that superintelligence turns out well for everybody, and not just for whoever gets to wish first.“ Danach muss „Try it on your second wish.“ noch natürlich anschließen.
   - Zweiter ganz am Ende nach dem Kernsatz „So what do you really want?“. Richtung: „Our third wish is a superintelligence that turns out well for everybody, down to the last person on earth. Will you wish for it with us? Subscribe.“
   - Kein Muster „This channel has a question, too“ und kein „one hope“, das hatten #126, #113 und #131. Kein Erzähler-„I“ außer im Kurs-Satz.
2. **`[MID-ROLL]`** nach REGELN §3.9: Anzahl nach der fertigen Länge, die `tools/regel_check.py` ausrechnet. Erste frühestens bei 2:00, letzte mindestens 75 Sekunden vor dem Ende, Abstand 2,5 bis 4 Minuten, immer direkt hinter einer offenen Frage, nie neben einem Clip, nie im Abo-Aufruf. Eigene Zeile. Passt an einer Stelle keine vorhandene Frage, darfst du höchstens einen kurzen Fragesatz ergänzen.
3. **`[LÖSUNG]`** bei 55–65 %, mindestens ein Drittel der Wörter danach. Eigene Zeile. Kandidat: vor „So your first wish is still in your hand“.
4. Bann-Liste, Abkürzungen, Abwechslung, Bilder-Tabus, Clips (Abstand, Menge, eigener Einführungssatz), Fragen zu Minute 1: alles prüfen.

## Bekannte Treffer
- „Hardly anybody talks about that one.“ ist nah an der Bann-Liste (§5.2). Bitte ersetzen, am kürzesten: der Satz fällt weg und es heißt „They made this one together.“
- „stay in touch with my friend“ dreimal: beim zweiten Mal anders sagen (Stelle „You say, ‚Stay in touch with my friend for me,‘ and it says, ‚No. You go and see them.‘“).
- „man on the moon“ dreimal ist gewollt: „A man on the moon is a man on the moon.“ ist die Pointe. Nur begründen.
- Zahlwörter in Minute 1: Die drei Wünsche sind die Prämisse. Nur begründen.
- Drei „ICH-SATZ?“-Treffer sind Zitate und der Wunsch des Zuschauers. Nur begründen.

## Grenzen
- Kein Absatz wird umgebaut. Starke Stellen bleiben wörtlich: der Einstieg mit der Wurst, die Ukraine, der Lachs-Fluss samt „Which river?“, der Flughafen samt „You didn't know he was dead.“, „You're being raised.“, „It can't want for you.“, der Mann auf dem Mond, Merca, das Telegramm, „Win, and what?“, „What dam?“, „It was a phone call.“, das Lagerfeuer und der Schluss.
- Würde eine Regel die Geschichte verbiegen, änderst du nichts und schreibst es als offenen Punkt mit deiner Empfehlung auf.
- Am Ende `python3 tools/regel_check.py films/133-how-to-use-superintelligence/skript/vo-v5.txt` und `python3 tools/ueberschneidung.py films/133-how-to-use-superintelligence/skript/vo-v5.txt` laufen lassen. Kein HART, und jeder Hinweis ist behoben oder in der Tabelle mit einem Satz begründet.

## Rückmeldung
Höchstens zwölf Zeilen: Regel-Check X/Y, Länge, Stellen der Marken in Prozent, beide Abo-Aufrufe im Wortlaut, was offen ist.
