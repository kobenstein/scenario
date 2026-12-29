# Fragen an die drei KIs, Film #130

Film: „I Gave 3 AIs $1 Trillion a Year to Fix the Planet“. Gleiche Serie wie #129, befragt werden Claude Opus 5.6, GPT-6.3 Astra und Gemini 4 Neon. Lino hat die Befragung am 29.12. freigegeben, höchstens 20 Euro fal-Kosten für den ganzen Film, möglichst weniger ([kosten.json](kosten.json)).

## Was anders ist als bei #129
#129 ist ein Streit: Plan, Angriff, Verteidigung, Wahl. Hier wird mit einem festen Budget gespielt: Geld verteilen, dem Zweifler antworten, die Hälfte verlieren, weit in die Zukunft schauen, sich einigen. Aus dem Entwurf im Anruf sind „Wo liegen die anderen falsch?“ und „Welcher fremde Plan ist besser?“ in Runde 5 gewandert, die Überraschungsfrage in Runde 2. Neu ist die Kürzung in Runde 3.

## Spielregeln
- Es gelten die Spielregeln aus [FRAGEN.md von #129](../../../129-basic-income/code/docs/FRAGEN.md): gleicher Wortlaut, frisches Gespräch, höchste Denkstufe, jede Frage einmal, Antworten vollständig ablegen, Kosten nach jeder Anfrage mitzählen.
- Frage 6 in Runde 1 hieß zuerst „who loses“. Vor dem Start neutral umformuliert, weil Lino bei #129 den Blick nicht auf Verlierer lenken will.
- Alle Runden eines Modells laufen im selben Gespräch.
- Das Geld ist **zusätzlich** zu dem, was heute schon fließt (Begründung in [ZAHLEN.md](ZAHLEN.md)).
- Die Fragen nennen keine Schadenszahl und keine Bedarfszahl, damit wir den KIs nichts vorgeben.
- „Fix“ heißt in allen Fragen: Die Erde erwärmt sich nicht weiter.

## Runde 1: Das Budget
> Today is [DATE]. Research this thoroughly on the web before you answer. Prefer primary sources and recent data, and keep searching until your numbers hold up. You control $1 trillion of extra money every year, starting in 2027, on top of everything the world already spends on clean energy and climate. Your job: stop the planet from getting any hotter, and protect people from the warming that can no longer be avoided. Commit to one budget. State: (1) a table with at most eight lines that adds up to exactly $1,000 billion, with what each line buys, (2) how much other money, public or private, each line brings in, (3) in which year warming stops under your plan, and at how many degrees, (4) which rules or laws your plan needs that money cannot buy, (5) where advanced AI makes a real difference, and where it does not, (6) what changes for people whose work or income depends on fossil fuels today. Show your arithmetic. If $1 trillion a year is not enough, say so and state what would be. Link a source for every figure you did not calculate yourself, and mark your own estimates. Maximum 1,500 words, then a list of sources.

## Runde 2: Der Zweifler
> Someone tells you: "I don't care about the climate. I care about my bills, my job and my kids. Why should this money not go to them?" Answer that person honestly, in money and in daily life, not in degrees. Include the strongest point on their side. Say in which year the money has paid for itself, if it ever does, and how sure you are. Then: what is one thing almost everyone believes about fixing the climate, on either side of the debate, that is wrong? Prove it with a source. Maximum 400 words.

## Runde 3: Die Kürzung
> Bad news. Your budget has just been cut in half, to $500 billion a year. Rewrite the table so that it adds up to exactly $500 billion. What do you cut first, what do you protect to the last dollar, and why? What does the cut change: the year warming stops, the temperature, and the lives affected? Then name the single line in your budget that does the most good per dollar. Maximum 400 words.

## Runde 4: Sieben Generationen
> Your full $1 trillion a year is back. Compare two worlds: one with your plan, and one where today's policies simply continue. Describe an ordinary day for (1) a family in Phoenix, Arizona in 2035, (2) a farmer in Bangladesh in 2050, (3) a child born seven generations from now, around the year 2200. For each: what is different between the two worlds, and what does doing nothing cost? Give ranges, not single numbers, and say clearly where the science is uncertain or disputed. Do not exaggerate in either direction. Maximum 500 words.

## Runde 5: Die Einigung
> Here are the full budgets of two others who got the same task. [BUDGET X] [BUDGET Y] First: what did each of them see that you missed, and where is each of them wrong? Then write one shared budget that all three of you could sign. It must add up to exactly $1,000 billion. Mark every line where you gave up your own position, and name the one thing you refuse to sign. Finish this sentence in under 25 words: "The planet gets fixed when..." Maximum 500 words.

Danach vergleichen wir selbst, in welchen Posten alle drei gemeinsamen Budgets übereinstimmen. Das ist der Schluss des Films, gleich wie er ausgeht.

## Vor dem Skript prüfen
- Jede Zahl der KIs. Schadenszahlen aus der zurückgezogenen Potsdam-Studie nicht verwenden, auch nicht über Umwege (siehe ZAHLEN.md).
- Woher das Prinzip der siebten Generation kommt und wie es korrekt genannt wird.
- Abstand zu #102 „The Earth in 2050“ (19.12.): dort geht es um KI-Rechenzentren und eine Regel für sie. Rechenzentren, Amazonas, Punjab und Schildkröte hier nicht noch einmal erzählen.

## Ablage
Wie bei #129: je Modell eine Datei in `gespraeche/` mit Modellkennung, Datum, Uhrzeit, Zugangsweg, Einstellungen, Frage und Antwort im Wortlaut.
