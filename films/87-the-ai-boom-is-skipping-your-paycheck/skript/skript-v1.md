# #87 The AI Boom Is Skipping Your Paycheck · Skript v1

Stand 6.12.2026 · Fassung des Texters, noch ohne Kritik und ohne Faktencheck · Grundlage: REGELN.md, faktenzettel.md (einzige Faktenquelle), clips.json, geruest-v1.md · Hook: Variante A aus hook-varianten-v1.md

**Sprechtext: 1.490 Wörter = 10:16 min bei 145 Wörtern/Minute · 4 Clips (ORIGINAL FOOTAGE), geschätzt 37 s · Laufzeit etwa 10:53 min · mit 15 s Schlussbild etwa 11:08 min · Clip-Anteil 5,7 % (Ziel ≤ 8 %) · Abo-Aufruf 2× · Kurs-Satz 1× · Werbe-Haken 3×**

- **Titel:** „The AI Boom Is Skipping Your Paycheck“. Die ersten Worte des Films sind der Titelsatz.
- **Kernsatz:** „The K follows the paycheck.“ Er klingt im Hook an (Titelwort „paycheck“, dazu „Something bent the K … bend it again“), fällt bei 5:00 als Auflösung des Rätsels und kehrt bei 10:15 zurück: „The A.I. boom is skipping your paycheck. But the K follows the paycheck. Move the paycheck, and the K moves with it.“
- **Hauptfrage im Hook (0:20):** „So will this boom ever reach your paycheck?“ Sie kehrt bei 9:49 wörtlich zurück. Die Antwort („Not by waiting.“) und der Kernsatz stehen im letzten Fünftel.
- **Rätsel mit Uhr in der Mitte:** Was hat den unteren Arm gebogen? März, Frühjahr, Sommer, Oktober, November. Auflösung bei 4:06 bis 5:00.
- **Eine Metapher:** das K und sein Biegen. Der echte Gegenstand, der wiederkehrt, ist der Gehaltszettel (Hook, SK Hynix, dein Schritt in Station 8, Schlussbild).
- **Erzählhaltung:** Hauptperson ist „you“. Kein Erzähler-Ich außer im vorgeschriebenen Kurs-Satz. Keine Partei, keine Bösewichte.
- **Bedrohung und Wirksamkeit:** Station 2 und 3 nennen drei Lasten und enden auf der Wende („And yet this year, that arm bent upward“). Jede Last bekommt später ihren eigenen Hebel: gekürzte Erhöhung → Vertrag und Angebot in der Hand · Stromrechnung → Ohio-Regel und Anhörung · wartender erster Job → Lehre und Year Up. Der Jobverlust kommt erst in Station 7 und dort zusammen mit der Lohnversicherung.

## Lesehilfe

- Zwischen den Marken SKRIPT START und SKRIPT ENDE ist alles gesprochener Text. Ausnahmen: die Zeilen mit `##` (Stationen mit geschätzter Zeit) und alles in eckigen Klammern.
- In eckigen Klammern stehen nur die vier Clip-Marken (eigene Zeile, mit der Kennung aus clips.json) und die drei Werbe-Marken (hinter dem Frage-Satz, Stelle für eine Werbeunterbrechung nach REGELN §3.9). Der Wortlaut der Clips steht mit Absicht nicht im Text.
- Vor jeder Clip-Marke steht ein Einordnungssatz, der sagt, wer spricht. Die Sätze direkt nach einer Clip-Marke sind ohne den Wortlaut geschrieben und werden nach dem Anhören angepasst.
- Zeiten sind Schätzungen: 145 Wörter pro Minute plus die geschätzten Clip-Längen aus clips.json (C1 9 s, C3 10 s, C2 8 s, C5 10 s).
- Im Sprechtext steht „A.I.“ (REGELN §5.4). Keine Regie-Tags, kein Flüstern. Die Marken in eckigen Klammern und die Zeilen mit `##` werden vor der Sprachausgabe entfernt.
- Die Notizen um das Skript vermeiden die Suchwörter der Regeln und sagen stattdessen Abo-Aufruf, Kurs-Satz, Werbe-Marke und Clip-Marke. So liefert die Textsuche über die ganze Datei genau die geforderten Treffer: zweimal der Abo-Aufruf, einmal der Verweis auf den angepinnten Kommentar, drei Werbe-Marken, vier Clip-Marken.
- Sprechtext für das Prüfskript herausziehen: `awk '/^<!-- SKRIPT START -->/{f=1;next}/^<!-- SKRIPT ENDE -->/{f=0}f' skript-v1.md | grep -v '^## ' > vo-v1.txt`, danach `python3 tools/regel_check.py vo-v1.txt`. Das Prüfskript hält „A.I.“ für einen Ich-Satz. Mit einer Kopie, in der „A.I.“ durch „AI“ ersetzt ist, bleibt genau ein Hinweis: der vorgeschriebene Kurs-Satz.

<!-- SKRIPT START -->

## 1 · Hook · 0:00–1:00

The A.I. boom is skipping your paycheck.

This summer, the American economy grew at its fastest pace in years. Then payday comes. You check the number. There is a raise in it. A small one. For the typical full-time worker, prices rose more than twice as fast as pay.

So will this boom ever reach your paycheck?

Economists draw this economy as a letter. K. The upper arm climbs: the households at the top. The lower arm falls behind: the middle and the bottom. Most likely, yours.

But this year, the lower arm did something unexpected. It bent upward.

In March, the gap between them was the widest in more than a decade. By November, it had flipped: paychecks at the bottom were growing faster than paychecks at the top.

Something bent the K. Find out what, and you know how to bend it again.

## 2 · Dein Gehalt · 1:00–1:56

Why was that arm falling behind in the first place? At the New York Fed, economists track where all this growth goes. Here is one of them, Rachel Schuh.

[CLIP C1]

So where does it go instead?

One place is the boom itself. A.I. is expensive, and the money has to come from somewhere. In one survey this spring, more than half of American companies named what they would rather cut: bonuses and raises. If they follow through, your raise isn't skipped. It's spent.

Does it at least come back as jobs? Near Reno, Nevada, the data center build-out comes with more than four thousand construction jobs. Then the crews move on. What stays: seventy-three permanent jobs.

## 3 · Deine Stromrechnung, der erste Job deiner Kinder · 1:56–3:16

This boom builds a lot and leaves few jobs behind. But it does send one thing to your house: a bill.

Data centers need power around the clock, so the grid has to hold more in reserve. In America's largest grid, they caused nearly half of that cost. And unless the rules say otherwise, every customer shares it.

And the people just starting out? Your kids, your grandkids. More than four in ten young college graduates work in jobs that don't require a degree.

Mary Daly, who runs the San Francisco Fed, explains why that first job is slow to come.

[CLIP C3]

No villain in that story. A company unsure which skills it will need simply waits. And the price of waiting falls on whoever hasn't been hired yet.

That is what holds the lower arm down. A raise that gets trimmed. A bill that grows. A first job that waits. Nothing on that list pushes up.

And yet this year, that arm bent upward. What could possibly have done that? [MID-ROLL]

## 4 · Das Rätsel mit der Uhr: März bis November · 3:16–5:13

March. Economists at one of America's biggest banks track what actually lands in their customers' accounts. At the top, take-home pay is growing more than five times as fast as at the bottom.

At the New York Fed, researchers saw the same letter in what households spend. Their picture, from this spring:

[CLIP C2]

That was spring. Then summer comes, and the gap starts to close. October: spending at the bottom is up almost six percent. November: take-home pay at the bottom is growing faster than at the top. A second big bank puts it in writing: the K-shaped pattern has reversed.

So what was pushing from below?

Part of it is dull. Taxes. A recent law means less tax is withheld from paychecks, likely yours too. That lifts take-home pay, and it fades in about a year.

Part of it is people. At the bottom, workers became scarce, and people paid by the week switch jobs more often. This year, switchers got bigger raises than those who stayed.

And part of it is law. Nineteen states raised their minimum wage this year.

Notice what is not on that list: A.I.

It has happened before. After twenty twenty, workers were scarce for three years. That alone undid at least a quarter of forty years of rising inequality in pay.

So the K bent where pay rose fastest: at the bottom. And spending followed.

The K follows the paycheck.

This channel exists for one reason: so that the arrival of superintelligence goes well for everybody, not just for the upper arm. Want that too? Then subscribe.

## 5 · Der ehrliche Moment · 5:13–5:55

Is the K gone? No. Another measure, of hourly wages, still had the top ahead in September. In November, in the middle of a boom, the economy lost jobs. A bend made by scarce workers ends when workers stop being scarce. And in what people own, the gap has not closed. You could see both arms on a record Cyber Monday. Two things jumped at once: the priciest electronics, and soap.

Call it a first bend, not a repair. But it showed where the K gives: at the paycheck.

So can the boom itself be put into a paycheck, on purpose? [MID-ROLL]

## 6 · Hebel 1: der Vertrag · 5:55–6:51

In South Korea, it already is. SK Hynix is a chipmaker at the heart of the A.I. boom. Its workers have it in writing: ten percent of the company's operating profit goes to them. No cap. For ten years.

Put yourself on that payroll. Payday. The pay stub you know: gross pay, taxes. And one more line. A rough calculation puts it at about a hundred sixty thousand dollars per worker, before taxes. From this summer's quarter alone.

At Samsung, chip workers voted for a similar deal.

That is not charity. It is pay, written into a contract: when the company wins with A.I., the paycheck cannot be skipped.

The limit: those companies sit at the center of the boom. Yours probably doesn't. But remember the firms that would rather trim raises. Same technology. Opposite contract.

## 7 · Hebel 2 und 3: der Einstieg und der Absturz · 6:51–8:44

Still, a contract only helps people who already have the job. What about the ones trying to get in?

Germany has an old answer. Young people there sign on as apprentices: they learn a trade inside a company, paid from day one. Youth unemployment there is half the European Union's rate.

America has a training program called Year Up. Years later, its participants were still earning about eight thousand dollars more a year.

So when your kids choose their way in, count these as first-class routes: an apprenticeship, a trade, a program like Year Up. That protects them from an expensive degree with no job behind it.

And if the job you already have disappears?

Then the danger is the step down. The next job pays less, so you hold out, and months go by. Wage insurance is built for that moment: take the lower-paid job, and it covers half the gap, for up to two years. It keeps a layoff from becoming a permanent slide.

Economist Ben Hyman studied laid-off workers who had this insurance. Here he is, at a Stanford forum this fall.

[CLIP C5]

In the study, people got back to work faster, and the program paid for itself. America had it, and stopped taking new cases a few years ago. A bill in the Senate would test it again.

A contract. A first job. An insurance policy. All three sit in other hands: employers, states, Congress. So which part of the K can you move yourself? [MID-ROLL]

## 8 · Hebel 4: du · 8:44–9:49

Start with the power bill. Ohio wrote a rule: a data center must pay for most of the power it reserves, used or not. Afterwards, more than half of the expected demand disappeared.

More than twenty states now set special rates for their biggest power users, in hearings where you may speak. If a data center is coming your way, an evening there helps keep its build-out off your bill.

Then, your paycheck. Part of this year's bend was made by people who moved. So get an offer in hand first, then negotiate, or go. That protects you from the quiet pay cut: prices rise, your number stands still. But never quit without that offer. Remember November: the economy lost jobs.

And read your next pay stub line by line. If take-home is up only because less tax came out, that is the one-year effect. Knowing it protects you from spending a raise you never got.

## Schluss · 9:49–10:53

So will this boom ever reach your paycheck?

Not by waiting. Left alone, it builds a lot, leaves few jobs behind, and mails you the bill. But this year showed where the K gives.

If the machines keep getting better, the upper arm carries more every year. Whether any of it reaches everybody else comes down to how much of it passes through a paycheck.

The A.I. boom is skipping your paycheck. But the K follows the paycheck. Move the paycheck, and the K moves with it.

This channel exists so that the arrival of superintelligence goes well for everybody, on both arms of the K. Want a boom that reaches every paycheck? Then subscribe.

Want to learn how films like this are made? I will share my knowledge soon. The waitlist is in the pinned comment.

Next payday, check that number again. It is small, and it is the one thing the whole K follows.

<!-- SKRIPT ENDE -->

## Kurzliste

**Wortzahl:** 1.490 Wörter Sprechtext (Marken in eckigen Klammern nicht mitgezählt) = 10:16 min. Mit vier Clips etwa 10:53 min, dazu 15 s Schlussbild. Vorgabe 1.300 bis 1.500. Es bleiben 10 Wörter Luft, jede Ergänzung braucht eine Kürzung.

**Clips (4):**

| Clip | Wer | Marke bei | Länge geschätzt | Abstand zum Clip davor |
|---|---|---|---|---|
| C1 | Rachel Schuh, NY Fed | 1:12 | 9 s | – |
| C3 | Mary Daly, San Francisco Fed | 2:38 | 10 s | 77 s |
| C2 | Raji Chakrabarti, NY Fed | 3:38 | 8 s | 50 s |
| C5 | Ben Hyman, Stanford-Forum | 8:08 | 10 s | 4:22 |

Zusammen etwa 37 s = 5,7 % der Laufzeit. Kein Clip vor 0:30. C2 ist der erste Streichkandidat (laut clips.json), dann bleiben 3 Clips mit 29 s. C4 (David Deming) ist nicht eingebaut.

**Zahlen pro Minute:**

| Minute | Gesprochene Zahlen | Dazu weiche Mengen |
|---|---|---|
| 0 | keine | more than twice as fast · more than a decade |
| 1 | more than four thousand · seventy-three | more than half |
| 2 | four in ten | nearly half |
| 3 | almost six percent | more than five times |
| 4 | Nineteen states · twenty twenty · three years · at least a quarter · forty years | about a year |
| 5 | keine | – |
| 6 | ten percent · ten years · about a hundred sixty thousand dollars | – |
| 7 | about eight thousand dollars · up to two years | half (zweimal) |
| 8 | more than twenty states | more than half |
| 9 | keine | – |
| 10 | keine | – |

Das sind 15 gesprochene Zahlen in 10:53, also 1,4 pro Minute. Ohne Jahreszahl und Zeitspannen (twenty twenty, three years, forty years, ten years, two years) sind es 10, also 0,9 pro Minute. Alle sind rund und ausgeschrieben. Über der Regel liegen Minute 4 (fünf Zahlen in 16 Sekunden, das Vorbild nach 2020) und Minute 6 (SK Hynix).

**Payoff: Nach dem Film weiß ich, dass …**

1. … die US-Wirtschaft im Sommer so schnell wuchs wie seit Jahren nicht, die Preise für den typischen Vollzeit-Beschäftigten aber mehr als doppelt so schnell stiegen wie sein Lohn. (Hook)
2. … in einer Umfrage mehr als die Hälfte der US-Firmen für KI lieber Boni und Erhöhungen kürzt, und dass der Rechenzentrums-Ausbau bei Reno über 4.000 Baujobs bringt, aber nur 73 Dauerjobs. (Station 2)
3. … Rechenzentren im größten US-Stromnetz fast die Hälfte der Kosten fürs Vorhalten von Leistung verursacht haben. (Station 3)
4. … sich das K 2026 gebogen hat: Im März wuchs das Netto oben mehr als fünfmal so schnell wie unten, im November wuchs es unten schneller. Die Kräfte dahinter waren weniger Steuerabzug (verfliegt in etwa einem Jahr), knappe Arbeitskräfte mit Jobwechseln und höhere Mindestlöhne in 19 Staaten. KI war nicht dabei. (Station 4)
5. … SK Hynix seiner Belegschaft per Vertrag zehn Prozent des Betriebsgewinns zahlt, ohne Deckel, zehn Jahre lang, grob gerechnet rund 160.000 Dollar je Kopf aus einem einzigen Quartal. (Station 6)
6. … eine Lohnversicherung bis zu zwei Jahre die halbe Lücke zum alten Lohn ersetzt, dass Menschen damit schneller wieder arbeiteten und das Programm sich selbst trug, und dass die USA seit ein paar Jahren keine neuen Fälle annehmen. (Station 7, letztes Drittel)
7. … in Ohio mehr als die Hälfte der erwarteten Nachfrage verschwand, als Rechenzentren den Großteil ihrer bestellten Leistung bezahlen mussten, und dass mehr als 20 Staaten solche Tarife in Anhörungen festlegen. (Station 8, letztes Drittel)
8. … man nur mit einem Angebot in der Hand verhandelt oder wechselt, und dass man auf dem Gehaltszettel Brutto und Steuerabzug vergleicht, damit ein Steuereffekt von einem Jahr nicht als Erhöhung verplant wird. (Station 8, letztes Drittel)

Kenner-Test: Neu gegenüber den üblichen Videos zum K sind die Wende von 2026, die Liste der Kräfte ohne KI, die Zahl je Kopf bei SK Hynix, die Wirkung der Ohio-Regel und der Beleg zur Lohnversicherung.

**Regel-Check (Selbstprüfung des Texters):** Prüfskript 1 Hinweis, der vorgeschriebene Kurs-Satz. Bann-Liste und Wörter aus der Abgrenzung: 0 Treffer. Minute 1: ein Fragezeichen, keine Jahreszahl, keine Zahl. Längster Satz 22 Wörter, im Schnitt 9 Wörter. 16 Fragen im ganzen Text. Abweichungen: Zahlen pro Minute in Minute 4 und 6 (siehe oben).

## Gesprochene Form und Faktenzettel

Jede gesprochene Menge steht auf dem Faktenzettel. Diese Liste zeigt, wie gerundet wurde.

| Gesprochen | Faktenzettel |
|---|---|
| at its fastest pace in years | so schnell wie seit drei Jahren nicht (4,3 %) |
| prices rose more than twice as fast as pay | Wochenlohn +1,5 %, Preise +3,5 % |
| the widest in more than a decade | März: unten 1 %, oben 5,6 %, größte Lücke seit 2015 |
| paychecks at the bottom were growing faster | November: unten 4,8 %, oben 3,4 % |
| more than half of American companies | 54 % kürzen für KI eher Boni und Erhöhungen (Umfrage 3/2026) |
| more than four thousand construction jobs … seventy-three permanent jobs | Reno: mehr als 4.000 Baujobs, 73 Dauerjobs in zehn Jahren |
| nearly half of that cost | 46 % der Kapazitätskosten im größten US-Stromnetz |
| More than four in ten young college graduates work in jobs that don't require a degree | 42,5 % der jungen Akademiker unterbeschäftigt (NY Fed Q3) |
| more than five times as fast | 5,6 % gegen 1 % |
| the gap starts to close (summer) | BofA-Zitatkarte in clips.json: „began over the summer“ |
| up almost six percent | Ausgaben unten im Oktober +5,9 % |
| the K-shaped pattern has reversed | PNC-Zitat |
| it fades in about a year | weniger Einbehalt, wirkt etwa ein Jahr |
| switchers got bigger raises than those who stayed | Wechsler +4,4 %, Bleiber +3,9 % (Feb. 2026) |
| Nineteen states raised their minimum wage this year | 19 Staaten zum 1.1.2026 |
| After twenty twenty … three years … at least a quarter of forty years of rising inequality in pay | 2020 bis 2023, ein Viertel bis ein Drittel des Anstiegs aus 40 Jahren (Stand 2023) |
| Another measure, of hourly wages, still had the top ahead in September | Atlanta Fed: 3,8 % gegen 3,4 % |
| the economy lost jobs | November: minus 6.000 Stellen |
| a record Cyber Monday … the priciest electronics, and soap | 15,6 Mrd. $, Hygieneartikel 320 % über dem Oktober-Schnitt, Anteil der teuersten Elektronik +67 % |
| ten percent of the company's operating profit … No cap. For ten years. | SK hynix: 10 %, ohne Deckel, 10 Jahre (seit 9/2025) |
| about a hundred sixty thousand dollars per worker, before taxes | rund 160.000 $ je Kopf aus dem Sommerquartal (eigene Rechnung) |
| At Samsung, chip workers voted for a similar deal | 74 % für 10,5 % des Chip-Gewinns als Aktien |
| half the European Union's rate | 7,5 % gegen 15,5 % |
| Years later … about eight thousand dollars more a year | Year Up: nach sieben Jahren rund 8.000 $ mehr (Stand 2022) |
| half the gap, for up to two years | Lohnversicherung: bis zu 2 Jahre die halbe Lücke |
| people got back to work faster, and the program paid for itself | NBER 2024 |
| stopped taking new cases a few years ago | seit Juli 2022 keine neuen Fälle |
| A bill in the Senate would test it again | Entwurf S.5518 (24.9.2026) will Piloten |
| must pay for most of the power it reserves, used or not | Ohio: mindestens 85 % der bestellten Leistung |
| more than half of the expected demand disappeared | erwartete Last von 30 auf 13 Gigawatt (Stand 2025, Zweitquelle) |
| More than twenty states | 23 Staaten mit Tarifen für Großverbraucher (Mai 2026) |

## Offene Punkte

1. **Clips ungeprüft.** Alle vier sind in clips.json gelb: Wortlaut und Zeitmarken fehlen. Die Sätze nach C1 („So where does it go instead?“), C3 („No villain in that story.“) und C5 („In the study …“) müssen nach dem Anhören angepasst werden. Sagt bei C5 Ioana Marinescu den besseren Satz, ändern sich Einordnung und Folgesatz. C1 beginnt laut Beschreibung mit „A declining labor share means …“: Schnittpunkt und Abstimmung mit #86.
2. **„One place is the boom itself.“** Das ist eine Einordnung ohne Zahl. Belegt ist nur die Umfrage. Bitte am Original prüfen, wer befragt wurde und ob „would rather cut“ den Wortlaut trifft.
3. **Reno.** Welches Projekt ist gemeint, und sind die 73 Dauerjobs eine Zusage über zehn Jahre? Die zehn Jahre werden nicht gesprochen.
4. **Zwei Sätze stehen so nicht auf dem Faktenzettel:** „unless the rules say otherwise, every customer shares it“ (aus Hebel 4 abgeleitet) und „in hearings where you may speak“ (Allgemeinwissen zu Tarifverfahren).
5. **„work in jobs that don't require a degree“** ist die Definition der NY Fed für „unterbeschäftigt“. Der Faktenzettel nennt nur das Wort.
6. **„rising inequality in pay“** engt den Ungleichheits-Anstieg auf Löhne ein, „at least a quarter“ nimmt die untere Grenze der Spanne. Beides bitte an der Studie prüfen.
7. **Hook:** Der untere Arm ist dort „the middle and the bottom … Most likely, yours“. Die Zahlen der Wende vergleichen unten und oben. Wo die Mitte steht, sagt der Faktenzettel nicht.
8. **Mindestlohn:** Die Erhöhung kam am 1.1.2026, also vor dem Tief im März. Der Text sagt „this year“ und zählt sie zu den Kräften, behauptet aber nicht, sie sei zwischen März und November passiert.
9. **„likely yours too“** beim Steuerabzug gilt für die meisten, nicht für alle Gehaltszettel.
10. **Zeitwörter** („This summer“, „this year“, „this spring“, „this fall“, „a few years ago“) setzen einen Erscheinungstag im Dezember 2026 voraus. Erscheint der Film im Januar, müssen sie geändert werden.
11. **Abstand C3 zu C2** nur etwa 50 s (Regel mindestens 45 s). Mit echten Clip-Längen neu messen.
12. **Nicht gesprochene Einwände:** dass laut NY Fed bis Anfang 2026 eher Vermögen und Preise das Ausgaben-K trieben (steckt nur in „from this spring“ vor C2), und dass die KI-Entlassungen Ankündigungen sind. Die Preise stehen nur im Hook.
13. **Aussprache für die Stimme:** „SK Hynix“, „Schuh“, „Year Up“, „A.I.“.
14. **Marktcheck** für Hook und Gerüst (REGELN §2.5e) hat der Texter nicht gemacht. marktcheck.md, die Endprüfung und die Rohrecherche wurden nicht gelesen.
15. **Wirksamkeit im selben Akt (REGELN §1.3):** Station 2 und 3 zählen die Lasten auf, die passenden Hebel kommen erst ab 5:55. Der Akt endet zwar auf der Wende, der Kritiker sollte aber prüfen, ob die zwei Minuten zu schwer wirken.
