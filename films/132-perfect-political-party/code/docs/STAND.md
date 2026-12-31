# Film #132 „3 AIs Invented the Perfect Political Party for the US“

**Stand 30.12.2026, 22:45 Uhr Wien: Skript [vo-v9.txt](../../skript/vo-v9.txt) und Hörfassung sind fertig und liegen Jakob zur Abnahme vor. Danach ist Pause, siehe unten.**

Baut Konto A, Branch `claude/project-thread-m4m32x`. Termin vorerst Mittwoch, 6.1.2027, 17:00 Uhr Wien.

## So geht es weiter
1. **Jakob nimmt das Skript ab** und will diesen Film zuerst abnehmen („weil das ist ein wichtiger Film, den möchte ich abnehmen zuerst“, 30.12.). Das Ja kann auch über Linos Konto kommen. Änderungswünsche noch am selben Tag ins `regeln/feedback-log.md`, danach nur die geänderten Sätze neu prüfen.
2. **Pause, auch nach dem Ja** (Jakob, 30.12., wegen des Budgets): #120 und #131 werden zuerst fertig. Keine Stimme, kein Bildplan, kein Bau, bis der Koordinator sich meldet.
3. **Zeitkritische Fakten neu prüfen** (Liste unten), erst dann die Stimme erzeugen.
4. Clips holen und am Ton prüfen, Bildplan, Bau, Musik, Geräusche, Render nach dem Skill `good-takeoff-pipeline`.
5. Fertig und geprüft darf der Film ohne weitere Rückfrage privat hochgeladen und eingeplant werden (Jakob, 30.12., 15:13 UTC).

## Entschieden (Jakob, 30.12.2026)
- Das alte Skript (vo-v8) ist verworfen: Die Liste der Probleme war Jakob zu eng. Die drei KIs wurden offener neu gefragt, jede schrieb ihr eigenes Wahlprogramm ohne feste Zahl von Gesetzen und ohne vorgegebenes Ziel.
- **Thumbnails A, B, C sind so freigegeben, ohne KI-Logos, nichts mehr ändern:** A Berg „AI INVENTED A POLITICAL PARTY“, B Wahlurne „VOTE FOR AI'S PARTY?“, C Zylinder „AMERICA, MEET THE AI PARTY“. Alle drei Motive müssen im Film vorkommen.
- **Grundeinkommen:** Der Text ist freigegeben, klar als Jakobs Meinung mit offener Frage, und steht jetzt im Abspann nach dem letzten Satz der Geschichte. Ob der Text bleibt, entscheidet Jakob beim Hören. „this video“ meint #129, nur wenn der Film dann öffentlich ist.

## Worum es geht
Drei KIs schreiben je ein Wahlprogramm für die USA, zusammen 25 Gesetze. Dann stimmen sie ab, ohne zu wissen, von wem welches Gesetz stammt. Sechs bleiben übrig (The Repair Party). Jede Maschine stimmt dabei gegen ihre eigene Idee für mehr Vertrauen. Der Zuschauer stimmt die ganze Zeit mit, der Erzähler hält einen Daumen auf die Namen. Erst dann zeigt der Film, nach welcher Partei die Gesetze klingen, und am Schluss, dass die meisten Republikaner und die meisten Demokraten sich bei über hundert Vorschlägen einig sind.

## Was wo liegt
| Was | Datei |
|---|---|
| Skript, rund 3.600 Wörter, 22 Minuten | [vo-v9.txt](../../skript/vo-v9.txt), Vorstufen und Kritiken in [entwuerfe-v9/](../../skript/entwuerfe-v9/) |
| Regel-Prüfung und Zeiten der Marken | [regelcheck-v9.md](../../skript/regelcheck-v9.md) |
| Fakten mit Quellen | [faktenzettel-3.md](../../skript/faktenzettel-3.md), ältere Quellen in [faktenzettel-2.md](../../skript/faktenzettel-2.md) |
| Aufbau | [GERUEST-3.md](../../skript/GERUEST-3.md) |
| Ergebnis der Abstimmung und Vergleich mit den Parteien | [ERGEBNIS-2.md](ERGEBNIS-2.md) |
| Fragen im Wortlaut, Stimmzettel, Antworten | [FRAGEN.md](FRAGEN.md), [STIMMZETTEL-2.md](STIMMZETTEL-2.md), [gespraeche-2/](gespraeche-2/) |
| Belege | [Gesetze](BELEGE-GESETZE-2.md), [Parteien und Umfragen](BELEGE-PARTEIEN-2.md), [Probleme](BELEGE-PROBLEME-2.md), [Menschen und Clips](BELEGE-MENSCHEN-2.md) |
| Hörfassung, normal und 1,5-fach | Feedbackraum, dazu im privaten Repo `uebergabe/132/` |
| Kosten der KI-Abfragen | `python3 code/tools/kosten.py check <höchstkosten>` vor jeder Anfrage, danach `add`. Bisher 5,93 $ von 20 $ |

## Clips
Noch keiner ist geholt oder am Ton geprüft. Quellen und Zeitmarken: [BELEGE-MENSCHEN-2.md](BELEGE-MENSCHEN-2.md), Teil B.

| Clip | Wer | Dort unter | Achtung |
|---|---|---|---|
| C1 | Maggie Hassan, Senatorin, Demokratin | B1 | |
| C2 | Jake Auchincloss, Abgeordneter, Demokrat | B4 | Partei erst ab dem Parteienvergleich zeigen |
| C3 | Beth Shinn, Forscherin | B5 | nur Ton |
| C4 | Mike Crapo, Senator, Republikaner | B7 | |
| C5 | Bernie Moreno, Senator, Republikaner | B8 | Partei erst ab dem Parteienvergleich zeigen. Wortlaut stammt aus automatischen Untertiteln |
| C6 | Gary Marcus und Senator John Kennedy | B9 | Datum (Mai 2023) einblenden. Kennedy sagt danach, er sei nicht sicher, ob er zustimmt |
| C7 | Katie Fahey | B12 | nur Ton |

Aufnahmen aus dem Kongress nie in oder direkt neben eine Werbestelle setzen und nie mit einer Wahlempfehlung verbinden.

## Zeitkritisch: vor der Stimme und noch einmal vor dem Veröffentlichen prüfen
- **Aktienverbot für Abgeordnete:** Abstimmung vom 9.12.2026 (242 zu 177, zwei Drittel nötig). Der neue Kongress begann am 3.1.2027. Der künftige Sprecher will ein Verbot bis 30. Januar durchs Haus bringen. Kommt vorher eine neue Abstimmung, stimmt der Schluss des Films nicht mehr.
- **Rente:** Moreno und Warren arbeiten laut eigener Ankündigung (Juni 2026) an einem gemeinsamen Gesetz. Ein Entwurf war Ende Dezember nicht zu finden.
- **#129 öffentlich?** Sonst muss „in this video“ im Abspann raus.
- **6. Januar** ist der Jahrestag des Sturms auf das Kapitol. Nichts im Film spielt darauf an, das soll auch in Bild und Beschreibung so bleiben.

## Regeln, die hier besonders gelten
- **Fair bleiben, auch im Bild:** keine Wahlempfehlung, keine Partei als Gegner, alle Parteien gleich groß und in gleicher Machart, keine Karikaturen und keine Porträts von Politikern, keine Farbe Rot als Wertung.
- **Nie sagen oder zeigen,** dass die Demokraten gegen ein Aktienverbot sind. Sie wollen ein strengeres. Weitere Sätze dieser Art stehen im Faktenzettel unter „Never say“.
- **Ich-Erzähler** ist gewollt und geht vor REGELN §1.6.
- **Privatpersonen, denen etwas Schlimmes passiert ist, bleiben anonym:** Die Frau in Ohio bekommt keinen Namen, keinen Ort, kein Alter. Trinity nur mit Vornamen.
- **Die drei KIs** müssen als Claude, ChatGPT (Astra) und Gemini erkennbar sein, mit dem gemeinsamen Satz aus #129 (im Bausatz auf main).
- Schätzungen der KIs im Bild als „AI estimate“ kennzeichnen (280 Dollar, Miete, Nachhilfe).
- Motive vorher mit `films/MOTIVE.md` abgleichen. Der Stimmzettel muss anders aussehen als in #118, #120, #129 und #130. Keine Küche, kein Tisch, kein Kaffee.

## In die Beschreibung, nicht in den Film (REGELN §1.10)
Claude ist von Anthropic, dieser Film entstand mit Claude, und drei der sechs Gesetze stammen von Claude. Die Abstimmung lief ohne Namen. Gemini hat beim ersten Anlauf nur zusammengefasst, deshalb zählt der zweite. Gemini hat beim Parteienvergleich keine Zahlen genannt.

## Erste Fassung (verworfen)
vo-v1 bis vo-v8, `GERUEST.md`, `faktenzettel.md`, `kritik.md`, `regelcheck.md`, `PROGRAMM.md`, `AUSWERTUNG.md`, `gespraeche/` und die Dateien in `code/audio/` gehören zum ersten Durchgang von Lino. Sie bleiben als Nachweis liegen, nichts davon gilt für den Film.
