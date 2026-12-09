# Kritik v1 · #81 „The AI Job Apocalypse Has Quietly Begun“ · The Good Takeoff

Stand 26.11.2026 · Kritiker (Opus 5.5). Geprüft: `text-v1.md`, `vo-v1.txt` und `hook-v1.md` gegen `schreibraum/REGELN.md` (§1–§9, dazu §11 und §13), `geruest-v1.md` (Titel A und Leitgedanke A von Jakob am 26.11. freigegeben), `faktenzettel.md` (Abschnitt 0 geht vor) und `clips.json`. Gegengelesen: die Hörfassungen früherer Filme in den Projektordnern `film-*/vo-*.txt`, vor allem #25 (`film-last-human-job/vo-v4.txt`), #72 (`film-bunker/vo-v4.txt`), #75 (`film-75-godlike/vo-v5.txt`), #79 (`film-79-worst-case/vo-v2.txt`), Altern (`film-altern/vo-v4.txt`) und Roboter. Format wie `film-bunker/kritik-v1.md`.
Blick: erst als normaler Zuschauer (Mann um die 45, Fernseher, Startseite, kennt den Kanal nicht, kennt nur den Titel), dann die Regeln.
Zeitmarken: die des Texters aus `text-v1.md` (2,4 Wörter/s plus Clips und Pausen), jeweils Satzanfang; meine Nachrechnung weicht höchstens 1 s ab. Zeiten der eingearbeiteten Fassung tragen ein „≈“. `regel_check.py` lief auf `vo-v1.txt` (1.399 Wörter, 20 Hinweise, alle unecht: das Werkzeug liest „A.I.“ als Ich-Satz; Kontrolllauf mit „AI“: 0 Hinweise) und auf `vo-v2.txt` (1.366 Wörter, 20 unechte Hinweise, Kontrolllauf 0).

Kritik und Einarbeitung kommen in einem Schritt: Alle MUSS- und SOLL-Punkte stehen schon in `text-v2.md` und `vo-v2.txt`. Darum hat diese Kritik keinen Anhang mit einer Kernfassung. Die Kernfassung ist `vo-v2.txt`.

## Kurzurteil: v1 7,5/10, v2 etwa 8,5

v1 ist der sauberste erste Text der letzten Filme.

Was stark ist:
- **Hook.** Er erfüllt §4 in allen vier Fenstern und trägt ohne Bild. Mit „Not even a no.“ hat er den besten Satz des Films.
- **Die Uhr.** Die drei Türen sind hörbar. Jede Station endet mit einem anders gebauten Urteil und einer Frage.
- **Kernsatz.** „The unemployment rate counts people. It doesn't count doors.“ ist neu für den Kanal und trägt die eine Erkenntnis in neun Wörtern.
- **Faktenzettel 0.** Alle 15 Korrekturen sind eingearbeitet: Vorjahresvergleich, kein „in keiner Statistik“, kein „Nobody gets fired“, Meta-Memo, Fed statt Chef-Liste, Goldman statt der Zahlen aus #49, Chandar statt Brynjolfsson.
- **Ton.** Er ist fair:
  - Jedes Interesse ist genannt: ServiceNow verkauft Agenten, IBM Beratung, AWS Rechenleistung, Amodei baut die Technik.
  - Meta bekommt sein „not an easy tradeoff“.
  - Die Gegenposition ist echt.
- **Pflichtzählungen.** Bann-Liste 0, Ich-Sätze 0, „subscribe“ genau zweimal und jeweils mit Mission.

Sieben Dinge kosten Zuschauer oder Glaubwürdigkeit:

1. **Station 4 ist der schwächste Akt und die größte Ausstiegsstelle (6:23–7:45).**
   - Nach dem Abo-Aufruf kommt die Warnung, die jeder kennt. #25 hat sie fast wörtlich, dort auch als Axios-Karte.
   - Dann folgt ein Clip, dessen Satz niemand gefunden hat (C4 rot).
   - „So picture twenty thirty“ kündigt das Szenario an (§3.6).
   - „law of nature“ steht schon in #75 und in Altern.
2. **Die Uhr bremst bei 0:58.** Es kommen 50 Wörter mit drei Definitionen, bevor bei 1:18 der nächste neue Gedanke fällt. Das ist genau die Stelle, an der laut Daten die meisten Zuschauer gehen (§4, Datenlage 16.11.).
3. **Sechs Sätze sagen mehr als der Faktenzettel:**
   - „many are paying“
   - „some never reopen“
   - „hiring eleven thousand young people“
   - „five weeks longer“ ohne Vergleichsgruppe
   - „outside a recession“
   - „help beginners catch up“
4. **Tür 3 ist falsch sortiert.**
   - Das Urteil fällt bei 5:11, danach kommen noch zwei Belege.
   - „says employers decide“ und „not every economist is convinced“ löst das Ohr nicht auf.
   - „fair“ fällt zweimal in 22 Sekunden.
5. **Wortlaut aus #25 und #41.** An zwei Stellen klingt der Text wie diese Filme: „the jobs most exposed to A.I.“ und „the first door“. Zwei weitere Stellen versteht man nur mit Bild (0:50, 8:27).
6. **Station 5 ist nach dem Clip eine Liste.** Der Garman-Clip landet nicht. Danach folgen Fed, NBER und „a few big names“ ohne Bindewort. Die vierte Tür gibt es nur im Bild.
7. **Länge.** Die Stimme endet bei 10:30, die Vorgabe ist ~10:00. Ohne C4 bleiben drei Clips, das Minimum nach §7.

**Tür 2 heißt „the job opening“** (Einblendung 2 THE JOB OPENING), wie in v1. Die Begründung steht in Abschnitt 6.

Die sieben MUSS-Punkte stehen in Abschnitt 2, die neun SOLL-Punkte in Abschnitt 3. Beides ist in `text-v2.md` und `vo-v2.txt` eingearbeitet:
- 1.366 Wörter
- die Stimme endet bei ≈ 10:05, mit Endbild bei ≈ 10:20

Für v2 erwarte ich etwa 8,5. Was auch v2 nicht löst, steht in Abschnitt 11.

Für die Einarbeitung genügen die Abschnitte 2, 3 und 5 und die erste Tabelle in Abschnitt 8. Alles andere ist Beleg.

---

## 1. Durchgang eins: als normaler Zuschauer

| Zeit | Was bei mir passiert |
|---|---|
| 0:00–0:24 | Stark. Satz 1 bringt den Titel. Dann erfahre ich in drei Sätzen, warum es mich betrifft: keine Entlassungswelle, die Arbeitslosigkeit ist niedrig, „you probably still have your job“. Dann sehe ich mein Kind am Küchentisch. „Not even a no.“ trifft. Die Frage bei 0:24 ist meine eigene. |
| 0:30–0:42 | „Here's the first clue.“ setzt den Ton: Detektivarbeit. Bei „the jobs most exposed to A.I.“ muss ich kurz übersetzen (exposed wem gegenüber?). „every single month … than a year before“ verstehe ich. |
| 0:42–0:58 | Erster Gewinn: „They're vanishing at the door.“ Der Kernsatz klingt an. Bei „Some of those doors are getting heavier for you, too.“ frage ich mich: Welche Türen, warum schwerer? Das klärt erst das Bild (eine Hand an einer schweren Tür). Trotzdem zieht der Satz, denn es geht jetzt auch um mich. |
| 0:58–1:18 | Erster Durchhänger. „follow a working life“ ist ein zweites Bild neben den Türen. Dann kommen drei Definitionen in elf Sekunden. Ich bekomme ein Inhaltsverzeichnis statt des nächsten Hinweises. |
| 1:18–1:52 | Gut. Das Lehrbuch ist das erste Staunen nach dem Hook. „let go … let in“ sitzt. „an early signal, not proof“ macht den Film glaubwürdig. |
| 1:52–2:31 | Erst der Clip, dann der beste Satz von Akt 1: „It came for the person who would have become one.“ „late twenties“ ist neu. „Every expert was a beginner once.“ sagt mir, warum es alle angeht. Die Frage bei 2:25 will ich beantwortet haben. |
| 2:32–3:13 | Klar: „a small slice“, „no layoff to count“. Meta mit 6.000 offenen Stellen und „That someone will never know.“ ist der stärkste Moment von Akt 2. |
| 3:13–3:47 | Die Memo-Zitate sind fair. Bei „which sells A.I. agents“ frage ich mich, was ein Agent ist; das Bild muss helfen. „He calls that good news.“ Warum eine gute Nachricht? Das erfahre ich nicht. |
| 3:47–4:15 | Die Fed mit „almost four“ ist einfach und stark. Danach sagt mir „The firings make the headlines. The quiet cut is far more common.“ noch einmal, was ich gerade gehört habe. „many are paying“: viele? Gezeigt hat der Film zwei Firmen und eine Umfrage. |
| 4:15–4:43 | Die Überleitung zu mir ist gut („Only as long as you keep it.“). „Say it's you“ wirkt. |
| 4:43–5:11 | Der Goldman-Teil hat 34 Wörter in zwei Sätzen, dazu einen Einschub („who, in recent years,“). „five weeks longer“: länger als wer? „rarely seen outside a recession“ verstehe ich. |
| 5:11–5:48 | Dritter Durchhänger. Das Urteil über Tür 3 ist gesprochen, dann kommen noch Software und Klage, als wäre nichts geurteilt. Bei „The company behind the software says employers decide.“ frage ich mich, was sie entscheiden. Bei „To be fair, not every economist is convinced.“ frage ich mich, wovon. Ich habe ja gerade von einer Klage gehört. |
| 5:48–6:22 | Das Gimbel-Zitat ist ehrlich. „Fair enough“ kommt 22 Sekunden nach „To be fair“. Die Auflösung bei 6:04 ist klar und maßvoll. Der Kernsatz sitzt, die neue Frage bei 6:17 zieht. |
| 6:23–7:10 | Größte Ausstiegsstelle. Erst der Abo-Aufruf, dann „Last year, the head of one of the biggest A.I. labs …“. Diese Warnung habe ich in jedem Video zum Thema gehört, auf diesem Kanal fast wörtlich in #25. Danach kommt eine zweite Warnung desselben Mannes als Clip. Das sind 47 Sekunden ohne neuen Gedanken. |
| 7:10–7:45 | „the bigger shift“: Was verschiebt sich? „some never reopen“ ist hart. „So picture twenty thirty“ kündigt an. „it all works fine“: Was funktioniert, die Firma oder der Absolvent? „law of nature“ kenne ich als Floskel. |
| 7:45–8:27 | Der beste Hoffnungsmoment. IBM verdreifacht die Einstellungen, „for all these jobs …“, die Stellen sind neu geschrieben, und Wiedereinsteiger zählen mit, Tür 3 von innen. Der Einwand ist fair. |
| 8:27–8:55 | Bei „the head of its cloud business is hiring eleven thousand young people“ frage ich: Er persönlich? Bei „the warning you heard earlier“: Welche Warnung? Das war vor zwei Minuten. Dann kommt der Clip. |
| 8:55–9:36 | Vierter Durchhänger. Der Clip landet nicht. Dann kommen „Remember that Federal Reserve survey?“, ein Experiment und „These are a few big names“ (welche? IBM und Amazon, zwei Punkte zuvor). Das sind vier Hoffnungspunkte ohne „aber“ oder „darum“. Bei 9:36 bin ich wieder da: „If you're inside, you have more say than you think.“ |
| 9:52–10:30 | „So the next time the jobs report says all is well“ ist gut. „Doors show up somewhere else.“: Was heißt „show up“ hier? Der letzte Satz ist stark. |

### Wo steige ich aus?

1. **6:23–7:10 · Abo-Aufruf, bekannte Warnung, roter Clip.** (M1)
   - Bei 6:17 hat der Film eine gute neue Frage gestellt: „What happens if those doors stay shut?“
   - Die Antwort beginnt mit dem meistzitierten KI-Job-Satz von 2025. Der Film sagt nicht, dass ich ihn wahrscheinlich kenne.
   - Dann folgt ein zweiter Satz desselben Mannes.
   - Wer #25 gesehen hat, hört die Warnung zum zweiten Mal.
2. **0:58–1:18 · Die Uhr als Inhaltsangabe.** Nach dem ersten Gewinn kommen 50 Wörter Gliederung. Dabei erklären die Stationen jede Tür ohnehin selbst. (M2)
3. **5:11–5:48 · Tür 3 nach dem Urteil.** Nach dem Urteil kommen noch zwei Belege, dazu zwei Sätze, die das Ohr nicht auflöst, und zweimal „fair“. (M4)
4. **8:44–9:36 · Hoffnung als Liste.** Der Clip landet nicht, danach folgen drei Punkte ohne Bindewort. (M6)

Knapp dahinter liegt 4:02–4:15: eine Zusammenfassung statt einer Wendung, dazu „many“ (S6, M3).

### Wo verstehe ich nur mit Bild?

Elf Stellen. Jede fällt in der Hörfassung auf:

- 0:31 „the jobs most exposed to A.I.“ („exposed“ ist ein Studienwort; Prüfpunkt 2 des Texters)
- 0:53 „Some of those doors are getting heavier for you, too.“ (welche Türen?)
- 3:22 „which sells A.I. agents“ (was ein Agent ist, sagt nur das Bild)
- 3:42 „He calls that good news.“ (warum?)
- 4:57 „about five weeks longer“ (als wer?)
- 5:31 „says employers decide“ (was?)
- 5:34 „not every economist is convinced“ (wovon?)
- 6:34 „the head of one of the biggest A.I. labs“ (der Name steht nur im Bild; nach §1.2 erlaubt, und der Kenner weiß ohnehin, wer gemeint ist)
- 7:10 „the bigger shift“ (welche Verschiebung?)
- 8:40 „the warning you heard earlier“ (zwei Minuten und eine Station zurück)
- 10:01 „Doors show up somewhere else.“

### Leicht zu folgen, keine Sprünge, relevant für mich?

**Folgen:** Satz für Satz ja. Der Text hat 180 Sätze (gezählt nach Satzzeichen), im Schnitt 7,8 Wörter, der längste hat 22 (das Gimbel-Zitat). Jeder Satz trägt einen Gedanken, und jede Station endet mit einer Frage.

**Sprünge:** fünf.
- 0:58: vom Hook-Gewinn zur Gliederung
- 5:11 → 5:16: erst das Urteil, dann ein neuer Beleg mit „And often“
- 5:22 → 5:34: von der Klage zu „not every economist is convinced“
- 8:45 → 8:55: nach dem Clip ohne Brücke zur Fed
- 8:55 → 9:06: von Firmen zu einem Experiment über Bildungsabschlüsse

**Relevanz:**
- Der Hook sagt in drei Sätzen, warum es mich betrifft, und die Szene zeigt mein Kind.
- „you/your“ fällt 30-mal. Ich bin die Hauptperson im Hook, in Station 3 und am Ende von Station 5.
- Zwischen 6:23 und 9:31 komme ich kaum vor (einmal „the warning you heard“).
- Für Station 5 ist das vertretbar, weil sie von Firmen handelt. Station 4 hat damit aber weder mich noch etwas Neues.

### Hält mich die Uhr der drei Türen?

Ja. Die Türen sind Alltagswörter, und jede Station beginnt mit ihrem Namen („Door two. The job opening.“). Die drei Urteile sind verschieden gebaut:
- „is closing“ (2:25)
- „closes without a sound“ (4:15)
- „still opens. But it's heavier“ (5:11)

Ich weiß immer, wo ich bin, auch ohne Bild.

Vier Schwächen:
1. Das Aufstellen dauert zu lang (M2).
2. Das Urteil über Tür 3 kommt vor den letzten Belegen (M4).
3. Die vierte Tür („4 THE NEW DOOR“) gibt es nur im Bild.
   - Das VO sagt nie „fourth door“. In der Hörfassung hat Station 5 also keinen Namen.
   - Das VO erzählt schon die bessere Geschichte: Die drei bekannten Türen gehen wieder auf („the third door, swinging open from the inside“).
   - Darum hat v2 keine vierte Tür. Die drei Türen bekommen der Reihe nach den Stempel OPENING (M6).
4. Nach 6:22 ist die Uhr abgelaufen. Station 4 braucht eine eigene Brücke zur Frage von 6:17 (M1).

### Fragen-Kette

| Station | beantwortet | öffnet |
|---|---|---|
| Hook | – | „where are the jobs going?“ (0:24); erstes Teilstück der Antwort „at the door“ (0:42), neue Lücke „heavier for you, too“ |
| 1 The way in | Warum Anfänger zuerst: Lehrbuchwissen; weniger eingestellt, nicht mehr entlassen | „Then why does the unemployment rate look so calm?“ (2:25) |
| 2 The job opening | Junge sind ein kleiner Teil der Erwerbstätigen; eine nie ausgeschriebene Stelle zählt niemand als Entlassung | „So if you already have a job, you're safe?“ (4:15) |
| 3 The way back | Nur solange du ihn behältst; der Weg zurück ist schwerer; Zweifel; **Auflösung 6:04** | „What happens if those doors stay shut?“ (6:17) |
| 4 2030 | Prognose, Abschwung, Firma ohne Anfänger | „And someone can decide to open it. Some already have.“ (7:35) |
| 5 New door | IBM, Amazon, Fed, NBER | „Whether these doors open is up to …“ (9:31) → Schluss |

Die Kette hält. Die Klickfrage ist bei 6:04 beantwortet (58 %), also in der Auflösung von Station 3, wie im freigegebenen Gerüst. Die letzten 40 % tragen eine eigene, schärfere Frage.

Das schwache Glied ist Station 4. Ihre Frage (bleiben die Türen zu?) beantwortet sie mit einer bekannten Warnung und einem Clip, den es noch nicht gibt. Neu ist dort nur Goldmans Prognose.

### Wird das Titelversprechen bis 1:30 eingelöst?

Ja:
- 0:30: drei Jahre, jeden Monat weniger Junge (F1, die eine Zahl)
- 0:42: „at the door“
- 1:37: der Mechanismus (F5)

Das Ereignis mit Firmennamen folgt bei 2:58 (Meta, 6.000 offene Stellen).

„quietly“ wird an drei Stellen eingelöst: 0:42, 4:15 („without a sound“) und 6:04 („Quietly. Month after month.“). „Apocalypse“ fällt nur in Satz 1 und in der Auflösung, dort maßvoll („Not the kind with mass firings.“).

### Glaube ich am Ende die Antwort?

Überwiegend.
- **Tür 1 und Tür 2** glaube ich sofort: Lohndaten, Meta-Memo, Fed-Umfrage.
- **Tür 3** glaube ich halb. Goldman ist eine Notiz, die niemand lesen kann (F17 gelb). Die langen Suchen haben „many reasons“, und das sagt der Film selbst. Gut so.

Zweifel säen in v1 die Zuspitzungen:
- „many are paying“, obwohl der Film zwei Firmen zeigt
- „some never reopen“, stärker als die Quelle
- „eleven thousand young people“, obwohl es Praktikanten und Absolventen sind

Mit M3 sagt der Film genau so viel, wie die Quellen tragen. Dann glaube ich mehr.

### Hook nach §4 und Gegentest

| Fenster | Regel §4 | v1 | Urteil |
|---|---|---|---|
| 0–3 s | erste Worte = Titelworte; erstes Bild = Thumbnail-Motiv | „The A.I. job apocalypse has quietly begun.“; Glastür mit NOT HIRING, großer Text NOBODY IS HIRING | erfüllt; zum Bildtext siehe S9 |
| 3–30 s | erst das Warum (1–3 Sätze), dann eine Szene mit sichtbarem Einsatz, dann EINE Frage | Warum bei 0:03 (keine Welle, Quote niedrig, „you probably still have your job“); Szene bei 0:13 (dein Kind, „Not even a no.“); die Frage endet nach 71 Wörtern (0:30) | erfüllt (≤ ~80 Wörter); „Unemployment is low“ ohne Zahl (Prüfpunkt 1 des Texters): bestanden |
| 30–50 s | erster überraschender Fakt in kurzen Schlägen | 0:30 „first clue“, drei Jahre, jeder Monat; 0:42 erster Gewinn | erfüllt; erstes Ergebnis vor 0:45. „exposed“ (Prüfpunkt 2) ist für 45+ am TV ein Übersetzungsschritt und Wortlaut aus #25/#41 (M5) |
| 50–60 s | erster Gewinn, der die nächste Lücke öffnet | 0:47 Kernsatz-Anklang, 0:50 „heavier for you, too“ | erfüllt; 0:50 wird erst mit Bild konkret (M5) |
| Verbote | Fahrplan, Rückblick, Firmen, Einschränkungen, mehr als 1 Zahl oder Frage, Zitat vor 0:30, Pause am Ende | 1 Zahl („three years“), 1 Frage, keine Jahreszahl, keine Firma, kein Zitat, kein Clip, keine Pause am Ende | erfüllt; der Fahrplan folgt allerdings direkt bei 0:58 (M2) |

**Gegentest (Fremder, nur Ton, 60 Sekunden):**
- *Worum geht es?* KI kostet schon Jobs, aber nicht durch Kündigungen, sondern an der Tür.
- *Warum ist es echt?* Seit drei Jahren arbeiten jeden Monat weniger Junge in diesen Jobs als im Vorjahr.
- *Welche Frage ist offen?* Wo die Jobs hingehen, und warum die Türen auch für mich schwerer werden.
- *Hat er bei 0:45 einen stärkeren Grund zu bleiben als bei 0:30?* Ja. Bei 0:42 kommt das erste Ergebnis, bei 0:50 werde ich selbst betroffen.

**Bestanden.**

**Hook-Wahl:** A ist richtig, aus den Gründen in `hook-v1.md`. B klingt nach Nachrichtenlage und streift „Nobody pushed them out“. C stellt eine Methodenfrage. An A sind zwei kleine Stellen zu richten, „exposed“ und der letzte Satz (M5).

Zur Länge: Mit Kokoro (etwa 2,5 Wörter/s) fällt „three doors“ bei ≈ 0:59. Das ist eine Zähl-Uhr, keine Rechenzahl, und gilt nicht als zweite Zahl in Minute 1.

---

## 2. MUSS (sieben Punkte)

### M1 · 6:23–7:45 · Station 4: die bekannte Warnung, ein roter Clip, ein angekündigtes Szenario

**Problem.**
- **Die Warnung kennt jeder.**
  - Station 4 beginnt direkt nach dem Abo-Aufruf mit: „Last year, the head of one of the biggest A.I. labs put a clock on all this. Half of all entry-level office jobs, he warned, could disappear within five years.“
  - #25 (13.11.) hat: „One lab chief has warned this could cut half of all entry-level office jobs within five years.“ Dort war die Axios-Wiedergabe auch als Karte im Bild (Faktenzettel 0.13, F24).
  - Der Kenner hört den Satz auf diesem Kanal zum zweiten Mal. Für alle anderen ist es der meistzitierte KI-Job-Satz von 2025.
  - Ohne Brücke wirkt er wie ein neues Thema nach dem Aufruf.
- **C4 (Davos) ist rot.**
  - Der Satz ist im Panel nicht gefunden. #66 suchte einen ähnlichen im selben Video und fand ihn nicht (`clips.json`).
  - Jakob hat entschieden: kein Amodei-Clip, sondern eine Zitatkarte. Das VO liest den Axios-Inhalt ohne Anführungszeichen (F24).
  - Damit fällt auch „In Davos this year, he described where he thinks it leads.“
- **7:10 Goldman.** „Goldman's economists expect the bigger shift in the next downturn.“ ist vage: Was verschiebt sich? „In hard times, some never reopen.“ sagt mehr als F25, dort heißt es „companies rebuild without them“ (siehe M3).
- **7:20 Szenario.** „So picture twenty thirty“ kündigt das Szenario an. §3.6 verlangt: ohne Ansage betreten, ein Wort im Fluss. Es ist zudem das sechste „So“ am Satzanfang.
- **7:30 Bezug.** „For a while, it all works fine.“ folgt auf „A graduate with a degree, and no first job.“ Dadurch klingt „it all“, als ginge es dem Absolventen gut.
- **7:35 Wiederholung.** „But a door isn't a law of nature.“ „law of nature“ steht in #75 („Not a law of nature. A choice.“) und in Altern („Aging looks like a law of nature. It isn't one.“). §2.5.

**Ersatz** (v2 ≈ 6:16–7:13):

> You've probably heard one answer. Last year, the head of one of the biggest A.I. labs put a clock on all this. Half of all entry-level office jobs, he warned, could disappear within five years.
> That clock runs out in twenty thirty.
> He builds the very technology he's warning about, and his critics say he's spreading fear.
> Goldman's economists expect the bigger wave of job cuts in the next downturn. In good times, doors close quietly. In hard times, companies rebuild without those jobs.
> Twenty thirty, if nothing changes. A graduate with a degree, and no first job. A company full of experts, and no beginners.
> For a while, it works fine. Until the experts retire.
> But no door closes by itself. Someone decides to keep it shut. And someone can decide to open it. Some already have.

Was das bringt:
- „You've probably heard one answer.“ nennt die Bekanntheit, statt sie zu verstecken. So wird die Warnung zur ersten Antwort auf die Frage vor dem Aufruf.
- Der Kenner fühlt sich ernst genommen, und der Rückgriff auf #25 ist bewusst und kurz (§2.5).
- Im Szenario steht die Firma jetzt am Ende, damit sich „it works fine“ auf sie bezieht.
- „no door closes by itself“ sagt dasselbe wie F27, im Bild des Films.

**Zitatkarte** (Bild, ≈ 6:16):
- Kopf: DARIO AMODEI · CEO, Anthropic · Axios, 28 May 2025.
- Haupttext wie gesprochen, ohne Anführungszeichen: HALF OF ENTRY-LEVEL OFFICE JOBS · WITHIN 5 YEARS.
- Darunter klein: „Axios' summary of his warning, not a direct quote“.
- Wahlweise darunter wörtlich, nur im Bild und nicht gesprochen (ZK-Amodei, F24): „Most of them are unaware that this is about to happen.“
- Daneben startet die Uhr: MAY 2025 → MAY 2030.
- Weil #25 die Axios-Karte schon hatte, ist hier die Uhr das Hauptelement und die Karte klein.

Zu §1.10: Amodei kommt nur mit Interesse und Kritik vor und ist nicht stärker als die anderen Stimmen. Garman antwortet ihm in Station 5 (M6).

Kosten: −6 Wörter (mit der Goldman-Korrektur aus M3) und −11 s Clip. Station 4 dauert dann ≈ 58 s statt 71 s.

### M2 · 0:58–1:18 · Die Uhr: drei Definitionen direkt nach dem Hook

**Problem.**
- Von 0:58 bis 1:18 stehen 50 Wörter, bevor ein neuer Gedanke kommt: „To find the jobs, follow a working life. It passes through three doors. The way in: your first real job. The job opening: a job waiting to be filled. And the way back: finding work again after you've lost one. The way in first. Why would A.I. hit beginners hardest?“
- Das ist eine Inhaltsangabe, genau an der Stelle, an der laut §4 (Datenlage 16.11.) alle Filme die meisten Zuschauer verlieren.
- Die Definitionen liefern die Stationen ohnehin selbst: „Think about a first job“, „A job that never gets posted“, „Say it's you … your role is gone“.
- „follow a working life“ ist ein zweites Bild neben den Türen.

**Ersatz** (≈ 0:58–1:10, 28 Wörter):

> To find the missing jobs, check three doors. The way in. The job opening. And the way back.
> The way in first. Why would A.I. hit beginners hardest?

- „the missing jobs“ nimmt die Hook-Frage auf („where are the jobs going?“).
- „check three doors“ führt den Detektivton von „first clue“ weiter.
- Die Schilder erscheinen im Takt der Stimme.

Kosten: −22 Wörter, −9 s.

### M3 · Faktentreue: sechs Stellen sagen mehr als der Faktenzettel

| Zeit | v1 | Faktenzettel | v2 |
|---|---|---|---|
| 4:07 | „But many are paying for A.I. with jobs that never get posted.“ | F14 ist eine Deutung, gestützt auf F12 (Meta) und F13 (Aussagen von Firmenchefs). Gemessen ist nur die Fed-Umfrage (15 %, NY/NJ). „many“ ist nicht belegt | „But some of the biggest are paying for it with jobs that never get posted.“ |
| 7:10 | „In hard times, some never reopen.“ | F25 ist eine Prognose; der Sag-Satz lautet „companies rebuild without them“ | „In hard times, companies rebuild without those jobs.“ Dazu „the bigger wave of job cuts“ statt „the bigger shift“ (M1) |
| 8:27 | „Yet the head of its cloud business is hiring eleven thousand young people this year. He sells the computing power behind A.I.“ | F29: Amazon holt 2026 rund 11.000 Praktikanten und Absolventen. Garman hat es gesagt, er stellt nicht selbst ein. Die Rechenleistung verkauft AWS | Vor dem Clip: „Its cloud business sells the computing power behind A.I.“ Nach dem Clip: „This year, Amazon is still bringing in about eleven thousand interns and graduates.“ (M6) |
| 4:57 | „And if they were over thirty-five, the search took about five weeks longer.“ | F17: ab 35 rund fünf Wochen länger, unter 35 rund drei, jeweils im Vergleich mit anderen Entlassenen | „Over thirty-five, they searched about five weeks longer than others.“ Die Vergleichsgruppe am iMac prüfen (Fortune 30.10., Axios 3.11.) |
| 5:03 | „rarely seen outside a recession“ | F18 (Stahle): „rarely seen outside the aftermath of a recession“ | „rarely seen except after a recession“ |
| 9:06 | „And A.I. can help beginners catch up.“ | F31: NBER misst die Lücke zwischen höher und weniger Gebildeten (25–45 Jahre), nicht zwischen Anfängern und Erfahrenen | „And A.I. can help people catch up.“ Der Schluss „A.I. can lift a beginner. It can't do the learning for them.“ bleibt; er ist der Sag-Satz von F31, als Übertragung |

Dazu zwei kleinere Stellen:
- **4:43 Goldman, Satzbau.** „followed thousands of people who, in recent years, lost jobs …“ hat einen Einschub, und „followed“ klingt nach einer Langzeitstudie. v2: „Economists at Goldman Sachs looked at a decade of layoffs. People who lost jobs that A.I. can do were noticeably more likely to still be looking a year later.“ F17 deckt das: über 15.000 Entlassene der Jahre 2016–2025, nach einem Jahr mit rund 10 Prozentpunkten höherer Wahrscheinlichkeit noch arbeitslos. „still looking“ ist der Sag-Satz.
- **7:45 IBM-Zitat.** „And yes, it's for all these jobs …“ antwortet auf eine Frage, die der Zuschauer nicht gehört hat. v2: „Its head of people says it's "for all these jobs that we're being told A.I. can do."“ (F28). Gekürzt ist nur der Anfang, der Sinn bleibt gleich.

### M4 · 5:11–5:56 · Tür 3: Urteil zu früh, zwei unklare Sätze, zweimal „fair“

**Problem.**
- Das Urteil „So the third door still opens. But it's heavier than it used to be.“ fällt bei 5:11. Danach kommen noch zwei Belege für Tür 3: die Software als erste Leserin und die Klage. Nach dem Urteil klingt „And often …“ wie ein Nachtrag.
- 5:22 „The company behind the software says employers decide.“ Das Ohr fragt: Was entscheiden sie? Laut F20 sagt Workday, die Entscheidung treffe der Arbeitgeber.
- 5:34 „To be fair, not every economist is convinced.“ Wovon? Der Satz folgt auf die Klage. Es klingt, als zweifelten Ökonomen an der Klage.
- „To be fair“ (5:34) und „Fair enough“ (5:56) liegen 22 s auseinander.

**Ersatz** (≈ 4:28–5:46). Neue Reihenfolge: Goldman → lange Suchen → Software → Klage → Urteil → Zweifel.

> Economists at Goldman Sachs looked at a decade of layoffs. People who lost jobs that A.I. can do were noticeably more likely to still be looking a year later.
> Over thirty-five, they searched about five weeks longer than others.
> Across the country, for many reasons, long job searches are now at a level rarely seen except after a recession.
> And often, the first to read your application isn't a person. It's software.
> In one lawsuit, an older applicant says he applied in the middle of the night and was rejected within the hour. The software company says employers make the decisions.
> So the third door still opens. But it's heavier than it used to be.
> Not every economist thinks A.I. is behind all this. Young people without degrees are struggling too, which points to more than A.I. And blaming A.I. can sound better to investors than admitting business is slow.
> One labor economist says it plainly: "economists don't have a good explanation for what's happening with young workers right now."
> Fair enough. But the evidence does say this: the big number is calm. The doors are not.

Was das bringt:
- Das Urteil sammelt jetzt alle vier Belege.
- Der Zweifel folgt auf das Urteil und gilt dem ganzen Film („all this“). „Fair enough“ antwortet ihm. „fair“ steht nur noch einmal.
- §6.4 bleibt erfüllt: drei Einwände in je einem Satz, dann das Urteil.

Kosten: +1 Wort.

### M5 · Wortlaut früherer Filme und Stellen fürs Ohr

| Zeit | v1 | Problem | v2 |
|---|---|---|---|
| 0:30 | „Take the jobs most exposed to A.I.“ | #25: „the jobs most exposed to A.I. are already almost a fifth behind“; #41: „In the jobs most exposed to artificial intelligence“; „exposed“ ist ein Studienwort (Prüfpunkt 2 des Texters) | „Take the jobs A.I. is best at.“ (±0). Im Bild steht der Studienbegriff: most AI-exposed jobs |
| 0:50 | „Some of those doors are getting heavier for you, too.“ | nur mit Bild konkret | „Lose your job mid-career, and those doors get heavier for you, too.“ (+2). Das pflanzt Tür 3 hörbar und macht den 35- bis 54-Jährigen zum Subjekt |
| 2:25 | „So the first door is closing.“ | #25: „It's your kids who are finding the first door closed.“ | „So door one is closing.“ (−1). Passt zu „Door two.“ und „Door three.“ |
| 8:27 | „the warning you heard earlier“ | liegt zwei Minuten und eine Station zurück | „that warning about half of all entry-level jobs“ |
| 7:35 | „law of nature“ | #75, Altern | siehe M1 |

„the jobs A.I. is best at“ vereinfacht „most exposed“. Die Vereinfachung deckt sich mit F6 („genau das kann KI“) und mit dem Sinn von C1. Gelb wäre sie nur, wenn jemand „best at“ als Messung liest; darum gehört der Studienbegriff ins Bild.

### M6 · 8:27–9:36 · Station 5: Clip ohne Landung, Hoffnung als Liste, die vierte Tür nur im Bild

**Problem.**
- Die 11.000 stehen im Einordnungssatz vor dem Clip (8:27). Danach landet Garmans Satz nicht, denn der Film springt zu „Remember that Federal Reserve survey?“.
- Nach dem Clip folgen Fed (13 % gegen 15 %), NBER und „These are a few big names, not yet a turning point.“, ohne „aber“ oder „darum“ (§11). „a few big names“ zeigt über zwei andere Punkte hinweg auf IBM und Amazon zurück.
- Die Fed-Zahl ist der stärkste Beleg, dass es nicht nur große Namen sind. Sie gehört deshalb hinter „a few big names“, als „But“ (§11: erst die Lücke zwischen Getanem und Nötigem, dann die Gegenbewegung).
- Die vierte Tür steht nur in der Bildidee (7:45 „4 THE NEW DOOR“), nie im VO.

**Ersatz** (≈ 7:55–9:12):

> Amazon has cut tens of thousands of office jobs. Its cloud business sells the computing power behind A.I. And its boss has an answer for that warning about half of all entry-level jobs.
> [CLIP C5]
> This year, Amazon is still bringing in about eleven thousand interns and graduates.
> These are a few big names, not yet a turning point. But it's not only them. Remember that Federal Reserve survey? Almost as many companies were hiring more people to make use of A.I. as were hiring fewer because of it. Door two can open, too.
> And A.I. can help people catch up. In one experiment, people without a degree who worked with an A.I. assistant closed most of the gap to people with one.
> Take the assistant away, and the gap came back. A.I. can lift a beginner. It can't do the learning for them. That still takes people.

Im Bild gibt es keine vierte Tür. Die drei Türen der Uhr bekommen der Reihe nach den Stempel OPENING:
- Tür 1 bei IBM (≈ 7:14)
- Tür 3 bei „swinging open from the inside“ (≈ 7:37)
- Tür 2 bei „Door two can open, too.“ (≈ 8:42)

So erntet Station 5 die Uhr, statt ein neues Element einzuführen (§11 Pflanzen und Ernten). „That still takes people.“ führt zu „people like you“ und zum Du-Satz.

Kosten: +18 Wörter (−9 im Einordnungssatz, +13 nach dem Clip, +14 für drei Brückensätze). Mit dem gekürzten IBM-Zitat (M3) hat Station 5 dann +16 Wörter.

### M7 · Länge und Clips: 10:30 statt ~10:00, und ohne C4 nur drei Clips

**Problem.**
- Die Stimme endet bei 10:30 (Rechnung des Texters). Die Vorgabe ist ~10:00, also 1.330–1.380 Wörter.
- Ohne C4 bleiben drei Clips mit 28 s ≈ 4,6 %, das Minimum nach §7.
- Zwischen C2 (Ende ≈ 3:33) und C5 (≈ 8:09) liegen in v2 276 s ohne Originalton.
- Jakob will echte Clips statt Karten (§7, 16.11.).

**Ersatz.**
- **Länge.** M1 bis M6 und die SOLL-Punkte ergeben 1.366 Wörter. Die Stimme endet bei ≈ 10:05, mit Endbild bei ≈ 10:20 (Abschnitt 5).
- **C5b als vierter Clip**, aber nur an einer Stelle. Gemeint ist Nickle LaMoreaux (Charter VQQSXRL_qdc, Konfidenz rot, Stelle offen).
  - Gesucht ist ihr Satz „The companies three to five years from now that are going to be the most successful are those companies that double down on entry-level hiring.“
  - Passender Platz: direkt nach „Some already have.“ (≈ 7:13), als Brücke von 2030 ins Heute. Einordnung etwa „One of them runs the people side of IBM.“
  - Danach im IBM-Satz statt der Karte: „Into the very jobs we're told A.I. can do.“ (F28-Sag-Satz).
  - Ergebnis: vier Clips mit ≈ 38 s ≈ 6,2 %. Der Abstand C5b → C5 beträgt ≈ 53 s, die Lücke ohne Originalton schrumpft auf ≈ 3:45 min, die Stimme endet bei ≈ 10:17.
  - **Nicht** an der IBM-Stelle hinter „tripling“: Dort lägen nur ≈ 39 s bis C5, und §7 verlangt ≥ 45 s.
  - Findet sich nur ihr „And yes …“-Satz, bleibt es bei der Karte.
- **C1b** (AAAS o_CkCKeK5Ao) ist Ersatz für C1, falls unter C1 Musik liegt.

---

## 3. SOLL (neun Punkte)

### S1 · 2:45 · „It only shows up as slower hiring.“

Der Kenner denkt: „Die Einstellungsrate zeigt es doch“ (JOLTS 3,4 % gegen 3,87 % im Schnitt 2019, F3). Der Film sagt „there's no layoff to count“. Das stimmt, aber ein Satz mehr macht es genau (Faktenzettel 0.3: „zeigt sich höchstens als niedrige Einstellungsrate“). Er schützt außerdem den Kernsatz gegen den Einwand „Die Statistik sieht es sehr wohl“. Kosten: +7 Wörter.

### S2 · 4:28 · „your role is gone“ → „your job is gone“

„role“ ist Personaler-Englisch, wie bei Tür 2. Kosten: ±0.

### S3 · 4:36 · „Update the résumé.“ → „Update your profile.“

Kokoro liest „resume“ als Verb. Das ist der eigene Ausweich des Texters. Kosten: ±0.

### S4 · 3:22 · McDermott: kürzer, und seinen Grund nennen

- „told investors that when people leave, he doesn't have to replace them“ wird zu „told investors he doesn't have to replace people who leave“. Subjekt und Verb stehen früh. Kosten: −2.
- Am iMac prüfen, was er direkt nach der Clip-Stelle sagt (clips.json C2, „kontext_nachher_30s“).
- Nennt er dort einen Grund für „good news“ (etwa Umschulung oder Wachstum), gehört der in einem Halbsatz nach „He calls that good news.“ (§1.9a, Sinn erhalten). Ohne Prüfung bleibt der Satz so.

### S5 · 3:47 · „surveyed“

„asked companies around New York that use A.I. what it's doing to their staff“ wird zu „surveyed companies around New York that use A.I.“. Kosten: −6.

### S6 · 4:02 · „The firings make the headlines. The quiet cut is far more common.“ streichen

Der Satz fasst zusammen, statt zu wenden (§11), und wiederholt den Fed-Satz von gerade eben. Kosten: −12.

### S7 · 1:18 · „You draft, you summarize.“

Drei Aufgaben reichen; „look things up“ ist die schwächste. Kosten: −4. Dazu bei 2:11 „And it's not stopping …“ ohne „And“ (−1).

### S8 · Schluss · „So next time“, „Doors get counted somewhere else.“

- „So the next time“ wird zu „So next time“ (−1).
- „Doors show up somewhere else.“ wird zu „Doors get counted somewhere else.“ (±0). Das greift drei Sekunden nach dem Kernsatz „doesn't count doors“ hörbar auf.

### S9 · Für Jakob, vor den Thumbnails (kein Textumbau)

1. **Tür-Motiv in #72 Bunker** (erscheint 7.12., zehn Tage vor #81).
   - #72 hat „A door that only opens for a few“, „everyone left outside“ und „Fair enough.“.
   - v1 und v2 meiden diese Wörter. Motiv und erstes Bild (Glastür) liegen aber nah beieinander (§9.4).
2. **Bildtext NOBODY IS HIRING** (von Jakob freigegeben).
   - Der Film zeigt IBM mit dreimal so vielen Anfängern, Amazon mit 11.000 und 13 % der Firmen, die mehr einstellen.
   - „nobody“ verspricht mehr als der Film (§9.5, §9.6, §8.4). Nur der Hinweis.
3. **Die vierte Tür fällt aus dem Bild** (M6). Das Gerüst hatte „(4) THE NEW DOOR“ in Klammern. Das ist eine Bildentscheidung, deshalb hier zur Kenntnis.

---

## 4. KANN

- **„Fair enough.“** steht auch in #72 („Fair enough. The owners don't love the word bunker.“). Einmal pro Film ist in Ordnung.
- **IBM „tripling“ ohne Basis.** Wahlweise „IBM hasn't said from how many.“ (+6). Der Kenner fragt danach; F28 sagt: nie eine Zahl dazudichten.
- **„A.I. agents“ (3:22).** 45+ am TV kennt das Wort vielleicht nicht. Das Bild erklärt es (eine Software, die Kundendienstfälle allein erledigt). Ohne Bild wäre „which sells A.I. that does office work on its own“ klarer (+5).
- **Hook-Schlag aus #79.** #79 (erscheint 6.12.) hat: „His study found no wave of job losses, and older workers were doing fine. But for the young, the first rung of the ladder was going missing.“ Der zweite Satz von #81 („There's no wave of mass layoffs.“) trägt denselben Gedanken, mit anderen Wörtern und einem eigenen Bild (Fabriktore). Er bleibt; Leiter und Sprosse sind gemieden.
- **„textbook“.** Roboter hat „And our movements are its textbook.“ Das ist ein anderer Sinn; der Satz in #81 bleibt.
- **„jobs report“** ist US-Wort. Für das englischsprachige Publikum passt es.
- **Werkzeug.** `regel_check.py` liest „A.I.“ als Ich-Satz (20 unechte Hinweise). Das ist kein Textproblem.

---

## 5. Kürzungsliste (v1 → v2: 1.399 → 1.366 Wörter)

**Gestrichen oder gekürzt:**

| # | Zeit v1 | Stelle | Wörter | Grund |
|---|---|---|---|---|
| 1 | 0:58–1:14 | „To find the jobs, follow a working life. It passes through three doors. The way in: your first real job. …“ → „To find the missing jobs, check three doors. The way in. The job opening. And the way back.“ | −22 | M2 |
| 2 | 4:02 | „The firings make the headlines. The quiet cut is far more common.“ | −12 | S6 |
| 3 | 6:49 | „In Davos this year, he described where he thinks it leads.“ und Clip C4 | −11 (−11 s) | M1 |
| 4 | 8:27 | Amazon-Einordnung | −9 | M3, M6 |
| 5 | 3:47 | „asked … what it's doing to their staff“ → „surveyed …“ | −6 | S5 |
| 6 | 4:43 | Goldman ohne Einschub | −5 | M3 |
| 7 | 1:18 | „You summarize, you draft, you look things up.“ → „You draft, you summarize.“ | −4 | S7 |
| 8 | 4:57 | „And if they were over thirty-five, the search took …“ → „Over thirty-five, they searched … than others.“ | −3 | M3 |
| 9 | 3:22 | McDermott-Satz | −2 | S4 |
| 10 | 7:20 | Szenario ohne „So picture“, neue Reihenfolge | −2 | M1 |
| 11 | 7:35 | „law of nature“ → „no door closes by itself“ | −2 | M1 |
| 12 | 7:45 | IBM-Zitat ohne „And yes“ | −2 | M3 |
| 13 | 2:11, 2:25, 7:30, 9:52 | „And“, „the first door“, „it all“, „the next time“ | je −1 | S7, M5, M1, S8 |

**Neu dazu:**

| Stelle | Wörter | Punkt |
|---|---|---|
| nach C5: „This year, Amazon is still bringing in …“ | +13 | M6 |
| „It only shows up as slower hiring.“ | +7 | S1 |
| „You've probably heard one answer.“ | +5 | M1 |
| „But it's not only them.“ | +5 | M6 |
| „Door two can open, too.“ | +5 | M6 |
| „That still takes people.“ | +4 | M6 |
| „some of the biggest“ | +3 | M3 |
| „the bigger wave of job cuts“ | +3 | M1 |
| „companies rebuild without those jobs“ | +2 | M3 |
| Hook: „Lose your job mid-career, and …“ | +2 | M5 |
| „except after a recession“ | +1 | M3 |
| „Not every economist thinks A.I. is behind all this.“ | +1 | M4 |

Gleich lang geblieben, aber geändert: „best at“, „the year before“, „your job is gone“, „Update your profile.“, „employers make the decisions“, „help people catch up“, „Doors get counted“. Verschoben, ohne Wortänderung: das Urteil über Tür 3 (M4) und „These are a few big names …“ (M6).

**Je Abschnitt:**

| Abschnitt | v1 | v2 |
|---|---|---|
| Hook | 138 | 140 |
| Station 1 | 200 | 172 |
| Station 2 | 249 | 239 |
| Station 3 | 278 | 272 |
| Abo-Aufruf 1 | 25 | 25 |
| Station 4 | 144 | 138 |
| Station 5 | 277 | 293 |
| Schluss | 60 | 59 |
| Abo-Aufruf 2 | 28 | 28 |

**Nicht kürzen:**
- „Not even a no.“
- „That someone will never know.“
- die Fed-Sätze
- Goldman
- „You've done this before, you think.“ (der menschliche Schlag von Tür 3; der Texter hatte ihn auf der Reserve)
- die Auflösung
- der Kernsatz
- „For the people already inside, it may be.“
- „It can't do the learning for them.“

**Reserve, falls C5b dazukommt und 10:00 hart gilt:**
- „It's not stopping with the youngest. People in their late twenties are losing ground now, too.“ (−16)
- „For a while, it works fine.“ (−6; dann trägt „Until the experts retire.“ allein)

---

## 6. Die offenen Punkte des Texters

Aus `text-v1.md`, „Offen und vor der Hörfassung zu prüfen“:

1. **Clips.** Weiter offen, siehe Abschnitt 10. C4 ist durch Jakobs Entscheidung erledigt (Karte, kein Clip).
2. **Zeitgebundene Sätze.** Die Liste gilt weiter.
   - Weggefallen ist „In Davos this year“.
   - Neu dazu kommen „This year, Amazon is still bringing in …“ und „a decade of layoffs“ (Daten 2016–2025).
3. **Neue Daten vor dem Release.** Gilt weiter (Abschnitt 10).
4. **Aussprache.**
   - Erledigt: „résumé“ (jetzt „profile“) und „Davos“ (gestrichen).
   - Bleiben: „A.I.“, „ServiceNow“, „Goldman Sachs“, „IBM“, „twenty thirty“, „thirty-five“.
5. **Personen-Check.** Amodei und Garman sind gelb; Jakob informieren. Amodei steht jetzt nur noch auf einer Karte.
6. **Für Jakob.**
   - a) Tür-Motiv in #72: siehe S9.
   - b) **Name von Tür 2: „the job opening“ bleibt** (Einblendung 2 THE JOB OPENING). Gründe:
     - Es ist das Alltagswort aus den Nachrichten, das ein 45-Jähriger am Fernseher sofort versteht.
     - „opening“ steckt schon im Tür-Bild, ohne eine zweite Metapher aufzumachen.
     - Abgelehnt: „THE OPEN ROLE“ (Personaler-Englisch), „open job“ (klingt im Englischen schief), „the empty seat“ (ein zweites Bild neben den Türen).
   - c) Der #64-Satz bleibt draußen (Auftrag).
   - d) Länge: siehe M7.
7. **Reserve.** Nicht mehr nötig, v2 liegt in der Vorgabe. Die Reserve für den Fall C5b steht in Abschnitt 5.

Aus `hook-v1.md` („Prüfpunkte für den Kritiker“):
1. „Unemployment is low“ ohne Zahl: bestanden.
2. „exposed“: M5.
3. Hook-Zahl mit dem Novemberwert prüfen: Abschnitt 10.

---

## 7. Durchgang zwei: Regel-Checkliste §1–§9

| § | Urteil v1 | Begründung | v2 |
|---|---|---|---|
| **1 Haltung** | **bestanden**, mit Auflage M3 | **1.1** Staunen in Minute 1 und in jedem Akt (unten). **1.2** Quellen und Daten stehen im Bild, Namen nur dort, wo nötig. **1.3** kein Doom: „apocalypse“ maßvoll; jede Bedrohung bekommt im selben Akt eine Wirksamkeit (S4: „someone can decide to open it“). **1.4** Der Blick geht nach vorn (2030, Station 5); Superintelligenz kommt nur in den Abo-Aufrufen vor (Abschnitt 11). **1.5** „you/your“ 30-mal. **1.6** keine Ich-Sätze. **1.7** keine Bösewichte: Meta mit „not an easy tradeoff“, „For the people already inside, it may be.“ **1.9a** Jeder Chef mit Interesse: McDermott verkauft Agenten, Amodei baut die Technik und hat Kritiker, IBM strich Stellen und verkauft Beratung, Amazon strich Zehntausende und verkauft Rechenleistung. **1.10** kein Hinweis auf Anthropic im Film, McCrory nicht verwendet, Amodei nicht stärker als die anderen. Zu stark sind die sechs Stellen aus M3 | Auflage erfüllt |
| **2 Thema und Leitgedanke** | **bestanden**, mit Auflage M1 und M5 | **2.2** ein Leitgedanke (Türen statt Massenentlassungen). **2.4** Kernsatz bei 0:47 gepflanzt, bei 6:13 voll, bei 9:58 und 10:11 geerntet. **2.5** Wiederholungen: die Amodei-Warnung (#25), „most exposed“ (#25, #41), „the first door“ (#25), „law of nature“ (#75, Altern). **2.5f** Amodei und Garman gelb (Jakob informieren), Huang nicht im Film. **2.5g** Tür-Motiv in #72 (S9) | Auflagen erfüllt; Amodei als bewusster kurzer Rückgriff |
| **3 Story** | **bestanden**; 3.6 nicht, 3.5 nur zum Teil | **3.1** Die Fragen-Kette hält, die Auflösung fällt in Station 3 bei 58 % (wie im Gerüst). **3.2** Die Uhr ist hörbar, mit drei verschieden gebauten Urteilen; die vierte Tür steht nur im Bild (M6). **3.3** Etwas Neues alle 20–40 s. Ausdrückliche Fragen kommen meist alle 50–80 s. Die längste Strecke ohne ausdrückliche Frage ist Station 3 (4:15 → 6:04, 109 s); dort tragen die Du-Szene („And then the silence starts.“) und vier Belege. In v2 sind es 105 s (≈ 4:01 → 5:46). **3.3a** Jede Station endet mit but/therefore. **3.5** Die Lösungen sind der zweite Akt, mit Belegen und Einwänden, aber ohne Szene mit Menschen außer dem Du-Satz (Abschnitt 11). **3.6** „So picture twenty thirty“ kündigt an (M1). **3.8** Letzter Satz = Pointe, „subscribe“ zweimal mit Mission und als Frage, keiner im Hook, Aufruf 1 direkt nach der Auflösung | 3.6 erfüllt („Twenty thirty, if nothing changes.“); 3.5 offen |
| **4 Hook** | **bestanden** | Tabelle und Gegentest in Abschnitt 1. Auflagen klein (M5) | erfüllt, 140 Wörter, Ende 0:58 |
| **5 Satz und Sprache** | **bestanden**; Vorgabe ~10:00 **nicht bestanden** | **5.1** Sätze im Schnitt 7,8 Wörter, 10 Zahl-Stellen ≈ 1 pro Minute. **5.2** Bann-Liste 0 (Prüfskript und eigene Suche; „No one was let go“ ist keine Bann-Wendung). **5.4** überall „A.I.“, keine Stimm- oder Flüster-Tags. **5.5** 1.399 Wörter im Rahmen; die Stimme endet bei 10:30 (M7) | 1.366 Wörter, ≈ 10:05 |
| **6 Payoff** | **bestanden** | **6.1** Titel bei 0:30, 0:42, 1:37, 2:58. **6.2** sechs Punkte, zwei im letzten Drittel (unten). **6.3** Der Kenner lernt Neues (unten). **6.4** Zweifel in drei Sätzen, dann das Urteil; in v1 zweimal „fair“ und ein unklares „convinced“ (M4). **6.5** Der Rat sagt, wovor er schützt: „It keeps your company from running out of experts. And it's how your kids get in.“ **6.6** Staunen in Minute 1 und in jedem Akt (unten) | erfüllt |
| **7 Clips** | **bestanden** (Zählung); Wortlaut offen; C4 rot | Vier Clips, 8–10 s, 38 s ≈ 6,0 %, Abstände 90 s, 198 s und 94 s, je Quelle einer, jeder mit Einordnungssatz und „ORIGINAL FOOTAGE“. Kein Wortlaut und keine Zeitmarke am Video geprüft | drei Clips (Minimum), 28 s ≈ 4,6 %, Abstände 90 s und 276 s; C5b vorgeschlagen (M7) |
| **8 Titel** | **bestanden** | 39 Zeichen, „AI“ im Titel, Muster „HAS BEGUN“ (§8.7), von Jakob am 26.11. freigegeben. **8.4** Das Versprechen „has quietly begun“ wird eingelöst („But at the doors, yes. Quietly.“) | unverändert |
| **9 Thumbnails** | **nicht prüfbar** (keine Thumbnails) | Hinweise: Tür-Motiv in #72 (§9.4); Bildtext NOBODY IS HIRING verspricht mehr als der Film (§9.5, §9.6) | S9 für Jakob |

Dazu §11:
- Das Fundament steht in fünf Zeilen im Kopf von `text-v1.md`.
- Das Missverständnis ist ausgesprochen (0:03) und gebrochen (0:30–0:47).
- Pflanzen und Ernten gibt es neunfach.
- Verantwortung ist benannt (9:31), ebenso die Lücke zwischen Getanem und Nötigem („not yet a turning point“).
- Die Sicherheit ist hörbar kalibriert: „an early signal, not proof“, „expect“, „if nothing changes“, „says“, „claims“.
- „Wendung statt Zusammenfassung“ verletzt nur 4:02 (S6).

Zu §13: Das erste Bild ist das Thumbnail-Motiv, der Leitbild-Anker steht an vier Stellen, und jede Zeile hat eine eigene Bildidee.

### Nach dem Film weiß ich, dass …

1. *(Akt 1)* … seit drei Jahren jeden Monat weniger junge Leute in den Jobs arbeiten, die KI am besten kann, als ein Jahr zuvor. Das liegt an weniger Einstellungen, nicht an mehr Kündigungen, und jetzt trifft es auch die Ende Zwanzigjährigen.
2. *(Akt 2)* … Meta zu rund 8.000 Kündigungen auch 6.000 offene Stellen gestrichen hat, um andere Investitionen auszugleichen. Und laut New York Fed kommen auf jede Firma, die wegen KI entlässt, fast vier, die einfach weniger einstellen.
3. *(Akt 3)* … wer einen Job verliert, den KI kann, nach einem Jahr eher noch sucht, ab 35 etwa fünf Wochen länger. Und lange Suchen sind gerade so häufig wie sonst nur nach Rezessionen.
4. *(Akt 3, Kern)* … die Arbeitslosenquote Menschen zählt, nicht Türen. Darum bleibt die große Zahl ruhig, während die Türen zugehen.
5. *(letztes Drittel)* … IBM die Einstiegsstellen in den USA verdreifacht und Wiedereinsteiger dazuzählt, Amazon trotz Zehntausender gestrichener Bürojobs rund 11.000 Praktikanten und Absolventen holt, und fast so viele Firmen wegen KI mehr Leute einstellen wie weniger (13 % gegen 15 %).
6. *(letztes Drittel)* … ein KI-Assistent Menschen ohne Abschluss den Großteil der Lücke schließen lässt, die Lücke ohne ihn aber zurückkommt.

Sechs Punkte, zwei im letzten Drittel. Punkte 2, 3 und 6 sind auch für Kenner neu. **Bestanden.**

Nicht hängen geblieben sind „late twenties“ (zu kurz), die Klage (Uhrzeit ja, Aussage nein) und Goldmans Prognose (Station 4 ist zu dicht).

Die eine Erkenntnis (Kernsatz) kann der Zuschauer selbst erklären und auf die nächste Schlagzeile anwenden. Der Schluss gibt ihm das Werkzeug ausdrücklich: „So next time the jobs report says all is well, remember: …“

### Staunen-Probe

| Akt | Stelle | Wie stark |
|---|---|---|
| Minute 1 | 0:13 „Not even a no.“ · 0:42 „They're vanishing at the door.“ | stark (Gefühl) · stark (Aha) |
| 1 | 1:28 das Lehrbuch · 2:03 der Senior-Ingenieur und der, der einer geworden wäre | stark · stark |
| 2 | 2:58–3:08 6.000 offene Stellen, „That someone will never know.“ | stark, der beste Moment des Films |
| 3 | 5:22 nachts beworben, abgelehnt binnen einer Stunde | mittel (aus #70 bekannt, die Uhrzeit ist neu) |
| 4 | 7:30 „Until the experts retire.“ | mittel |
| 5 | 7:45 IBM verdreifacht, „for all these jobs …“ · 9:18 die Lücke kommt zurück | stark · mittel |

Mindestens eine Stelle in Minute 1 und in jedem Akt: **bestanden.**

### Kenner-Test: sechs Einwände

1. „Die Amodei-Warnung kenne ich.“ → M1 („You've probably heard one answer.“).
2. „Die Einstellungsrate zeigt es doch.“ → S1.
3. „Die Workday-Klage kenne ich aus #70.“ → Ein bewusster kurzer Rückgriff mit neuem Detail (Uhrzeit), ohne Namen, ohne 1,1 Mrd. (0.7). Hält.
4. „Ist das nicht einfach die Konjunktur?“ → Gimbel, Oxford Economics, die Jungen ohne Abschluss; danach das Urteil. Hält.
5. „Amazon streicht doch Zehntausende.“ → Steht im Satz vor dem Clip. Hält.
6. „Verdreifacht von welcher Basis?“ → KANN.

Neu für den Kenner:
- der 37. Monat in Folge (Okt. 2026)
- die 26- bis 30-Jährigen
- Metas 6.000 offene Stellen
- die Fed mit 4 %, 15 % und 13 %
- Goldman ab 35 (Okt. 2026)
- Stahle
- IBM zählt Wiedereinsteiger
- NBER (Lücke kommt zurück)

Fremde Thesen sind zugeschrieben. **Bestanden.**

### Zählungen

| Prüfung | v1 | v2 |
|---|---|---|
| Bann-Liste §5.2 | 0 | 0 |
| Ich-Sätze des Erzählers | 0 („we're“ nur in Zitaten von Meta und IBM) | 0 |
| Stimm- und Flüster-Tags | 0 | 0 |
| Zahlen in Minute 1 · Jahreszahlen · Fragen | 1 · 0 · 1 | 1 · 0 · 1 |
| Zahl-Stellen im ganzen Film (ohne Alter und Zähl-Uhr) | 10 (≈ 1 pro Minute) | 11 (≈ 1,1 pro Minute; „a decade“ dazu) |
| „subscribe“ | 2 (6:23, 10:18) | 2 (≈ 6:05, ≈ 9:53) |
| Clips | 4 · 38 s · 6,0 % | 3 · 28 s · 4,6 % |
| Wörter · Stimme endet | 1.399 · 10:30 | 1.366 · ≈ 10:05 |
| Sätze · Schnitt · längster | 180 · 7,8 · 22 | 181 · 7,5 · 22 |
| „you/your“ | 30 | 29 |
| „door(s)“ | 22 | 23 |
| „So“ am Satzanfang | 7 | 6 |
| Fragen | 10 | 10 |
| „fair“ | 2 | 1 |
| „ladder“, „rung“ | 0 | 0 |

---

## 8. Faktentreue: jede Behauptung gegen den Faktenzettel

Die Ampel bezieht sich auf das VO v1. Die Einblendungen in `text-v1.md` habe ich einzeln gegen den Faktenzettel gelesen. Sie stimmen, mit einer Ausnahme: Die Einblendung bei 4:57 braucht die Vergleichsgruppe.

### Rot und Gelb mit Änderung am Text

| Zeit | VO v1 | Ampel | Faktenzettel | v2 |
|---|---|---|---|---|
| 4:07 | „many are paying for A.I. with jobs that never get posted“ | gelb | F14 Deutung aus F12, F13, F13a | „some of the biggest are paying for it …“ (M3) |
| 4:43 | „followed thousands of people who, in recent years, …“ | gelb | F17: Auswertung von über 15.000 Entlassenen 2016–2025, Notiz nicht öffentlich | „looked at a decade of layoffs“ (M3) |
| 4:57 | „the search took about five weeks longer“ | gelb | F17: gegenüber anderen Entlassenen; unter 35 rund drei Wochen | „… than others“ (M3) |
| 5:03 | „rarely seen outside a recession“ | gelb | F18: „outside the aftermath of a recession“ (nur eine Quelle) | „except after a recession“ (M3) |
| 5:22 | „says employers decide“ | gelb | F20: Workday bestreitet, die Entscheidung treffe der Arbeitgeber | „says employers make the decisions“ (M4) |
| 7:00 | Clip C4 Davos | **rot** | clips.json C4: Satz im Panel nicht gefunden; F24 | gestrichen, Zitatkarte (M1) |
| 7:10 | „the bigger shift … some never reopen“ | gelb | F25 Prognose: „companies rebuild without them“ | „the bigger wave of job cuts … companies rebuild without those jobs“ (M1, M3) |
| 7:45 | „And yes, it's for all these jobs …“ | gelb | F28, Wortlaut je Bericht leicht anders | ohne „And yes“ (M3) |
| 8:27 | „the head of its cloud business is hiring eleven thousand young people“ | gelb | F29: Amazon, rund 11.000 Praktikanten und Absolventen 2026 | „This year, Amazon is still bringing in about eleven thousand interns and graduates.“ (M6) |
| 9:06 | „help beginners catch up“ | gelb | F31: Bildungslücke, nicht Anfänger | „help people catch up“ (M3) |

### Gelb laut Faktenzettel: Wortlaut bleibt, am Original prüfen

| Zeit v1 | Behauptung | Quelle | Was zu prüfen ist |
|---|---|---|---|
| 0:03 | keine Entlassungswelle, Arbeitslosigkeit niedrig | F3 (JOLTS über Zweitquellen), F4, F2 | JOLTS Oktober, Challenger November, BLS 4.12. |
| 0:30 | drei Jahre, jeder Monat unter dem Vorjahr | F1 (grün), Stand Oktober | Novemberwert des Dashboards (dann 38 Monate?) |
| 1:28 | das Lehrbuch („codified knowledge“) | F6 | Paper-Auszug; im Bild „Stanford DEL, Aug 2026“ |
| 1:52 | Clip C1 Chandar | clips.json C1 | Wortlaut, alte 16-%-Zahl, Musikbett |
| 2:03–2:11 | Erfahrene ohne Lücke, 26- bis 30-Jährige im Minus | F7 | Novemberwert (−3,4 % im Oktober) |
| 2:18 | „Every expert was a beginner once …“ | F8 (Gedanke ohne Namen) | – |
| 2:34 | „a small slice of the workforce“ | F10 (20–24 ≈ 9 %) | im Bild 20–24, nicht 22–25 |
| 3:22, 3:33 | McDermott: Karte und Clip | F13, clips.json C2 | Abschrift 22.4.; „good news“-Grund (S4) |
| 4:43–4:57 | Goldman | F17 | Vergleichsgruppe; Fortune 30.10., Axios 3.11. |
| 5:03 | lange Suchen | F18 | BLS November am 4.12.; Stahle-Link |
| 5:16–5:22 | Software als erste Leserin, Klage 0:55 → 1:50 | F20 | Behauptung der Klage, kein Urteil; Stand des Verfahrens am Upload-Tag (Antrag vom 10.11.) |
| 5:34–5:48 | Gimbel, Oxford Economics, Junge ohne Abschluss | F22 | Wortlaut Gimbel aus der CNN-Beschreibung |
| 6:34 | Amodeis Warnung als Axios-Wiedergabe | F24 | Karte mit „summary, not a direct quote“ |
| 7:10 | Goldman-Prognose | F25 | Fortune 22.10. |
| 7:45–8:18 | IBM: verdreifacht, neu geschrieben, Wiedereinsteiger, Stellenabbau, Beratung | F28 | Wortlaut LaMoreaux; keine Basis nennen |
| 8:27–8:45 | Amazon-Abbau, Clip C5 | F29, clips.json C5 | Satz im Kapitel 38:31 |
| 9:06–9:18 | NBER | F31 | – |

### Gedeckt (grün)

| Zeit v1 | Behauptung | Quelle |
|---|---|---|
| 0:30 | Vorjahresvergleich, 37 Monate | F1, 0.1 |
| 1:37–1:46 | weniger eingestellt, nicht mehr entlassen; „early signal, not proof“ | F5 |
| 2:58–3:13 | Meta: ~8.000 Stellen, ~6.000 offene Stellen, „offset the other investments“, „not an easy tradeoff“ | F12, 0.10 |
| 3:47 | Fed: 4 % entlassen, 15 % weniger eingestellt, NY/NJ, nur Firmen mit KI | F13a |
| 8:55 | Fed: 13 % mehr eingestellt | F13a |
| 9:52 | „the jobs report says all is well“ | F2 |

**Neu in v2 und gedeckt:**
- „It only shows up as slower hiring.“ (F3, F11, 0.3; gelb, JOLTS über Zweitquellen)
- „a decade of layoffs“, „still be looking a year later“ (F17)
- „than others“ (F17, Vergleichsgruppe prüfen)
- „except after a recession“ (F18)
- „employers make the decisions“ (F20)
- „Not every economist thinks A.I. is behind all this.“ (F22)
- „the bigger wave of job cuts in the next downturn“ und „companies rebuild without those jobs“ (F25)
- „This year, Amazon is still bringing in about eleven thousand interns and graduates.“ (F29)
- „Door two can open, too.“ (F13a, 13 %)
- „That still takes people.“ (Deutung aus F31: Ohne Assistent kommt die Lücke zurück)
- „the jobs A.I. is best at“ (Vereinfachung von F1 und F5, gestützt durch F6)
- „Lose your job mid-career …“ (F17, Vorgriff)

Kein neuer Fakt ohne F-Nummer.

---

## 9. Überschneidungen

- **#25** (13.11.):
  - Gleich oder fast gleich: „the jobs most exposed to A.I. are already almost a fifth behind“, „They're just not being hired.“, „It's your kids who are finding the first door closed.“, „One lab chief has warned this could cut half of all entry-level office jobs within five years.“ (dazu die Axios-Karte) und „So far, the data shows fewer hires, not mass layoffs.“
  - v1 hatte den Kernsatz schon neu gebaut. v2 ändert „most exposed“ und „the first door“ (M5) und macht Amodei zum bewussten Rückgriff („You've probably heard one answer.“, M1).
- **#41** (26.11.): „In the jobs most exposed to artificial intelligence“ (M5). Der Yale-Satz ist nicht verwendet.
- **#79** (6.12.):
  - Leiter und Sprosse sowie „Nobody fired him“ sind gemieden.
  - Den Gedanken „no wave of job losses … But for the young …“ trägt #79 in einem Satz; #81 sagt es mit anderen Wörtern (KANN).
  - #79 v1 hatte auch „To be fair, it was no wave of unemployment“. In v2 von #81 ist „To be fair“ weg.
- **#72** (7.12.): Tür-Motiv („A door that only opens for a few“, „everyone left outside“, „who opens the door?“) und „Fair enough.“ (S9, KANN).
- **#75 und Altern:** „law of nature“ (M1).
- **#70** (30.11.): Workday-Klage. #81 nimmt nur das neue Detail (Uhrzeit), ohne Namen und ohne 1,1 Mrd. (0.7).
- **#9, #49:** Block und „34 weeks“ sind nicht verwendet.
- **AI Crash:** eine andere Fed-Umfrage (Verbraucher). Keine Verwechslung, weil #81 „surveyed companies around New York“ sagt.
- **Inhalt neu für den Kanal:** Metas 6.000 offene Stellen, die Fed-Zahlen 4/15/13, Goldman ab 35, Stahle, der Canaries-Monatswert, NBER w34851, IBMs Wiedereinsteiger, Garmans 11.000. Nichts davon fand ich in den Hörfassungen der anderen Projektordner.

---

## 10. Vor der Hörfassung zu klären (am iMac, kein Textproblem)

1. **Clip-Wortlaute und Zeitmarken**, danach `tools/clip_check.py`:
   - **C1:** FX0De_ccROU, Kapitel 01:05. Ein Satz ohne die alte 16-%-Zahl. Liegt Musik darunter? Dann C1b oder Karte.
   - **C2:** tNNFJa5pUEg, über den Kurzclip 6qTr3KXZfis finden, nur aus der Hauptfolge schneiden. Dazu sein Grund für „good news“ (S4).
   - **C5:** 0ii_Fl9R6bw, Kapitel 38:31, vollständiger Satz.
   - **C5b:** VQQSXRL_qdc, der „double down“-Satz in 19:28 ohne Kapitel. Nur an der Stelle aus M7.
2. **Wortlaute der Zitatkarten:**
   - Amodei (Axios 28.5.2025, direkter Satz)
   - Gale (Memo, CNBC/NPR)
   - McDermott (Abschrift 22.4.2026)
   - Gimbel (CNN-Beschreibung)
   - Stahle (Allwork, Link suchen)
   - LaMoreaux (Fortune/Bloomberg)
3. **Neue Daten:**
   - BLS November (4.12.)
   - JOLTS Oktober
   - Challenger November
   - ADP-Canaries November (Mitte Dezember)
   - Betroffen: der Hook („For three years now“), „Unemployment is low“, „It only shows up as slower hiring“, die langen Suchen.
4. **Goldman:** Vergleichsgruppe für „five weeks longer than others“ (Fortune 30.10., Axios 3.11.).
5. **Personen-Check:** Amodei und Garman gelb, an Jakob.
6. **Zeitgebundene Sätze am Upload-Tag:**
   - „For three years now“
   - „This spring“ (Meta)
   - „Last year“ (Amodei Mai 2025, IBM-Abbau Nov. 2025)
   - „this year“ (IBM, Amazon)
   - „now“ (lange Suchen)
   - Bei Upload nach Silvester alle umstellen.
7. **Aussprache:** Probe-TTS der ersten 90 s, dazu „ServiceNow“, „Goldman Sachs“, „IBM“, „twenty thirty“. „Here's the first clue.“ mit kleiner Pause, „let go … let in“ betont.
8. **Für Jakob:** Tür-Motiv in #72, Bildtext NOBODY IS HIRING, die vierte Tür fällt aus dem Bild (S9).
9. **Workday-Klage:** Stand am Upload-Tag (Antrag auf Auflösung der Sammelklage vom 10.11.).

---

## 11. Was auch v2 nicht löst

1. **Station 4 bleibt der schwächste Akt.** Sie besteht aus Prognose und Szenario, neu ist nur Goldmans Ausblick. Sie ist jetzt kürzer, ehrlich und hat eine Brücke. Ein Beleg von heute fehlt dort, es sei denn, C5b kommt an die Übergangsstelle (M7).
2. **Fast fünf Minuten ohne Originalton** (≈ 3:33–8:09), solange C5b nicht gefunden ist.
3. **Die Hoffnung ruht auf Firmen mit Interesse und einer regionalen Umfrage.** Station 5 hat keine Szene mit Menschen außer dem Du-Satz (§3.5). Lehrstellen (F32) sind rot.
4. **Kein konkreter Rat für Tür 3.** Der 50-Jährige erfährt, dass die Tür schwerer ist, aber nicht, wie er sie aufdrückt. Der Faktenzettel hat dafür nichts Belastbares (F21: Berater-Umfragen).
5. **Superintelligenz kommt nur in den Abo-Aufrufen vor** (§1.4). Für einen Film über den Arbeitsmarkt von heute ist das vertretbar, für den Kanal ist es eine Ausnahme.
6. **Viele Stimmen** (Stanford, Meta, ServiceNow, Fed, Goldman, Indeed, Klage, Gimbel, Amodei, IBM, Amazon, NBER). Die Uhr hält sie zusammen, für den Fernseher ist es trotzdem viel.
7. **Die Klickantwort fällt bei ≈ 57 %.** Das Gerüst wollte es so. Die letzten 40 % tragen eine eigene Frage und eine eigene Pointe.

---

## 12. Kennzahlen

| Kennzahl | v1 | v2 |
|---|---|---|
| Wörter (gezählt wie `regel_check.py`) | 1.399 | 1.366 |
| Stimme endet (2,4 W/s, Clips, Clip-Ränder, Pausen) | 10:30 | ≈ 10:05 |
| mit 15 s Endbild | 10:45 | ≈ 10:20 |
| Hook: Wörter bis Ende der Hauptfrage · Hook-Ende | 71 (0:30) · 138 (0:58) | 71 (≈ 0:30) · 140 (≈ 0:58) |
| erstes Ergebnis | 0:42 | ≈ 0:42 |
| Titel konkret eingelöst | 0:30 · 1:37 · 2:58 | ≈ 0:29 · ≈ 1:27 · ≈ 2:51 |
| Uhr bis zur ersten Station | 50 Wörter (0:58–1:18) | 28 Wörter (≈ 0:58–1:10) |
| Auflösung der Klickfrage | 6:04 (58 %) | ≈ 5:46 (57 %) |
| Kernsatz | 0:47 · 6:13 · 9:58 | 0:47 · ≈ 5:55 · ≈ 9:32 |
| Abo-Aufruf 1 · 2 | 6:23 · 10:18 | ≈ 6:05 · ≈ 9:53 |
| Clips | 4 · 38 s · 6,0 % | 3 · 28 s · 4,6 % (mit C5b: 4 · ≈ 38 s · ≈ 6,2 %) |
| Clip-Abstände | 90 s · 198 s · 94 s | 90 s · 276 s (mit C5b: 90 s · ≈ 225 s · ≈ 53 s) |
| gesprochene Zitatkarten | 5 (Gale, McDermott, Stahle, Gimbel, LaMoreaux) | 6 (dazu Amodei ohne Anführungszeichen) |
| Zahl-Stellen | 10 | 11 |
| „you/your“ · „door(s)“ · „So“ am Satzanfang | 30 · 22 · 7 | 29 · 23 · 6 |
| „subscribe“ | 2 | 2 |
| Bann-Liste · Ich-Sätze · Stimm-Tags | 0 · 0 · 0 | 0 · 0 · 0 |
| `regel_check.py` | 20 Hinweise, alle unecht („A.I.“); Kontrolllauf 0 | 20 unechte; Kontrolllauf 0 |

Der Auftrag nennt als Ziel 1.330–1.380 Wörter und ~10:00. v2 liegt mit 1.366 Wörtern und ≈ 10:05 darin. Kommt C5b an der Stelle aus M7 dazu, sind es ≈ 10:17. Wer dann 10:00 halten will, nimmt die Reserve aus Abschnitt 5.
