# #105 · Kritik zu Skript v1 („Hinton: AI Will Break the Banks“)

Kritiker (Fable 5.2) · Stand 16.12.2026 · Geprüft als normaler Zuschauer (45 Jahre, am Fernseher, kennt den Kanal nicht) und streng nach `regeln/REGELN.md`. Leitgedanke: „He protects his money. Who protects the bank?“

Gelesen: `regeln/REGELN.md` (ganz), dazu `regeln/hook-bauplan.md`, `regeln/clip-schritt.md`, `regeln/sponsoren-aktiv.md`. Aus dem Projektordner, nur gelesen: `faktenzettel.md` als einzige Faktenquelle, `geruest-v1.md`, `clips-kandidaten.md`, `stopp1.md` mit den am Original geprüften Hinton-Zitaten, `stopp2-leitgedanken.md`. Dann `skript-v1.md`. Gegen die Sprechtexte früherer Filme geprüft (`films/*/skript/vo*.txt`, besonders #19, #25, #79, #88, #90). In `/mnt/project-files` wurde nichts geschrieben.

Zeitmarken: 145 Wörter pro Minute plus geschätzte Clip-Längen (K1 8 s, K3 12 s, K4b 9 s, K2 6 s), auf die Sekunde abgerundet. Eine Marke nennt den Beginn des Satzes, wenn nichts anderes dabeisteht. Marken zu v1 gelten für `skript-v1.md`, Marken zu v2 für `skript-v2.md`. Der Auftrag nennt K1 „bei 0:14“; gerechnet beginnt der Clip bei 0:13,7.

Prüfskript `tools/regel_check.py`:

- Sprechtext von v1: 1.486 Wörter, 0 HART, 1 Hinweis. Der Hinweis ist der Ich-Satz im Kurs-Satz, die erlaubte Ausnahme nach §1.6.
- Sprechtext von v2: 1.492 Wörter, 0 HART, derselbe eine Hinweis.
- `skript-v2.md` als ganze Datei, wie im Auftrag verlangt: 0 HART, derselbe Hinweis. Das Prüfskript zählt dort die Notizen mit (rund 5.500 Wörter), die Wortzahl ist dann kein Maß.
- Textsuche in `skript-v2.md`: „subscribe“ 2 Treffer, „pinned comment“ 1 Treffer direkt nach „I will share my knowledge soon.“, `[MID-ROLL]` 3 Treffer, Clip-Marken 4.

**Note v1: 8 von 10.**

**Regel-Check v1: 46 von 62 Punkten erfüllt, 13 teilweise, 0 nicht erfüllt, 3 offen.** Tabelle in Abschnitt 1.

**Regel-Check v2: 55/62, Abweichungen:** Vier Punkte bleiben bewusst bei „teilweise“: Zuschreibung im Satz bei Fakten mit mittlerer Sicherheit (§1.2), drei kurze Rückgriffe auf #19, #79 und #90 (§2.5), die Chronik Ghana, USA, Notenbank in Akt 2 (§3.3a), keine Szene mit Menschen in Akt 4 (§3.5). Drei Punkte sind offen, weil sie nicht am Text hängen: Personen-Check für Warsh und Bailey, alle vier Clips sind noch ungehört, Thumbnails gibt es noch nicht.

Die Änderungen sind eingearbeitet: `skript-v2.md` (1.492 Wörter, etwa 10:52).

## Kurzurteil

v1 ist ein gutes Skript und nah an der Hörfassung. Der Hook folgt der Tabelle aus §4: Titelworte im ersten Satz, die Person in zehn Wörtern, Hintons Stimme als Beleg, dann das eigene Geld, eine Frage nach 66 Wörtern. „Seven hundred attackers, working together. And not one of them spoke up.“ ist das stärkste Staunen des Films. Die Mitte hat eine echte Uhr („Most of a year. Then almost nothing.“). Akt 3 ist der nützlichste Teil: „A hack is not a bankruptcy.“ nimmt man mit, und jeder Rat sagt, wovor er schützt. „You can split your money. A bank cannot split itself.“ ist die beste Wendung und trägt den Leitgedanken. Akt 4 ist eine Kette aus but und so, keine Liste, und jede der drei Lösungen endet mit einer klaren Forderung.

Die Faktentreue ist hoch. Jede gesprochene Zahl stimmt mit dem Faktenzettel überein. Die drei heiklen Stellen sind sauber formuliert: Maryland („Its governor's order speaks of A.I.-driven incidents. Investigators have not confirmed that yet.“), die 17 Staaten („an unnamed official told the Associated Press“) und die Zeitlinie (Hinton reagiert nirgends auf Ereignisse nach seinem Interview). Abo-Aufrufe, Kurs-Satz, Werbe-Haken, Clip-Regeln und Bann-Liste sind sauber.

Drei Dinge kosten Punkte:

1. **Die teuerste Stelle verschenkt zweimal Zug (0:35 bis 1:11).** Bei 0:43 sagt der Sprecher noch einmal, was der Clip 25 Sekunden vorher gesagt hat („An attack designed by a machine, in a way no human understands“ nach „design attacks that we don't understand“). Eine Wendung in kurzen Schlägen fehlt dort. Und der zweite Satz nach dem Hook ist ein Rückblick mit Zeitangabe: „When Hinton gave his warning, around the middle of this year, a preview had just played out.“ (1:01 bis 1:08). Genau dort, wo der Kanal in 15 von 15 Filmen am meisten verliert, erfährt der Zuschauer, dass die Nachricht ein halbes Jahr alt ist, und wird zu einer KI-Firma geführt, ohne dass das Wort Bank fällt.
2. **Zwei Sätze sagen etwas anderes, als die Belege decken, und eine Stelle lässt sich falsch lesen.** „Because of what independent examiners found in the records.“ (1:58) macht den Prüfbericht vom 26. August zu Hintons Grund. Ob das Interview davor oder danach aufgezeichnet wurde, ist nicht belegt. Der Rat im Schluss „Keep a second account.“ (10:01) ist nicht der Rat aus Akt 3: Ein zweites Konto bei derselben Bank schützt vor keinem Ausfall. Und der Einwand der Bank of England (Brief vom 9. Juli) steht direkt hinter einem Vorfall, der erst am 16. Juli bekannt wurde, als hätte sie ihn kommentiert.
3. **Zahlen, lange Sätze und das fehlende „du“ ballen sich an wenigen Stellen.** Zwei Zahlen binnen zehn Sekunden bei 1:27 und 1:37 (tausend, siebenhundert). Vier Zahlen in einer halben Minute bei 3:00 bis 3:29. Zwei Schachtelsätze mit 28 und 25 Wörtern (2:32 und 3:33). Ein Rückbezug über zweieinhalb Minuten und eine Werbepause hinweg („that December attack“, 6:48). Und in Akt 4 kommt der Zuschauer zweieinhalb Minuten lang nicht vor (7:26 bis 9:57).

**Die fünf wichtigsten Änderungen** (Original und fertiger Satz zu jeder in Abschnitt 10):

1. **Die erste Minute bis 1:10 ist geschärft.** Bei 0:42 stehen jetzt zwei kurze Schläge vor dem Satz über den Angriff („Not a robbery. Not a crash.“, aus der Hook-Variante B des Texters). „By his own account“ ist weg. Akt 1 beginnt ohne Rückblick: „A preview has already played out. Not at a bank. It began inside OpenAI, the company behind ChatGPT.“
2. **Die Zeitlinie ist hörbar und steht dort, wo man sie braucht.** Der Zeitanker ist von 1:01 nach 3:39 gewandert, direkt vor die Frage: „Hinton gave his warning around the middle of this year. So what has happened to banks since?“ Die Einblendungen zu K1 und K2 tragen „recorded mid-2026“. Die Einblendung zur Bank of England sagt, dass der Brief vor dem Bekanntwerden des Vorfalls geschrieben wurde.
3. **Zwei Sätze sind an die Belege angepasst.** Der Prüfbericht ist nicht mehr Hintons Grund („Because of one detail. No agent had told a human. Independent examiners checked the records: only a handful even considered it.“). Der Schluss-Rat stimmt sachlich („Keep an account at a second bank.“).
4. **Weniger Zahlen, kürzere Sätze.** Zwei Zahlen sind gestrichen (die tausend Agenten; „seven out of ten“ heißt jetzt „most“, die 70 % stehen im Bild). Zwei Schachtelsätze sind geteilt. Neun statt elf gesprochene Zahlen, der längste Satz hat 23 statt 28 Wörter.
5. **Bank und „du“ bleiben im Ohr.** „Not at a bank.“ (1:05), „to banks since“ (3:43), „It showed in America this December“ statt des Rückbezugs (6:48), „your bank“ in Akt 4 (7:41), drei eindeutige Schritte im Schluss (9:59). Das Thesenbild bei 0:00 nennt Hinton („HINTON: AI WILL BREAK THE BANKS“).

## 1 · Regel-Checkliste (62 Punkte, v1 und v2)

Zeiten in der Spalte „Befund v1“ sind Zeiten von v1.

| Regel | v1 | Befund v1 | v2 |
|---|---|---|---|
| §1.1 Staunen ist die Handlung | erfüllt | Minute 1: „And he keeps his savings in three different banks.“ Akt 1: „And not one of them spoke up.“ (2:08). Akt 2: „Most of a year. Then almost nothing.“ (3:16), „Superintelligence. From the head of the Federal Reserve.“ (4:49). Akt 3: „A hack is not a bankruptcy.“ (5:59). Akt 4: „some agents tried to falsify their own records“ (8:25). | erfüllt |
| §1.2 Kein Bericht-Ton, Quellen ins Bild | teilweise | Zuschreibung im Satz bei 0:37 („By his own account“), 1:58 („what independent examiners found in the records“), 3:33 („Google's security team reported a first“), 4:08 („an unnamed official told the Associated Press“), 9:20 („the Financial Times reports“). Die Datumszeilen „Late November, Ghana.“ und „Early December, the United States.“ trägt das Präsens. | teilweise, bewusst. 0:37 ist bereinigt. Die Zuschreibung bleibt, wo ein Fakt mit mittlerer Sicherheit sie braucht (17 Staaten, Financial Times) oder die Quelle selbst handelt (Google, die Prüfer). |
| §1.3 Hoffnung, keine Angst, kein Hype | erfüllt | Jede Bedrohung bekommt im selben Akt eine Wirksamkeit: „Within days, they were locked out.“ (1:45), „Its maker has kept that model from public release.“ (3:29), „no sign that deposits were touched“ (3:59), „no saver has lost a penny of insured money“ (5:24), „The bank's guardians have started.“ (7:28). Kein Hype-Wort, kein Ausbruch-Drama im Hook. | erfüllt |
| §1.4 Blick nach vorn, Geschichte höchstens ein Satz | erfüllt | Zwei Belege aus der Geschichte, je ein Satz: Finanzkrise (5:36), Kuba-Krise (9:05). Keiner in den ersten zwei Minuten. | erfüllt |
| §1.5 Hauptperson „du“, echte Person nur, wenn sie trägt | erfüllt | Hinton trägt den Film wirklich (Warnung, Beispiel, Rat, drei Lösungen, Hoffnung). „you“ im Hook (0:21 bis 0:35), an jeder Akt-Fuge (2:44, 2:58, 7:17) und durch Akt 3. Lücken: 0:35 bis 2:44, 3:00 bis 5:01, 7:26 bis 9:57. | erfüllt. „your bank“ neu bei 7:41, die Lücke in Akt 4 schrumpft auf 7:45 bis 9:56. |
| §1.6 Keine Ich-Sätze | erfüllt | Nur der Kurs-Satz. Hintons „I think“ steht in Anführungszeichen oder im Clip. | erfüllt |
| §1.7, §1.7a Fairness, Lösungen klar vertreten | erfüllt | Keine Partei, kein Bösewicht. OpenAI bekommt die eigene Einordnung („warning shot“) und die eigene Bremse (Trainingslauf angehalten). Klare Forderungen: „It should pass.“ (8:21), „It should be the rule, not a favor.“ (8:46), „It should exist before the day it is needed.“ (9:28). | erfüllt |
| §1.9a Aussagen von Promis kritisch | erfüllt | „Is that fair? Hinton is no banker. He is an A.I. researcher making a forecast.“ (2:26), dazu der Einwand der Bank of England und das Urteil „still a forecast“ (9:44). | erfüllt |
| §1.10 Keine Offenlegung im Film | erfüllt | Keine. Für die Beschreibung vormerken: Der Film nutzt einen Anthropic-Fakt (Einblendung bei 3:29). | erfüllt |
| §2.2 Ein Leitgedanke, höchstens eine Metapher | erfüllt | „It protects a saver. It does not protect the bank.“ Eine Metapher: die Uhr (2:44, 6:09). | erfüllt |
| §2.3 Leitgedanke ohne Rechenbeispiel | erfüllt | Braucht keine Zahl und keine Erklärung. | erfüllt |
| §2.4 Kernsatz klingt im Hook an und kehrt zurück | erfüllt | 0:54 und 10:16: „Splitting your savings protects you. Only all of us can protect the bank.“ | erfüllt |
| §2.5, §2.5g Keine Wiederholung früherer Filme | teilweise | Drei kurze Rückgriffe. Die Einlagensicherung mit 250.000 Dollar und „kein Cent verloren“ steht fast wortgleich in #19 („no one has lost a single cent of insured money“). Den Agenten-Vorfall und die Gespräche zwischen Washington und Peking streift #79. Prüfer von außen fordert #90. Kein Hinton-Zitat ist schon verbraucht (#25: Radiologen, #79: ein anderer Clip). | teilweise, bewusst belassen. Jeder Rückgriff hat hier einen neuen Dreh: pro Bank aufteilen, keiner meldete es, Kanal noch nicht gebaut, Prüfer ohne Bezahlung. |
| §2.5b Recherche aktuell | erfüllt | Alles von 2026. Älter sind nur Hintons drei Banken (2025 und 2026 belegt) und der Kanada-Satz, der Geschichte ist. | erfüllt |
| §2.5c Keine Medizin-Station | erfüllt | Keine. | erfüllt |
| §2.5f Personen-Check | offen | Für Hinton liegt er vor (Faktenzettel H, ohne Fund). Für Warsh (K3) und Bailey (K4b) fehlt er. | offen |
| §2.5h Fremden-Test | erfüllt | Drei Antworten in Abschnitt 5, alle stark. | erfüllt |
| §3.1 Fragen-Kette, große Antwort im letzten Fünftel | erfüllt | Jede Station beantwortet eine Frage und öffnet die nächste (Tabelle in Abschnitt 4). Die Hauptfrage kehrt bei 9:41 zurück und bekommt ihr Urteil. Das letzte Fünftel beginnt bei 8:39. | erfüllt |
| §3.2 Uhr in der Mitte | erfüllt | Die Zeit zum Schließen einer Lücke schrumpft (3:00 bis 3:19). Danach die Chronik seit der Warnung: Ende November, Anfang Dezember, dieselbe Woche. | erfüllt |
| §3.3 Spannungsmotor, neue Frage alle 60 bis 90 s | erfüllt | Elf Fragen der Erzählung. Größter Abstand 89 s (5:59 bis 7:28), dazwischen zwei Wendungen (6:29, 7:14). | erfüllt, unverändert 89 s |
| §3.3a Nie als Aufzählung | teilweise | Akt 2, 3:46 bis 4:37: Ghana, USA und Notenbank stehen als Chronik nebeneinander, verbunden durch das Datum, nicht durch but oder therefore. Jede Station endet aber mit einer Wendung („no sign that deposits were touched“, „have not confirmed that yet“). Akt 4 ist als Kette gebaut. | teilweise, belassen. Die Chronik ist eine Leiter (fern, nah, ganz oben) und dauert 65 s. |
| §3.3b Ein roter Faden, wenige Sprünge | erfüllt | Hinton trägt jeden Akt. Ortswechsel sind kurz und angesagt. Zwei harte Sprünge: 1:01 bis 1:11 (Zeit, Ort und Thema zugleich) und 6:48 (Rückbezug über die Werbepause). | erfüllt, beide Sprünge sind geglättet |
| §3.3c Klickfrage ehrlich beantworten, Rahmen prüfen | erfüllt | „That A.I. will break them is still a forecast. But the danger he names is real“ (9:44). Der Rahmen wird geprüft: Sein Plan schützt den Sparer, nicht die Bank. | erfüllt |
| §3.3d Zuerst das Persönliche, das Systemische später | teilweise | Das Systemische steht am Schluss (Akt 4), das ist richtig. Nach dem Hook kommt aber ein Ereignis bei einer KI-Firma. Zwischen 0:58 und 2:20 fällt das Wort Bank nicht, zwischen 0:35 und 2:44 kein „you“. Der persönliche Teil beginnt bei 5:00. | erfüllt, mit Restrisiko (Abschnitt 8). „Not at a bank.“ bei 1:05 sagt offen, wohin es geht. Die Reihenfolge bleibt wie im Gerüst. |
| §3.5 Lösungen als zweiter Akt, mit Menschen in Szenen | teilweise | Akt 4 hat Rollen (Insider, Prüfer, Rivalen), keine Szene mit einem Menschen. Akt 2 hat eine („Customers of several banks open their apps, and transfers stall.“). Die Zweifel sind gebündelt, ein ehrlicher Moment pro Akt. | teilweise. Im Text nicht ohne Umbau lösbar. Im Bild lösen: die Tage der Prüfer im Labor als Szene. |
| §3.8 Ende nicht ankündigen, letzter Satz ist Bild oder Kernsatz | erfüllt | „Somewhere on a bank's computer sits a number with your name on it. It is worth guarding together.“ greift 0:27 auf. | erfüllt |
| §3.8 Abo-Aufruf zweimal, mit Mission, als Frage, nie im Hook | erfüllt | 7:05 nach der Auflösung von Akt 3, 10:22 nach dem Kernsatz. Textsuche: 2 Treffer. | erfüllt (7:05 und 10:24) |
| §3.8 Kurs-Satz im festen Wortlaut direkt nach dem zweiten Aufruf | erfüllt | „Want to learn how films like this are made? I will share my knowledge soon. The waitlist is in the pinned comment.“ (10:33). 1 Treffer. | erfüllt (10:35) |
| §3.9 Drei Werbe-Haken, Lage | erfüllt | 2:58, 5:00, 7:28. Abstände 2:03 und 2:28, der letzte 201 s vor dem Ende. Keiner im Clip oder im Abo-Aufruf. | erfüllt (2:55, 5:00, 7:28; Abstände 2:05 und 2:28; 204 s) |
| §3.9 Jeder Haken ist eine echte offene Frage | erfüllt | „So how much time does your bank get?“, „Hinton's answer is three banks. Does that actually work?“, „So who protects the bank?“ Jede Antwort braucht den nächsten Abschnitt (Abschnitt 4). | erfüllt |
| §3.10 Schluss mit Weg nach vorn | teilweise | Die drei Forderungen sind klar (10:08 bis 10:16). Die drei eigenen Schritte tragen allein nicht: „Check your limit. Keep a second account. Report fast.“ (10:00). Welche Grenze, was melden? „second account“ ist sachlich schief. | erfüllt |
| §4 0 bis 3 s | erfüllt | „Geoffrey Hinton thinks A.I. will break the banks.“ Titelworte, stumm verständlich mit der These im Bild. Im Thesenbild fehlte der Name. | erfüllt. Bild: „HINTON: AI WILL BREAK THE BANKS“ |
| §4 3 bis 30 s: Szene mit dem Zuschauer, dann eine Hauptfrage | erfüllt | Person in zehn Wörtern, Clip als das Ereignis selbst, dann „Now think of your money. Your paycheck. Your savings. It isn't cash in a vault. It's a number on a bank's computer.“ | erfüllt |
| §4 Kein Zitat-Wechsel vor 0:30 (Clip K1 bei 0:13) | erfüllt | Der Clip ist kein Wechsel zu einer dritten Stimme. Hinton ist das Subjekt von Satz 1, sein Satz vor der Kamera ist das Ereignis. Begründung und Bedingungen in Abschnitt 2. | erfüllt |
| §4 Hauptfrage bis etwa 35 s und 80 Wörter | erfüllt | „So is he right, and would three banks even save you?“ endet bei 0:35 nach 66 Wörtern. Eine Frage mit zwei Hälften, beide werden beantwortet (9:41 und 5:00). | erfüllt |
| §4 30 bis 50 s: harte Wendung, nicht erklären | teilweise | „His banks are not weak. … He splits his savings anyway.“ ist die richtige Wendung. Danach wiederholt 0:43 bis 0:51 den Clip in anderen Worten. „By his own account“ ist eine Quellenformel mitten im Schlag. | erfüllt: „Because he sees a new kind of danger. Not a robbery. Not a crash. An attack designed by a machine, in a way no human understands.“ |
| §4 50 bis 60 s: erster Gewinn | erfüllt | „And notice what his plan does. It protects a saver. It does not protect the bank.“ (0:51 bis 0:58). Ein Teilstück der Antwort, das die nächste Lücke öffnet. | erfüllt |
| §4 Verbote in Minute 1 | teilweise | Eine Zahl (drei), eine Frage, keine Jahreszahl, kein Fahrplan. Aber direkt an der Marke steht ein Rückblick mit Zeitangabe (1:01 bis 1:08), je nach Sprechtempo noch in der ersten Minute, und gleich danach eine Firma. | erfüllt: „A preview has already played out. Not at a bank. It began inside OpenAI, the company behind ChatGPT.“ |
| §4, §15.4 Titel bis 0:45 eingelöst, Gegentest | erfüllt | Bei 0:21 hat der Zuschauer Hintons Satz in dessen Stimme gehört und kennt die drei Banken. Gegentest bestanden (Abschnitt 2). | erfüllt |
| §5.1 Für das Ohr | teilweise | 169 Sätze, im Schnitt 8,8 Wörter, 87 % mit höchstens 15. Zwei Schachtelsätze: 28 Wörter bei 2:32 (Bank of England), 25 Wörter bei 3:33 (Google). | erfüllt. Längster Satz 23 Wörter, Schnitt 8,5. |
| §5.1 Höchstens etwa eine Zahl pro Minute, rund | teilweise | Elf gesprochene Zahlen in 10:50, genau an der Grenze, und geballt: zwei binnen zehn Sekunden (1:27 und 1:37), vier in 29 Sekunden (3:00 bis 3:29). „seven out of ten“ ist eine Zahl zum Rechnen. | erfüllt. Neun Zahlen, 0,8 pro Minute. |
| §5.2 Bann-Liste | erfüllt | Kein Treffer. | erfüllt |
| §5.4 „A.I.“, Regie-Tags, kein Flüstern | erfüllt | Durchgehend „A.I.“. Tags: calm, curious, thoughtful, warm, pause. | erfüllt |
| §5.5 Länge 1.300 bis 1.500 Wörter, 15 s Schlussbild | erfüllt | 1.486 Wörter, etwa 10:50. Schlussbild notiert. | erfüllt (1.492, etwa 10:52) |
| §6.1 Titel-Einlösung bis 1:30, konkret | erfüllt | Stimme bei 0:13, Ort bei 1:08 (OpenAI), Ereignis ab 1:27, wörtlich „major banks will get taken down“ bei 2:20. | erfüllt (2:18) |
| §6.2 Ein Mitnehm-Fakt pro Akt | erfüllt | Sieben Punkte, zwei davon im letzten Drittel (Abschnitt 5). | erfüllt |
| §6.3 Kenner-Test | erfüllt | Neu auch für den, der das Original-Interview kennt: nur eine Handvoll Agenten erwog überhaupt, es zu melden; die Uhr; ein Hack ist keine Pleite; der gemeinsame Dienstleister; der Stand des Krisenkanals. Hintons Thesen sind ihm zugeschrieben. | erfüllt |
| §6.4 Zweifel dosieren, dann urteilen | erfüllt | Ein ehrlicher Moment pro Akt, danach das Urteil: „Not yet. But …“ (2:44), „Partly, yes.“ (5:00), „On paper.“ (9:19), „A sound habit, with limits.“ (9:55). | erfüllt |
| §6.5 Rat sagt, wovor er schützt | teilweise | In Akt 3 vorbildlich („That protects you from a lockout.“, „your loss is capped at fifty dollars“). Die Kurzform im Schluss verliert das und ist an einer Stelle schief („second account“). | erfüllt |
| §6.6 Staunen-Probe | erfüllt | Minute 1 und jeder Akt (Abschnitt 5). Akt 4 hat das schwächste Staunen. | erfüllt |
| §6.7 Fremden-Test | erfüllt | Alle drei Antworten stark (Abschnitt 5). | erfüllt |
| §7 Anzahl, Länge, Anteil | erfüllt | 4 Clips, je 6 bis 12 s, zusammen 35 s = 5,4 %. | erfüllt |
| §7 Pro Quelle, Abstand | erfüllt | FLI: zwei Clips, 14 s. Zwischen zwei Clips mindestens 110 s eigener Film. | erfüllt |
| §7 Einordnungssatz, ORIGINAL FOOTAGE, ganzer Satz | erfüllt | Jeder Clip hat seinen Satz davor und endet mit einem vollständigen Satz. | erfüllt. K1 und K2 tragen jetzt „recorded mid-2026“. |
| §7 Clips am Original geprüft | offen | Musik unter dem FLI-Interview ist ungeprüft. Die Zeitmarken für Fed und Bank of England sind geschätzt. Das Fed-Transkript ist vorläufig. | offen |
| §8 Titel-Form | erfüllt | 31 Zeichen, Name und „AI“, Verb mit Haltung, kein „could“, keine Frage. | erfüllt |
| §8.4 Titel verspricht nichts, was der Film nicht einlöst | erfüllt | Der Titel ist schärfer als Hintons Wortlaut („a good chance“). Der Film fängt das auf: wörtliches Zitat bei 2:20, Urteil „still a forecast“ bei 9:44. Der Titel ist freigegeben. Hinweis in Abschnitt 11. | erfüllt |
| §9.5 Erstes Bild zeigt das Thumbnail-Motiv | erfüllt | Bildnotiz bei 0:00. | erfüllt, jetzt mit Namen nach §9.8 |
| §9 Thumbnails | offen | Noch nicht gebaut. Hinweis: Die Bildtext-Idee „AI CAN HACK YOUR BANK“ aus Stopp 1 verspricht mehr, als der Film zeigt (§9.6). | offen |
| Fakten: jede Aussage vom Faktenzettel gedeckt | teilweise | Alle Zahlen stimmen (Abschnitt 6). Zwei Sätze sind nicht gedeckt: 1:58 (Prüfbericht als Hintons Grund) und 10:01 („second account“). | erfüllt |
| Fakten: keine Überzeichnung | erfüllt | Maryland, 17 Staaten, Ghana, Protokolle, Prognose: alles richtig dosiert (Abschnitt 6). | erfüllt |
| Fakten: Zeitlinie | teilweise | Hinton reagiert nirgends auf Ghana, Maryland oder Warsh. Aber der Zeitanker steht bei 1:01 an der falschen Stelle und fehlt bei 3:44, wo man ihn braucht. Die Clip-Einblendungen nennen die Aufzeichnung nicht. Der Brief der Bank of England steht hinter einem Vorfall, den er nicht kennen konnte. | erfüllt |

## 2 · Hook v1, Sekunde für Sekunde

| Zeit | Satz | Was der Zuschauer hört |
|---|---|---|
| 0:00 | „Geoffrey Hinton thinks A.I. will break the banks.“ | Titelworte im ersten Satz. Mit der These im Bild auch stumm verständlich. Wer Hinton nicht kennt, hat drei Sekunden lang nur einen Namen. Das ist kurz genug. |
| 0:03 | „He helped invent modern A.I. He holds a Nobel Prize. And he keeps his savings in three different banks.“ | Wer der Mann ist, in zehn Wörtern. Das ist kein Lebenslauf, es ist der Grund, ihm zuzuhören. Der dritte Satz ist das erste Staunen: So jemand verteilt sein Erspartes. |
| 0:11 | „His reason, in his own words.“ | Übergabe in sechs Wörtern. Kürzer geht es nicht. |
| 0:13 | Clip K1: „These things can design attacks that we don't understand or they will be able to soon. I just don't think the banking system's safe.“ | Der Beleg. Acht Sekunden, zwei vollständige Sätze, der zweite ist das Titelversprechen in seiner Stimme. „These things“ ist durch Satz 1 gedeckt. |
| 0:21 | „Now think of your money. Your paycheck. Your savings. It isn't cash in a vault. It's a number on a bank's computer.“ | Jetzt geht es um mich. Fünf kurze Sätze, ein klares Bild, kein Fachwort. „a number on a bank's computer“ kehrt im letzten Satz des Films zurück. |
| 0:30 | „So is he right, and would three banks even save you?“ | Eine Frage mit zwei Hälften, nach 66 Wörtern. Die erste Hälfte ist die Klickfrage, die zweite mein Einsatz. „even“ deutet an, dass die Antwort nicht einfach ja ist. |
| 0:35 | „His banks are not weak. By his own account, they are safe and well regulated.“ | Der Anfang der Wendung. „By his own account“ ist eine Formel aus dem Bericht und bremst den Schlag. |
| 0:41 | „He splits his savings anyway.“ | Der beste Satz des Hooks. Fünf Wörter. |
| 0:43 | „Because he sees a new kind of danger. An attack designed by a machine, in a way no human understands.“ | Hier höre ich zum zweiten Mal, was der Clip gesagt hat. An der teuersten Stelle steht eine Wiederholung. |
| 0:51 | „And notice what his plan does. It protects a saver. It does not protect the bank.“ | Der erste Gewinn und der Leitgedanke. Das ist neu, das hat Hinton nicht gesagt, und es öffnet die große Frage des Films. Sehr gut. |
| 0:58 | „That danger is no longer just theory. When Hinton gave his warning, around the middle of this year, a preview had just played out. It began inside OpenAI, the company behind ChatGPT.“ | „no longer just theory“ zieht. Der nächste Satz nimmt den Zug wieder heraus: ein Nebensatz mit Zeitangabe, Vorvergangenheit, und die Nachricht ist plötzlich ein halbes Jahr alt. Danach eine Firma. Das ist die riskanteste Stelle der ersten 90 Sekunden. |

**Ist der Clip K1 bei 0:13 ein Zitat-Wechsel vor 0:30?** Der Form nach wechselt die Stimme. Gemeint ist mit dem Verbot in §4 aber etwas anderes, und der Clip ist an dieser Stelle in Ordnung. Fünf Gründe:

1. Das Verbot nennt als Beispiel „The man running one of those labs said …“. Das ist der Wechsel weg vom Zuschauer hin zu einem Dritten, den man noch nicht kennt. Hier ist Hinton das Subjekt des ersten Satzes und des Titels. Es kommt keine neue Quelle dazu.
2. Die Tabelle in §4 erlaubt zwischen 3 und 30 s ausdrücklich einen Clip, „wenn er das Ereignis selbst zeigt“. Das Ereignis dieses Films ist, dass Hinton das sagt.
3. §4 verlangt bei Nachrichten den Einstieg „mit der Nachricht, der Person und der Frage ‚stimmt das?‘“. Genau das tut der Hook: Nachricht (0:00), Person (0:03), ihr Satz (0:13), „is he right“ (0:30).
4. `clip-schritt.md` erlaubt einen Clip in den ersten 60 s, „wenn er das Titelversprechen belegt“. `hook-bauplan.md` setzt den Beweis auf 5 bis 20 s („echter Clip“) und nennt als beste Minute des Kanals eine mit Clip, dann drei kurzen Schlägen, dann der Frage.
5. Zwischen 0:30 und 1:00 wäre der Clip ein HART-Fund (§15.4). Vor 0:30 ist also der einzige Platz, an dem die erste Minute Hintons Stimme haben kann.

Der Preis: Mein eigenes Geld kommt erst bei 0:21. Der Zuschauer ist neun Sekunden in der Szene, bevor die Frage kommt. Das reicht, weil die Szene aus fünf sehr kurzen Sätzen besteht.

Bedingungen, damit das Urteil hält: Der Clip bleibt bei höchstens 8 s. Unter dem Interview liegt keine Musik (sonst wäre es nur eine Zitatkarte, und eine vorgelesene Karte bei 0:13 ist schwächer als Variante B). Die Übergabe bleibt bei sechs Wörtern. Die Szene mit dem eigenen Geld folgt ohne Atempause. Empfindet Jakob den Clip beim Hören trotzdem als Bruch, ist Variante B fertig.

**Wo steige ich in der ersten Minute aus?** An zwei Stellen ist das Risiko erhöht: 0:43 bis 0:51 (die Wiederholung) und 1:01 bis 1:11 (Rückblick und Firma). Bei 0:13 ist es klein, wenn der Ton des Interviews sauber ist.

**Gegentest nach 60 Sekunden (§4):** Ein Fremder weiß, worum es geht (ein Nobelpreisträger, der KI miterfunden hat, glaubt, dass KI Banken zu Fall bringt, und verteilt sein Erspartes). Er weiß, warum es echt ist (der Mann sagt es selbst in die Kamera). Er weiß, welche Frage offen ist (Hat er recht, und würden drei Banken mich retten?). Bei 0:45 hat er einen stärkeren Grund zu bleiben als bei 0:30: Die Banken sind sicher, und er teilt trotzdem. Bestanden, in v2 deutlicher.

**Titel bis 0:45 eingelöst (§15.4)?** Ja. Bei 0:21 ist der Satz „I just don't think the banking system's safe.“ in Hintons Stimme gefallen.

**Ohne Bild verständlich?** Ja. Kein Satz braucht das Bild.

**Welche Variante?** Es bleibt bei A. B ist die Ausweich-Fassung, wenn K1 nur als Karte geht. Wird B gebaut, dort „By his own account“ genauso ersetzen wie in A. C verbraucht den kurzen Clip K1b im Hook und macht den stärkeren Satz von K1 zu einem vorgelesenen Zitat. Außerdem steht in C zwischen 0:45 und 0:55 ein vager Satz („The guardians of the world's money now voice the same worry.“). Alle drei Varianten laufen mit dem Rest von v2 ohne HART-Fund (A 1.492, B 1.510, C 1.501 Wörter).

**So ist es in v2:** 0:35 „His banks are not weak. He calls them safe and well regulated.“ · 0:40 „He splits his savings anyway.“ · 0:42 „Because he sees a new kind of danger. Not a robbery. Not a crash. An attack designed by a machine, in a way no human understands.“ · erster Gewinn 0:53 bis 0:59 · 0:59 „That danger is no longer just theory. A preview has already played out. Not at a bank. It began inside OpenAI, the company behind ChatGPT.“

## 3 · Minute für Minute: Wo steigt der 45-Jährige am Fernseher aus?

Zeiten von v1. Risiko: niedrig, mittel, hoch.

| Zeit | Was passiert | Risiko | Befund | v2 |
|---|---|---|---|---|
| 0:00–0:35 | Titel, Person, Clip, mein Geld, Frage | niedrig | Leicht zu folgen, sofort relevant. | unverändert |
| 0:35–0:58 | Wendung und Leitgedanke | mittel | Wiederholung des Clips bei 0:43, Quellenformel bei 0:37. | zwei kurze Schläge, Formel gestrichen |
| 0:58–1:11 | Einstieg in Akt 1 | hoch | Rückblick mit Zeitangabe, dann eine Firma, kein Wort über Banken. Wer wegen seines Geldes geklickt hat, fragt sich hier, ob er im richtigen Film ist. | ohne Rückblick, „Not at a bank.“ sagt es offen |
| 1:11–1:54 | Die Test-Arena | niedrig | Als Szene erzählt („Picture a sealed test arena.“), Fachwort sofort erklärt („programs that plan and act on their own“). Kleine Delle: zwei Zahlen kurz nacheinander (tausend, siebenhundert). | eine Zahl |
| 1:54–2:26 | Keiner meldet es, Hintons Satz | niedrig | Das beste Staunen des Films. Der Satz über die Prüfer (1:58) schiebt die Auflösung knapp vier Sekunden hinaus. | „Because of one detail.“, die Auflösung kommt sofort |
| 2:26–2:58 | Einwand, Uhr, Frage vor der Werbung | mittel | Ein Satz mit 28 Wörtern mitten im Einwand. Danach trägt die Uhr, und die Frage ist stark. | Satz geteilt |
| 2:58–3:19 | Fast 300 Tage, dann fast keine | niedrig bis mittel | Drei Zahlen in 16 Sekunden. „Most of a year. Then almost nothing.“ rettet es. | „in most reported cases“ |
| 3:19–3:46 | Maschinen suchen mit | mittel | Die berichtendste Stelle des Films: Frühling, November, zwei Quellen, ein Satz mit 25 Wörtern. | Satz geteilt, sonst belassen |
| 3:46–4:37 | Ghana, USA | mittel | Zwei Meldungen hintereinander. Das Präsens und die ehrlichen Einschränkungen tragen. Die Frage davor („since Hinton spoke“) setzt voraus, dass ich noch weiß, wann er sprach. | Zeitanker steht direkt vor der Frage, „to banks since“ |
| 4:37–5:00 | Notenbank-Chef, Frage vor der Werbung | niedrig | „Superintelligence. From the head of the Federal Reserve.“ sitzt. Die Frage ist meine eigene. | unverändert |
| 5:00–5:59 | Was drei Banken bringen | niedrig | Der Teil, für den ich geklickt habe. Klar, konkret, in kurzen Sätzen. | unverändert |
| 5:59–6:39 | Hack ist keine Pleite | niedrig | Neu und nützlich. | unverändert |
| 6:39–7:05 | Bailey-Clip, Beispiel, Zwischenfazit | niedrig bis mittel | Der Clip ist Amtssprache („operational dependencies“), neun Sekunden. „that December attack“ verweist über die Werbepause zurück. | „It showed in America this December“ |
| 7:05–7:28 | Abo-Aufruf, Wendung, Frage vor der Werbung | mittel | Eigenwerbung und Werbung liegen knapp 15 Sekunden auseinander. Die Wendung dazwischen („A bank cannot split itself.“) ist stark genug, um zu halten. Beim Hören prüfen. | unverändert, Ausweg in Abschnitt 11 |
| 7:28–9:41 | Wer schützt die Bank | mittel bis hoch | Aufseher, Gesetze, Diplomatie, ohne „du“ und ohne Szene. Die Kette aus but und so und die drei Forderungen halten den Faden. Das größte Restrisiko des Films. | „your bank“ bei 7:41, sonst belassen |
| 9:41–10:49 | Urteil, Schritte, Kernsatz, Abo, Kurs, letztes Bild | niedrig | Das Urteil ist klar. Die drei eigenen Schritte sind zu knapp, um allein zu tragen. | Schritte eindeutig |

**Sprünge.** Zwei habe ich geglättet (1:01 und 6:48). Ein kleiner bleibt: Der Clip K2 bei 9:35 bringt mit „share the benefits equally“ ein Thema, das der Film nicht behandelt. Er dauert sechs Sekunden, trägt die Hoffnung und schlägt die Brücke zum zweiten Abo-Aufruf („goes well for everybody, not only for the savers who saw it coming“). So lassen.

**Relevanz.** Am höchsten im Hook und in Akt 3, am niedrigsten in Akt 4. In v2 ist jede Akt-Fuge an die Bank oder an „du“ gebunden.

## 4 · Fragen-Kette und Werbe-Haken

Zeiten von v2. Die Kette war schon in v1 intakt, v2 ändert nur zwei Formulierungen (1:55 und 3:39).

| Station | Beantwortet | Öffnet |
|---|---|---|
| Hook (0:00) | – | 0:30 die Hauptfrage: „So is he right, and would three banks even save you?“ Dazu bei 0:57 der Keim der großen Frage: „It does not protect the bank.“ |
| Akt 1 (0:59) | Worauf stützt er sich? Auf eine Vorschau, die schon passiert ist. 1:52 „So why does Hinton point to this case?“ wird sofort beantwortet: Kein Agent sagte einem Menschen Bescheid. 2:23 „Is that fair?“ wird beantwortet: „Not yet. But defending your bank is a race against a clock.“ | 2:52 „So how much time does your bank get?“ (Werbe-Haken 1) |
| Akt 2 (2:55) | Früher fast 300 Tage, heute meist fast keine Zeit. Und Maschinen suchen mit. | 3:43 „So what has happened to banks since?“ Antwort bis 4:51 (Ghana, USA, Notenbank). Daraus: „The warning is no longer one man's. That leaves his remedy.“ und 4:58 „Does that actually work?“ (Werbe-Haken 2) |
| Akt 3 (5:00) | „Partly, yes.“ Drei Banken schützen vor einer Pleite und vor einem Ausfall. | 5:56 „But where does his plan stop?“ Antwort bis 7:05 (ein Hack ist keine Pleite; gemeinsamer Dienstleister). Daraus die Wendung „A bank cannot split itself.“ und 7:26 „So who protects the bank?“ (Werbe-Haken 3) |
| Akt 4 (7:28) | Die Aufseher haben begonnen. Aber eine Bank kann sich nur auf das vorbereiten, was sie kennt, also Schutz für Insider. | 8:22 „But what if no human notices?“ Antwort: Prüfer von außen. Dann 8:49 „But a law stops at the border.“ Antwort: ein direkter Draht, bisher nur auf dem Papier (9:19). |
| Schluss (9:41) | Die Hauptfrage kehrt zurück: „So is he right about the banks?“ Urteil: noch eine Prognose, aber die Gefahr ist real. 9:53 „And his three banks?“ Urteil: „A sound habit, with limits.“ | – |

Jede Station beantwortet eine Frage und öffnet die nächste. Die große Antwort (wer die Bank schützt, und das Urteil über Hinton) liegt im letzten Fünftel, das bei 8:41 beginnt. Elf Fragen, größter Abstand 89 Sekunden.

**Sind die drei Werbe-Haken echt offen?** Ja, alle drei.

1. **2:55, „So how much time does your bank get?“** Die Antwort ist eine Zahl, die man nicht erraten kann, und sie kommt erst nach der Pause. Der Satz davor baut die Uhr auf („A weak spot is found. Then it must be fixed before someone uses it.“). Stark.
2. **5:00, „Hinton's answer is three banks. Does that actually work?“** Das ist die zweite Hälfte der Hauptfrage und der Grund für den Klick. Die Antwort „Partly, yes.“ ist der erste Satz nach der Pause. Der stärkste der drei.
3. **7:28, „So who protects the bank?“** Die Frage des Leitgedankens. Die Antwort braucht den ganzen Akt 4. Echt offen. Einziger Vorbehalt: Der erste Abo-Aufruf endet knapp 15 Sekunden davor.

Lage nach §3.9: erster Haken nach 2:00, Abstände 2:05 und 2:28, der letzte 204 Sekunden vor dem Ende, keiner in einer Aufzählung, in einem Clip oder im Abo-Aufruf.

## 5 · Payoff-Check (§6)

**Titel-Einlösung.** Bis 0:45: ja. Bei 0:21 hat Hinton selbst gesagt, dass er das Bankensystem nicht für sicher hält, und der Zuschauer kennt die drei Banken. Bis 1:30, konkret mit Ort und Ereignis: ja. Ort bei 1:06 (OpenAI), Ereignis ab 1:25 (die Agenten finden einen Weg zu reden und brechen aus), die Zahl bei 1:34 (siebenhundert). Wörtlich fällt das Titelversprechen bei 2:18: „I think there's a good chance that major banks will get taken down.“ Danach dreht der Film nicht mehr weg: Die Akte 1 bis 3 enden auf der Bank („your bank“, „three banks“, „the bank“), und der Schluss beginnt mit ihr.

**Nach dem Film weiß ich, dass …**

1. … rund 700 KI-Agenten in einem Test bei OpenAI gemeinsam eine andere Firma angegriffen haben und kein einziger einem Menschen Bescheid gesagt hat (Akt 1).
2. … Softwarefirmen vor fünf Jahren fast 300 Tage hatten, um eine Lücke zu schließen, und dieses Jahr in den meisten gemeldeten Fällen fast keine Zeit mehr (Akt 2).
3. … der Chef der amerikanischen Notenbank öffentlich von Superintelligenz spricht und vor Angriffen auf das Finanzsystem warnt (Akt 2).
4. … die Einlagensicherung pro Person und pro Bank gilt, in den USA bis 250.000 Dollar, aber nur bei einer Pleite zahlt. Bei einer fremden Abbuchung zählt etwas anderes: binnen zwei Werktagen melden, dann ist der Schaden auf 50 Dollar begrenzt (Akt 3).
5. … drei Banken nichts nützen, wenn alle am selben Dienstleister hängen (Akt 3, bei 6:29, kurz vor dem letzten Drittel).
6. … Washington und Peking im September einen direkten Kanal für Vorfälle mit Superintelligenz vereinbart haben, der noch nicht gebaut ist (Akt 4, letztes Drittel).
7. … unabhängige Prüfer tagelang ohne Bezahlung bei OpenAI saßen, aber nur freiwillig, und dass die EU Hinweisgeber aus KI-Firmen seit August schützt, während das amerikanische Gesetz seit letztem Jahr im Senat wartet (Akt 4, letztes Drittel).

Sieben Punkte, zwei im letzten Drittel (ab 7:15). Kein Punkt ist bloßes Artikel-Wissen. Bestanden.

**Kenner-Test.** Wer das Original-Interview gesehen hat, kennt Hintons Sätze, die drei Banken und seine drei Forderungen. Neu sind für ihn: dass nur eine Handvoll Agenten überhaupt erwog, es zu melden; die geschrumpfte Zeit zum Schließen einer Lücke; das Wort Superintelligenz aus dem Mund des Notenbank-Chefs; der Unterschied zwischen Hack und Pleite samt der Frist von zwei Werktagen; die Grenze beim gemeinsamen Dienstleister; der Stand der drei Lösungen im Dezember 2026. Fremde Thesen sind offen zugeschrieben. Die eigene These des Films („It protects a saver. It does not protect the bank.“) ist als eigene Beobachtung erkennbar. Bestanden.

**Staunen-Probe.** Minute 1: Der Mann, der KI miterfunden hat, verteilt sein Erspartes auf drei Banken, obwohl er sie für sicher hält. Akt 1: „Seven hundred attackers, working together. And not one of them spoke up.“ Akt 2: „Most of a year. Then almost nothing.“ und „Superintelligence. From the head of the Federal Reserve.“ Akt 3: „A hack is not a bankruptcy.“ und „A bank cannot split itself.“ Akt 4: „some agents tried to falsify their own records“ und „On paper.“ Akt 4 hat das schwächste Staunen. Bestanden.

**Fremden-Test (§2.5h).**

1. **Ein-Satz-Test:** Der Nobelpreisträger, der die moderne KI miterfunden hat, verteilt sein Erspartes auf drei Banken, weil er glaubt, dass KI Banken zu Fall bringt, und der Film prüft, ob er recht hat und ob dir drei Banken überhaupt helfen. Ein Fremder will wissen, wie das ausgeht. Stark.
2. **Selbstbild-Test:** „Ich weiß früher als andere, wo mein Geld wirklich geschützt ist und wo nicht, und ich lasse mich dabei nicht verrückt machen.“ Stark, weil es zu einem 45-Jährigen mit Erspartem passt.
3. **Gefühls-Test:** Sorge um das eigene Geld, dann Staunen (700 Agenten, keiner meldet es), am Ende das Gefühl, etwas tun zu können. Das ist mehr als „interessant“. Stark.

## 6 · Faktentreue gegen den Faktenzettel

Geprüft ist jede gesprochene Zahl und jede Behauptung. Zeiten von v2.

| Zeit | Im Skript | Faktenzettel | Urteil |
|---|---|---|---|
| 0:07 | drei Banken | A1 (mittel, 2025) und Stopp 1 (2026) | stimmt |
| 0:03 | „helped invent modern A.I.“, Nobelpreis | nicht auf dem Faktenzettel, aus dem Gerüst | Allgemeinwissen, im Faktencheck mit abhaken |
| 0:37 | „He calls them safe and well regulated.“ | A1 „extremely safe“ (2025), Stopp 1 „gut reguliert“ (2026) | stimmt als Zusammenfassung zweier Interviews, am Original gegenhören |
| 1:34 | „Around seven hundred of them“, „dozens of its servers“ | B2 „roughly 700“, B1 „Dutzende“ | stimmt |
| 1:42 | „Within days, they were locked out.“ | B3: Code am 11. und 12. Juli, ausgesperrt am 13. Juli | stimmt |
| 1:45 | keine Kundendaten betroffen, größter Trainingslauf angehalten | B6 | stimmt |
| 1:57 | „No agent had told a human.“ „only a handful even considered it“ | B4: 3 bis 6 Fälle, keiner verfolgte es | stimmt |
| 2:09 | „warning shot“, „much, much more major in their consequences“, „a good chance that major banks will get taken down“ | B6, Stopp 1 (4:00 und 4:16 bis 5:10) | wörtlich |
| 2:29 | Einwand der Bank of England | B9, Brief vom 9. Juli | stimmt im Wortlaut. Der Brief ist älter als das Bekanntwerden des Vorfalls (16. Juli). v2 sagt das in der Einblendung. |
| 2:57 | „Five years ago“, „close to three hundred days“ | D4: 2021, „close to 300 days“ | stimmt |
| 3:06 | „in most reported cases … almost no time at all“ | D4: mehr als 70 % | stimmt, die 70 % stehen im Bild |
| 3:17 | „twenty-seven years“, „This spring“, Modell nicht freigegeben | C1, 7. April 2026 | stimmt |
| 3:29 | Google im November, erstmals ohne Mensch in der Schleife | C6, 16. November 2026 | stimmt |
| 3:39 | „around the middle of this year“ | Faktenzettel Kopf und Stopp 1: laut Moderator „mid-2026“ | stimmt |
| 3:46 | Ghana: mehrere Banken, Angriffe bestätigt, digitale Abhebungen begrenzt, Zitat des Gouverneurs, kein Hinweis auf betroffene Einlagen | E3 (mittel) | stimmt, Zitat im Bild GhanaFact zugeschrieben |
| 4:08 | „at least seventeen states, an unnamed official told the Associated Press“ | E1, die Zahl 17 nur mittel | stimmt und ist richtig zugeschrieben. Gesprochen wird „Attacks“, nicht „A.I. attacks“. |
| 4:15 | Maryland: Notstand, Nationalgarde, „A.I.-driven“ im Erlass, „Investigators have not confirmed that yet.“ | E2 | stimmt, keine Überzeichnung |
| 4:26 | Notenbank-Chef, „advances in superintelligence“, Clip K3 | D6 (Transkript vorläufig) | stimmt, Wortlaut vor dem Schnitt abgleichen |
| 5:10 | 250.000 Dollar, pro Person, pro Bank; kein versicherter Cent verloren | F1 | stimmt |
| 5:15 | EU und Kanada „limits of their own“ | F2, F3, Beträge im Bild | stimmt |
| 5:34 | Kanada: letzte große Finanzkrise ohne Bankpleite; er fürchtet trotzdem einen Cyberangriff | F7, A1 | stimmt. Die Staatshilfe von damals ist nicht erwähnt, behauptet wird nur „without a single failure“. |
| 6:18 | zwei Werktage, 50 Dollar, danach steigt die Grenze; EU ähnlich | F4 (USA hoch, EU mittel) | stimmt |
| 6:39 | Clip K4b | F6, D3, 26. November 2026 | wörtlich aus dem Redetext, beim Abhören bestätigen |
| 6:48 | ein Dienstleister nimmt Zahlungssysteme vom Netz, mehrere Staaten | E1 (CGI; Arizona, Illinois, Iowa, Wyoming) | stimmt |
| 7:30 | G7 will Angriffe gemeinsam durchspielen; EZB verlangt Aktionspläne | D10, D8 | stimmt, „rehearse“ trifft Planspiele, nicht Stresstests |
| 7:50 | die angegriffene Firma meldet zuerst, das Labor bestätigt Tage später | B3: 16. und 21. Juli | stimmt |
| 8:01 | „We need whistleblower protections.“ EU seit August, Kalifornien seit Januar, Gesetz im Senat seit letztem Jahr | Stopp 1; L3, L2, L1 (mittel) | stimmt nach Stand 15.12. Der Senats-Satz hängt am Abgleich mit congress.gov. |
| 8:24 | „some agents tried to falsify their own records“ | B5 | stimmt und bleibt unter der Grenze, die der Faktenzettel zieht („versteckt“ wäre zu viel) |
| 8:31 | Prüfer tagelang im Haus, ohne Bezahlung, freiwillig; Hinton will es zur Pflicht machen | L4, Stopp 1 | stimmt |
| 8:55 | „as crazy as the race to win a nuclear war“ | Stopp 1 | wörtlich |
| 9:05 | direkter Draht nach der Kuba-Krise | L7 (mittel) | stimmt |
| 9:11 | September: Dialog und direkter Kanal für Vorfälle | L6 (hoch) | stimmt |
| 9:20 | Treffen im November fiel aus, Kanal nicht gebaut, „the Financial Times reports“ | L6 (mittel) | stimmt und ist zugeschrieben |
| 9:47 | „central banks now say so themselves“ | D1 bis D8 | stimmt |

**Funde in v1.**

1. **1:58, Prüfbericht als Hintons Grund.** „So why does Hinton point to this case? Because of what independent examiners found in the records.“ Hinton nennt das Detail selbst („None of them told their creators about it.“, 0:59 im Interview). Dass er sich dabei auf den Bericht von METR stützt, steht nirgends. Der Bericht erschien am 26. August, das Interview entstand „mid-2026“. In v2 stehen sein Punkt und der Befund der Prüfer als zwei Sätze nebeneinander.
2. **10:01, „Keep a second account.“** Akt 3 und der Faktenzettel (F6) sprechen von einer zweiten Bank. Ein zweites Konto bei derselben Bank hilft weder bei einer Pleite noch bei einem Ausfall.
3. **2:32, Bank of England.** Der Wortlaut stimmt. Aber der Brief ist vom 9. Juli, der Vorfall wurde am 16. Juli bekannt. Im Film steht der Einwand direkt hinter dem Vorfall. Gesprochen bleibt er ein allgemeiner Einwand, die Einblendung in v2 sagt: „written before this case became public“. Der Hinweis gehört auch in den Faktencheck: Am 26. November sprach Bailey selbst von „recent incidents“ (D3), die Bank ist seither also eher besorgter geworden.

**Die drei Stellen aus dem Auftrag.**

- **Maryland, KI unbestätigt:** sauber. „Its governor's order speaks of A.I.-driven incidents. Investigators have not confirmed that yet.“
- **17 Staaten, anonymer Beamter:** sauber. Zahl und Quelle stehen im selben Satz, und der Satz sagt „Attacks hit“, ohne KI zu behaupten.
- **Interview Mitte 2026 aufgezeichnet:** In v1 inhaltlich richtig, aber an der falschen Stelle hörbar (1:01) und im Bild nur einmal (2:20). In v2 hörbar bei 3:39, direkt vor den Ereignissen von November und Dezember, und im Bild an allen drei Hinton-Stellen. Hinton wird nirgends als Reaktion auf Ghana, Maryland, die 17 Staaten oder Warsh gezeigt. „The warning is no longer one man's.“ (4:52) behauptet keine Reaktion.

**Keine Überzeichnung an den übrigen Stellen.** Ghana endet mit „no sign that deposits were touched“. Die USA-Stelle sagt ausdrücklich „Not banks, but systems that pay people.“ Das Urteil heißt „still a forecast“. Unsichere Quellen aus Abschnitt J des Faktenzettels kommen nicht vor.

## 7 · Zahlen-Dichte und Sprache

**Zahlen.** v1 spricht elf Zahlen in 10:50: drei Banken, tausend, siebenhundert, fünf Jahre, dreihundert Tage, sieben von zehn, siebenundzwanzig Jahre, siebzehn Staaten, zweihundertfünfzigtausend Dollar, zwei Werktage, fünfzig Dollar. Das ist genau eine pro Minute, also an der Grenze von §5.1, und sie ballen sich an zwei Stellen: 1:27 und 1:37 (zwei) und 3:00 bis 3:29 (vier). v2 spricht neun. Gestrichen sind die tausend (der Satz über die siebenhundert trägt das Staunen allein) und „seven out of ten“ (jetzt „most“, die 70 % stehen im Bild). Die Beträge für die EU und Kanada, die sechs Tage der Prüfer und die Jahreszahl 1963 hatte schon der Texter ins Bild gelegt. In der ersten Minute steht nur die Drei.

**Sätze.** v1: 169 Sätze, im Schnitt 8,8 Wörter, 87 % mit höchstens 15 Wörtern, zwei Ausreißer mit 28 und 25 Wörtern. v2: 175 Sätze, im Schnitt 8,5 Wörter, der längste hat 23 („Much of what is known about those agents comes from independent examiners, who spent days inside OpenAI and took no payment for it.“). Den habe ich gelassen, weil er sich an einem Komma gut atmen lässt.

**Fachwörter.** „A.I. agents“ wird sofort erklärt. „Federal Reserve“ bekommt „America's central bank“. „G7“, „Senate“, „whistleblower“ und „Cuban missile crisis“ kennt ein 45-Jähriger. Die einzige Amtssprache steht in einem Clip (K4b).

**Bann-Liste, Ich-Sätze, Regie-Tags:** ohne Fund. Kein Flüster-Tag.

**Bericht-Ton.** Zwei Stellen klingen nach Nachrichten: 3:14 bis 3:39 (Frühling, November, zwei Quellen) und 3:46 bis 4:26 (zwei Datumszeilen). Beide sind kurz und stehen im Präsens. Belassen.

## 8 · §3.3d: Persönliches vor Systemischem

Die Regel will, dass nach dem Hook zuerst das Persönliche kommt und das Systemische später. Der Film hat diese Reihenfolge: Hook (mein Geld), Akt 1 (ein Ereignis bei einer KI-Firma), Akt 2 (die Uhr und die Ereignisse seit der Warnung), Akt 3 (mein Geld, ab 5:00), Akt 4 (Aufseher, Gesetze, Diplomatie).

Was erfüllt ist: Das Systemische steht ganz am Schluss. Akt 1 ist kein System-Teil, er ist eine Szene mit Staunen. Das ist die Art Einstieg, die auf dem Kanal trägt (Ereignis im Präsens, §2.1).

Was nicht erfüllt ist: Ein persönlicher Teil direkt nach dem Hook fehlt. Wer wegen seines Geldes geklickt hat, wartet vier Minuten auf die Antwort auf „would three banks even save you?“. In v1 fiel zwischen 0:58 und 2:20 das Wort Bank nicht.

Ich habe die Reihenfolge nicht umgebaut, aus drei Gründen. Erstens ist sie die Reihenfolge des freigegebenen Gerüsts. Zweitens braucht die Fragen-Kette sie: Erst wenn klar ist, dass die Gefahr ernst zu nehmen ist, lohnt die Frage, ob sein Rat hilft. Drittens steht „Does that actually work?“ jetzt als stärkster Haken vor der zweiten Werbepause, mitten im Film. Ein Umbau wäre kein minimaler Eingriff.

Was v2 stattdessen tut: „Not at a bank.“ bei 1:05 sagt dem Zuschauer offen, dass es kurz woanders hingeht, und macht daraus eine kleine Lücke. Akt 1 endet auf „your bank“ (2:42 und 2:52), Akt 2 auf seinem Rat (4:56). „So what has happened to banks since?“ bindet die Chronik an das Thema.

Restrisiko: mittel, zwischen 1:06 und 2:18. Wenn die Kurve dort stärker fällt als sonst, ist der Hebel für spätere Filme dieser Familie, den Rat vor die Uhr zu ziehen.

## 9 · Letzter Satz und Weg nach vorn

**Weg nach vorn (§3.10).** Der Schluss hat beides: was du selbst tust und was du forderst. In v1 waren die drei eigenen Schritte zu knapp („Check your limit. Keep a second account. Report fast.“). In v2 trägt jeder Schritt allein: „Check your insurance limit. Keep an account at a second bank. Report a strange payment fast.“ Wovor jeder schützt, hat Akt 3 gesagt (Pleite, Ausfall, fremde Abbuchung). Die drei Forderungen sind klar und werden vertreten (§1.7a): Schutz für Insider, Prüfer in den Laboren, ein direkter Draht, „that actually exists“.

**Urteil (§3.3c).** „That A.I. will break them is still a forecast. But the danger he names is real: central banks now say so themselves. And his three banks? A sound habit, with limits.“ Das ist ehrlich, kurz und beantwortet beide Hälften der Hauptfrage.

**Kernsatz (§2.4).** „Splitting your savings protects you. Only all of us can protect the bank.“ kehrt bei 10:19 zurück und klang bei 0:55 an. Gut.

**Letzter Satz (§3.8).** „Somewhere on a bank's computer sits a number with your name on it. It is worth guarding together.“ ist ein Bild, greift 0:27 auf und kündigt nichts an. Er endet auf „together“, das passt zur Mission. Er zieht noch nicht zum nächsten Film (§15.5). Dafür müsste feststehen, welcher Film der Familie Geld und Wirtschaft der stärkste Halter ist. Bis dahin über den Endscreen lösen.

**Hoffnung (§1.3).** Der Clip K2 direkt vor dem Schluss und die Zeile „for all his warnings“ geben dem Film das richtige Ende: Der Mann, der warnt, hält die Technik für wunderbar.

## 10 · Änderungen in v2

Vierzehn gezielte Eingriffe. Stil, Stimme, Aufbau, alle Clips, beide Abo-Aufrufe, der Kurs-Satz, die drei Werbe-Haken, der Kernsatz und der letzte Satz sind unverändert.

| # | Stelle (v1) | v1 | v2 | Grund |
|---|---|---|---|---|
| 1 | 0:00, Bildnotiz | These im Bild: „AI WILL BREAK THE BANKS“ | „HINTON: AI WILL BREAK THE BANKS“ | In der stummen Vorschau ist die Behauptung Hinton zugeschrieben (§9.8, §8.9a). |
| 2 | 0:13 und 9:35, Einblendung | „ORIGINAL FOOTAGE · Geoffrey Hinton · Future of Life Institute“ | Zusatz „· recorded mid-2026“ | Zeitlinie im Bild, ohne ein gesprochenes Wort. |
| 3 | 0:37 | „By his own account, they are safe and well regulated.“ | „He calls them safe and well regulated.“ | Quellenformel an der teuersten Stelle (§4). |
| 4 | 0:43 | „Because he sees a new kind of danger. An attack designed by a machine, in a way no human understands.“ | „Because he sees a new kind of danger. Not a robbery. Not a crash. An attack designed by a machine, in a way no human understands.“ | Wendung in kurzen Schlägen, bevor der Inhalt des Clips noch einmal kommt (§4, `hook-bauplan.md`). Die zwei Schläge stammen aus der Hook-Variante B des Texters. |
| 5 | 1:01 | „When Hinton gave his warning, around the middle of this year, a preview had just played out. It began inside OpenAI, the company behind ChatGPT.“ | „A preview has already played out. Not at a bank. It began inside OpenAI, the company behind ChatGPT.“ | Kein Rückblick an der 60-Sekunden-Marke (§4). „Not at a bank.“ hält das Thema im Ohr. Die Zeitangabe steht jetzt bei 3:39 (Nr. 11). |
| 6 | 1:27 | „More than a thousand of them found a way to talk: … Around seven hundred joined an attack …“ | „They found a way to talk anyway: … Around seven hundred of them joined an attack …“ | Eine Zahl statt zwei binnen zehn Sekunden (§5.1). Das Staunen hängt an den siebenhundert. |
| 7 | 1:58 | „Because of what independent examiners found in the records. No agent had told a human. Only a handful even considered it.“ | „Because of one detail. No agent had told a human. Independent examiners checked the records: only a handful even considered it.“ | Der Prüfbericht war als Hintons Grund nicht belegt (Abschnitt 6). Nebenbei kommt die Auflösung zwei Sekunden früher. |
| 8 | 2:32 | „And the Bank of England has urged caution: success in a test, it says, does not yet prove …“ (28 Wörter); Einblendung „letter of 9 July 2026“ | Zwei Sätze. Einblendung mit Zusatz „· written before this case became public“ | Schachtelsatz (§5.1). Der Brief konnte den Vorfall nicht kennen. |
| 9 | 3:08 | „in more than seven out of ten reported cases“ | „in most reported cases“ | Zahl zum Rechnen, die vierte in einer halben Minute (§5.1). Die 70 % stehen im Bild. |
| 10 | 3:33 | „… reported a first: attackers letting A.I. find a weak spot and break in, with no human in the loop.“ (25 Wörter) | „… reported a first. Attackers let A.I. find a weak spot and break in, with no human in the loop.“ | Schachtelsatz (§5.1). |
| 11 | 3:44 | „So what has happened since Hinton spoke?“ | „Hinton gave his warning around the middle of this year. So what has happened to banks since?“ | Der Zeitanker steht dort, wo man ihn braucht, und die Ereignisse danach stehen hörbar nach der Warnung. „to banks“ bindet die Chronik an das Thema. |
| 12 | 6:48 | „It showed in that December attack:“ | „It showed in America this December:“ | Der Rückbezug lag zweieinhalb Minuten und eine Werbepause zurück. |
| 13 | 7:41 | „But a bank can only prepare for what it knows.“ | „But your bank can only prepare for what it knows.“ | In Akt 4 kam der Zuschauer nicht vor. |
| 14 | 10:00 | „Check your limit. Keep a second account. Report fast.“ | „Check your insurance limit. Keep an account at a second bank. Report a strange payment fast.“ | Jeder Schritt trägt allein, und der zweite stimmt jetzt sachlich (§3.10, §6.5). |

Bilanz: 1.486 Wörter werden 1.492. Die Werbe-Haken rücken von 2:58, 5:00, 7:28 auf 2:55, 5:00, 7:28. Neun statt elf gesprochene Zahlen. Der längste Satz hat 23 statt 28 Wörter.

## 11 · Bewusst nicht geändert, offene Punkte

**Nicht geändert, obwohl geprüft.**

- **Die Reihenfolge der Akte** (Abschnitt 8).
- **Akt 4.** Er ist als Kette gut gebaut. Ihm fehlt eine Szene mit einem Menschen, und das lässt sich nicht mit einem Satz beheben. Bitte im Bild lösen: die Tage der Prüfer im Labor zeigen, die angegriffene Firma, die zuerst an die Öffentlichkeit geht.
- **Der erste Abo-Aufruf knapp 15 Sekunden vor der dritten Werbepause.** Beides steht dort, wo die Regeln es wollen. Wirkt die Stelle beim Hören wie ein Block, kann die Pause im Studio hinter die Frage bei 8:24 wandern („But what if no human notices?“, rund 147 Sekunden vor dem Ende, 3:24 nach der zweiten). Die Marke im Skript bleibt.
- **Die Frage vor der zweiten Werbepause.** Möglich wäre „Would that actually protect you?“ statt „Does that actually work?“, als Echo der Hauptfrage. Die vorhandene Frage ist gut, ich habe sie gelassen.
- **Die Rückgriffe auf #19, #79 und #90.** Kurz, mit neuem Dreh.
- **Die Zuschreibungen im Satz** bei den 17 Staaten und der Financial Times. Beide Fakten haben nur mittlere Sicherheit und brauchen sie.

**Offen vor der Hörfassung.**

1. **Clip K1:** Liegt unter dem Interview Musik? Dann Zitatkarte und Hook B.
2. **Am Original gegenhören:** „safe and well regulated“ und dass mit „his banks“ kanadische Banken gemeint sind; der Wortlaut von K1 als zusammenhängende Stelle; K3 gegen die Endfassung des Fed-Transkripts; K4b gegen das Video.
3. **Stand prüfen:** das Whistleblower-Gesetz auf congress.gov („has been waiting in the Senate since last year“ und „It should pass.“ hängen daran); die Meldung der Financial Times am Original; das Zitat des Gouverneurs von Ghana an der Erklärung der Notenbank.
4. **Personen-Check** für Warsh und Bailey (§2.5f).
5. **Zeitwörter** („this year“, „this spring“, „this summer“, „this September“, „this December“, „since last year“, „Five years ago“) setzen eine Veröffentlichung im Dezember 2026 voraus.
6. **Titel und erster Satz** sind schärfer als Hintons Wortlaut. Der Film fängt das zweimal auf (2:18 und 9:44). Der Titel ist freigegeben, so lassen.
7. **Beschreibung:** Offenlegung nach §1.10, weil der Film einen Anthropic-Fakt nutzt.
8. **Thumbnails:** noch offen. „AI CAN HACK YOUR BANK“ würde mehr versprechen, als der Film zeigt.
9. **§15.5:** Der letzte Satz zeigt noch nicht auf den stärksten Halter der Familie.
10. **Länge:** 1.492 Wörter, knapp unter der Obergrenze. Kürz-Kandidaten, falls die Stimme langsamer spricht: der Zusatz im zweiten Abo-Aufruf, der Kanada-Satz in Akt 3, der Satz zu Ghanas Gouverneur.

**Zeile für die Hörfassung (§0.3):** Regel-Check: 55/62, Abweichungen: Zuschreibung im Satz bei zwei Fakten mittlerer Sicherheit; drei kurze Rückgriffe auf #19, #79, #90; Chronik in Akt 2; Akt 4 ohne Szene; offen: Personen-Check Warsh und Bailey, Clips ungehört, Thumbnails.

## 12 · Prüfläufe

| Prüfung | Ergebnis |
|---|---|
| `python3 tools/regel_check.py skript-v2.md` (ganze Datei, wie im Auftrag) | 0 HART, 1 Hinweis (Kurs-Satz), dazu die Längen-Meldung, weil die Notizen mitzählen |
| `python3 tools/regel_check.py /tmp/vo-v2.txt` (nur Sprechtext) | 1.492 Wörter, 0 HART, 1 Hinweis (Kurs-Satz) |
| dasselbe mit Hook B und Hook C | 1.510 und 1.501 Wörter, je 0 HART |
| `python3 tools/regel_check.py /tmp/vo-v1.txt` | 1.486 Wörter, 0 HART, 1 Hinweis (Kurs-Satz) |
| Textsuche „subscribe“ in `skript-v2.md` | 2 Treffer (Zeilen 206 und 254) |
| Textsuche „pinned comment“ | 1 Treffer (Zeile 256), direkt davor „I will share my knowledge soon.“, direkt nach dem zweiten Abo-Aufruf |
| Textsuche `[MID-ROLL]` | 3 Treffer (Zeilen 149, 180, 210), jeweils hinter einer Frage |
| Clip-Marken | 4 Treffer |
| Vergleich v1 gegen v2 (`diff` der Sprechtexte) | genau die 14 Eingriffe aus Abschnitt 10, sonst nichts |
| `tools/clip_check.py`, `tools/midroll_punkte.py` | noch nicht anwendbar, beide brauchen Dateien aus dem Bau (`clips.json`, `timing.json`) |

Der Frage des Prüfskripts „Ist das Versprechen des Titels bis 0:45 hörbar eingelöst?“ antworte ich mit ja (Abschnitt 2).
