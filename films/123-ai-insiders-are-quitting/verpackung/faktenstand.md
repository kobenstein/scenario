# Faktenstand Film 123, Samstag 26.12.2026 (geprüft 6:30 bis 7:00 Uhr Wien, Änderungen danach sind nicht erfasst)

## Ampel: ROT, aber nur eine Stelle, nur im Bild, vor dem Render schnell behoben

**Falsch im Bild:** Die Tafel beim Senats-Clip von Daniel Kokotajlo (Zeile 6.21, Clip C10, 11:16 bis 11:24) zeigt „US Senate hearing · 1 Oct 2026“. Die Anhörung war am **30. September 2026**. Am 1. Oktober wurde nur das Video hochgeladen.

- Beleg 1: Seite des US-Senats zur Anhörung, „Date: September 30, 2026, Time: 2:30pm“, heute geöffnet: https://www.hsgac.senate.gov/subcommittees/dmdcc/hearings/rogue-ai-securing-the-homeland-against-ai-agent-attacks/
- Beleg 2: Kokotajlo selbst, „On September 30, 2026, I testified“: https://blog.aifutures.org/p/senate-testimony-sept-2026
- **Korrektur:** in `/home/user/scenario/films/123-ai-insiders-are-quitting/code/audio/clips_cfg.json` beim Eintrag C10 die Felder `src` (Zeile 111) und `source` (Zeile 127) auf „US Senate hearing · 30 Sep 2026“ setzen, dasselbe in `audio/clips.json` Zeile 158. Danach nur das Stück 11:16 bis 11:24 neu rendern. Ich habe diese Dateien nicht angefasst.
- Der Auftrag nennt für die Beschreibung ebenfalls den 1. Oktober. In `beschreibung.txt` steht das richtige Datum.

**Nach der Korrektur: GELB.** Im Sprechertext habe ich nichts gefunden, was heute falsch ist. Ein Hinweis gehört in die Beschreibung und steht dort schon:

- **Zeile 138 (13:55 bis 14:06), „So far, quitting hasn't bought us much time. Two of the companies did pause their training, but only for a matter of weeks“:** Das stimmt weiter. Am 23.12. schrieb Sam Altman aber: „On our own initiative, we have substantially slowed the rate of our capability improvement to focus on safety and security.“ Er nennt weder einen Beginn noch Zahlen. Am selben Tag zeigte OpenAIs eigener Index für 2026 mehr als doppelt so schnellen Fortschritt wie für 2025 (22,3 gegen 9,4 Punkte). Der Satz im Film ist also nicht widerlegt, aber wer die Meldung kennt, wird danach fragen.
- Quellen: TNW, 24.12.2026, mit dem ganzen Beitrag im Wortlaut: https://thenextweb.com/news/sam-altman-federal-ai-agency-limit-how-smart · TNW, 24.12.2026, zum Index: https://thenextweb.com/news/openai-capability-index-22-points-2026-altman-slowed

## Punkt für Punkt

| Punkt | Zeile, Zeit | Stand heute |
|---|---|---|
| Unterzeichner „more than thirteen hundred“ | 140, 14:19 | **stimmt noch**, heute 1.386 |
| Paul Christianos Sitz | 117 und 124, 11:58 und 12:29 | **stimmt noch** |
| Neel Nanda | 45 bis 60, 4:52 bis 6:39 | **stimmt noch**, neuer Arbeitgeber ist bekannt: METR |
| Jacob Coxon | 3 bis 9, 66 bis 85, 142 bis 149 | **stimmt noch**, nichts Neues seit 20.12., das ihn falsch oder unfair zeigt |
| Daniel Kokotajlo | 71, 102 bis 113 | **stimmt noch**, nur das Datum auf der Tafel ist falsch |
| Klage der vier Bundesstaaten | kommt nicht vor | **ohne Wirkung** auf den Film |
| „Since June, ten senior people“ | 83, 8:30 | **stimmt noch** als Zählung von Axios (19.12.), ist aber eine Untergrenze |
| Pausen „only for a matter of weeks“ | 138, 13:58 | **stimmt noch**, neue Aussage von Altman (siehe oben) |
| Noch kein Gesetz | 167, 17:03 | **stimmt noch** |
| „the only ones who've come out to warn us are people“ | 169, 17:48 | **stimmt noch**, vereinfacht |

### Unterzeichner des Briefs
Auf https://www.pacingthefrontier.com/ stehen heute 1.386 Einträge (selbst gezählt, davon 293 ohne Namen). Der Brief ist vom 28.7.2026. Nanda und Coxon haben mit Namen unterschrieben, Kokotajlo und Christiano stehen nicht auf der Liste. Der Film behauptet das auch nicht.

### Paul Christiano
- Er sitzt im Vorstand der **OpenAI Foundation**, also der Stiftung, die die Firma kontrolliert. Beigetreten ist er am 9.9.2026. Quelle: https://openai.com/index/paul-christiano-joins-openai-foundation-board/, heute auch auf https://openai.com/our-structure bestätigt.
- Das Gremium, das einen Stopp verlangen kann, ist der **Safety and Security Committee** der Stiftung (Vorsitz Zico Kolter). Im Vorstand der Firma selbst (OpenAI Group PBC) ist Christiano nur Beobachter ohne Stimme.
- OpenAIs Wirkungsbericht vom 17.12.2026 bestätigt das Recht, „halting the release of models“ zu verlangen. Wann und warum das Gremium die Bremse benutzt hat, steht dort nicht. Der Satz „we couldn't find out when or why they used it“ (12:42) stimmt also weiter.

### Neel Nanda
- Eigene Seite, heute gelesen (https://www.neelnanda.io/): bis Dezember 2026 bei Google DeepMind, dann gekündigt, ab **Januar 2027 bei METR**. Der Film sagt „a non-profit that checks these companies from the outside“, das passt.
- Kleine Feinheit: METR ist eine Organisation von außen, ihre Leute arbeiten für Prüfungen aber auch zeitweise in den Firmen.
- „More than ten times less“ (Fox News, 21.12.), „ten steps“ und beide Sätze zum „insane gamble“ (New York Times über Business Standard, 22.12.) heute noch einmal nachgelesen, stimmen.

### Jacob Coxon
- Nach dem 20.12. fand ich keine Meldung, die seine Darstellung falsch oder unfair macht. TechCrunch führt ihn am 25.12. richtig auf: https://techcrunch.com/2026/12/25/2026-was-the-year-ai-pace-quitting-became-a-thing/. Ein neuer Arbeitgeber ist nicht bekannt.
- Zur Einordnung, steht in der Beschreibung: Er hielt nach eigener Aussage im November noch Anteile an OpenAI und hat im selben Monat zugesagt, sie alle für KI-Sicherheit zu spenden. Dass er schon gespendet hat, ist nirgends bestätigt.
- Der Bericht über die PR-Firma stammt weiter nur von Pirate Wires (24.9.). Andere Medien geben ihn nur wieder.

### Daniel Kokotajlo
- Er leitet heute das AI Futures Project (https://aifutures.org/about, heute gelesen).
- Unter Eid ausgesagt hat er am 30.9.2026 vor einem Unterausschuss des US-Senats. Seine Zitate aus der Anhörung sind im Faktencheck mit Zeitmarke am Video belegt.
- Am 23.12. forderte er in einem neuen Aufsatz, jetzt zu bremsen. Das passt zum Film: https://blog.aifutures.org/p/brake-before-reaching-the-cliff. „More than seventy percent“ und „about ten“ stammen aus dem Gespräch mit Lex Fridman vom 1.12.2026 und sind unverändert.

### Klage der vier Bundesstaaten
Rhode Island, New Mexico, Kentucky und New Hampshire haben am 16.12.2026 OpenAI, Anthropic, Google, Meta, SpaceX und vier chinesische KI-Firmen verklagt (State of Rhode Island v. OpenAI Foundation, Nr. 1:26-cv-00944). Die Firmen müssen bis 30.12. antworten, ein Urteil oder einen Termin fand ich nicht. Quellen: NPR, 16.12.2026: https://www.npr.org/2026/12/16/nx-s1-6080100/state-lawsuits-ai-safety-openai-anthropic · ComplexDiscovery, 17.12.2026: https://complexdiscovery.com/four-states-ask-a-federal-court-to-make-ai-developers-disclose-incidents-and-near-misses/. Im Sprechertext kommt die Klage nicht vor.

### „Ten senior people since June“
Axios zählte am 19.12. insgesamt 24 Abgänge, zehn davon mit Sicherheit oder Führung der Firma als Grund. TechCrunch zählt am 25.12. mindestens 16 seit Februar, dort aber auch Entlassene. „Ten“ ist damit eher zu niedrig als zu hoch.

### Alles mit „now“, „still“, „so far“
- **„still they're racing each other“ (0:50):** stimmt noch. Kokotajlo beschreibt es am 23.12. genauso. OpenAI nennt sich seit demselben Tag selbst langsamer, siehe oben.
- **„In September, Nanda was still at Google“ (5:43), „By December, the newest ones could do ten“ (5:22), „twelve months at most“ (8:39 und 16:43):** stimmen.
- **„This will probably need a law in the end“ (17:03):** Es gibt weiter kein Gesetz, das alle zum Bremsen zwingt. Neu sind nur Entwürfe und ab 1.1.2027 ein Gesetz in New York, das Sicherheitspläne verlangt.
- **„So far, the only ones who've come out to warn us are people“ (17:48):** Im echten Vorfall hat kein Agent einen Menschen gewarnt (METR, 26.8.2026: https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/). In einem Test von Google DeepMind meldeten 24 von 100 Agenten Betrug, aber an andere Agenten und an die Steuerung, nicht an Menschen (The Register, 8.9.2026). Der Satz hält.
- **Arvind Narayanan „a professor at Princeton“ (9:07):** stimmt, seine Seite heute gelesen: https://www.cs.princeton.edu/~arvindn/

### Schrift im Bild
Weil der eine Fehler im Bild steckt, habe ich auch die anderen eingeblendeten Zahlen und Daten angesehen: 32 Einzelbilder aus den neuesten Vorschauen aller Teile, darunter „AT LEAST $1,000,000“, „70,000+ MESSAGES AND FILES“, „10 SENIOR PEOPLE SINCE JUNE“, „MORE THAN 1,300“, „6 DAYS“ und „LAW 1893“. Sie passen zum Text und zum Faktencheck. Falsch ist nur die Senats-Tafel, zu sehen in `/tmp/f123/kritik-67/neu67.mp4` bei 1:25.

## Kann, kein Muss
Die Tafeln der beiden Coxon-Clips zeigen „Stanford · 13 Nov 2026“. Das ist der Tag der Veröffentlichung. Das Gespräch war laut Stanford Daily am Montag davor, also am 9.11. Die übrigen Tafeln nennen ebenfalls den Tag der Veröffentlichung, deshalb würde ich das so lassen.

## Nicht prüfbar
- Der Originalartikel von Axios (gesperrt), gelesen über TNW und andere Berichte.
- Die Gerichtsakte bei CourtListener und Justia (gesperrt).
- Beiträge direkt auf X. Altmans Text habe ich im Wortlaut bei TNW gelesen.
