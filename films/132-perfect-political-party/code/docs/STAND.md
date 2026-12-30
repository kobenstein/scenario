# Film #132 „3 AIs Invented the Perfect Political Party for the US“

**ÜBERHOLT DURCH ZWEITEN DURCHGANG (Jakob, 30.12.2026).** Vertonung und Bildplan nach vo-v8 ruhen.
- Jakob fand die Liste der Probleme zu eng (Klima und Ungleichheit fehlten). Alle drei KIs wurden offener neu gefragt: [gespraeche-2/](gespraeche-2/), Vergleich in [VERGLEICH-2.md](VERGLEICH-2.md).
- Jede KI soll danach ihr eigenes Wahlprogramm schreiben, ohne feste Zahl von Punkten und ohne vorgegebenes Ziel. Wortlaut: Runde 2 neu in [FRAGEN.md](FRAGEN.md). Von Jakob freigegeben und am 30.12.2026 gelaufen. Vergleich: [PROGRAMME-2.md](PROGRAMME-2.md). Runde 3 und 4 stehen als Entwurf in FRAGEN.md und warten auf Jakob.
- Termin laut Plan: Mi 6.1.2027, 17:00 Wien.
- Danach Jakob die drei Programme nebeneinander zeigen, mit Vorschlag für Streit, Abstimmung und Parteienvergleich. Erst nach seiner Antwort das Skript neu schreiben. Vor der Stimme fragt Konto A Jakob, hochgeladen wird nur mit seinem Okay.
- Kosten: `python3 code/tools/kosten.py check <höchstkosten>` vor jeder Anfrage, danach `add`. Bisher 4,98 $ von 20 $.
- Clips: C1 geholt und geschnitten (privates Repo). C2 und C3 fehlen: Das Video gibt es nur auf YouTube mit Anmeldung. Der Wortlaut stimmt mit dem amtlichen Protokoll.
- Thumbnails A/B/C sind als Entwurf fertig, Jakob hat sie noch nicht gesehen.

# Stand vor dem zweiten Durchgang

Stand 30.12.2026. **Skript und Hörfassung fertig, von Lino an Konto A übergeben** („bitte script un d hörfassung auf github damit ich am jakob account weiter machen kann“). **Den Text hat Lino noch nicht ausdrücklich bestätigt: vor der Stimme das Skript bestätigen lassen.**

## So geht es weiter (Konto A)
1. In `films/belegung/132.json` Konto A und `baut` eintragen, mergen.
2. Lino fragen, ob vo-v8 so bleibt. Änderungswünsche ins `regeln/feedback-log.md`, dann neue Fassung und nur die geänderten Sätze neu prüfen.
3. Titelbilder A/B/C, Bildplan, Clips holen und am Ton prüfen. Das geht schon vor Linos Ja.
4. Nach dem Ja: Stimme, Bau, Musik, Render nach dem Skill `good-takeoff-pipeline`. Vor dem Hochladen sieht Lino die Vorschau.

**Maßgeblich:** [vo-v8.txt](../../skript/vo-v8.txt), rund 3.800 Wörter, 23 bis 24 Minuten. Alles davor sind Vorstufen.

**Worum es geht:** Drei KIs suchen die größten Probleme der USA, schreiben je ein Parteiprogramm mit zwölf Punkten und stimmen ab. Danach wird das Siegerprogramm mit den heutigen Parteien verglichen. Ergebnis: Demokraten gut 6 von 12, Greens 4,5, Republikaner knapp 3, Libertarians 2, Forward 1. Keine Partei passt ganz, auf fünf Punkten haben beide großen denselben halben Punkt.

## Was wo liegt
- Fragen im Wortlaut und Methode: [FRAGEN.md](FRAGEN.md). Antworten: [gespraeche/](gespraeche/)
- Das Programm: [PROGRAMM.md](PROGRAMM.md). Positionen der Parteien: [BELEGE.md](BELEGE.md). Umfragen: [UMFRAGEN.md](UMFRAGEN.md)
- Ergebnis, Grenzen, Faktencheck: [AUSWERTUNG.md](AUSWERTUNG.md)
- Aufbau: [GERUEST.md](../../skript/GERUEST.md) (Stand vor den Kritik-Runden, das Skript geht vor). Fakten mit Quellen: [faktenzettel.md](../../skript/faktenzettel.md)
- Zuschauer-Kritik: [kritik.md](../../skript/kritik.md). Regel-Prüfung: [regelcheck.md](../../skript/regelcheck.md)
- Hörfassung neu erzeugen: [hoerfassung_kokoro.py](../audio/hoerfassung_kokoro.py)
- Hörfassung (22:43 Minuten, auch 1,5-fach) und Clips C1 bis C3 mit Quellen: privates Repo `good-takeoff-intern/uebergabe/132/`

## Regeln, die hier besonders gelten
- **Ich-Erzähler** ist Linos Wunsch und geht vor REGELN §1.6.
- **Fair bleiben, auch im Bild:** keine Wahlempfehlung, keine Partei als Gegner, Parteien gleich groß und in gleicher Machart zeigen, keine Karikaturen von Politikern. Die Reihenfolge im Ergebnis geht von unten nach oben.
- Im Bild bei den Punkten: „AI rating“, dazu „2 of 3 AIs“. Bei Zahlen der KIs „AI estimate“.
- Umfrage 76 zu 70: Quelle einblenden (Arnold Ventures, 2023, setzt sich selbst für solche Deckel ein).
- Bildidee, die trägt: der Stimmzettel mit den kleinen Kästchen und die Punktekarte zum Mitspielen. Keine Küche, kein Küchentisch, kein Kaffee (Lino, 30.12.).
- In die Beschreibung, nicht in den Film (REGELN §1.10): Claude ist von Anthropic, dieser Film entstand mit Claude, und Claudes Programm hat gewonnen. Dazu: Die Regel für den Gleichstand wurde erst nach der Abstimmung festgelegt, Gemini hat weder gewählt noch bewertet.

## Offen
- Wortlaut von C1 bis C3 am Ton prüfen. Die Regel nennt fünf bis zehn Clips, hier sind es drei.
- Titelbild: Arbeitsstand Bildtext „VOTE FOR THIS?“, noch keine Thumbnails.
- Bildplan, Stimme, Bau, Musik: noch nicht begonnen.
- Veröffentlichung nicht direkt neben #129, #130 oder #131, alle vier fragen drei KIs.
