# Fragen an die drei KIs

Befragt werden Claude Opus 5.6, das beste verfügbare GPT Astra und Grok 4.7 (Auswahl Lino, 29.12.2026: ChatGPT Astra und Grok neben Claude).

## Spielregeln
- Alle drei bekommen denselben Wortlaut, in einem frischen Gespräch ohne Vorwissen über den Film. Claude antwortet deshalb nicht aus dem Film-Thread heraus.
- Höchste angebotene Denkstufe. In Runde 1 recherchiert jedes Modell selbst im Web (Lino, 29.12.: keine kurze Antwort, sondern Tiefenrecherche). Danach ist die Suche bei allen an. Weicht ein Modell ab, wird das notiert. Diese Fassung gilt, wenn Lino die Variante mit eigener Recherche wählt; sonst bekommen alle dieselben geprüften Fakten.
- Nach der ersten Recherche den echten Verbrauch ansehen. Bevor es über 20 Dollar geht, Lino fragen.
- Jede Frage wird einmal gestellt. Keine Antwort wird wiederholt, bis sie gefällt. Bricht eine technisch ab, wird das vermerkt.
- Antworten vollständig ablegen. Im Film darf gekürzt, aber nichts umformuliert werden.
- Zahlen der KIs sind Behauptungen und werden vor dem Skript geprüft.
- In Runde 2 und 5 heißen die Pläne der anderen nur „Plan X“ und „Plan Y“, damit kein Modell nach dem Namen urteilt.

## Runde 1: Recherche und Plan
> Today is [DATE]. Research this thoroughly on the web before you answer: real basic income trials and what they found, current US population, tax and budget figures, and the strongest arguments against. Prefer primary sources and recent data, and keep searching until your numbers hold up. Then do the following. You are in charge of designing a basic income for the United States that actually works and lasts. Commit to one plan. State: (1) how much each person gets per month, and who gets it, (2) what it costs per year, (3) exactly who pays, with amounts that add up to the cost, (4) what existing programs you keep, change or end, (5) the year it starts and how it is phased in, (6) who is worse off under your plan, and by how much. Show your arithmetic. If you think no version can work, say so and prove it. Link a source for every figure you did not calculate yourself, and mark which figures are your own estimates. Maximum 1,500 words for the plan, then a list of sources.

## Runde 2: Der Angriff
> Here are two other plans for the same task. [PLAN X] [PLAN Y] For each one, name the single flaw most likely to make it fail, and show it with numbers. Then say which of the two is more dangerous to try, and why. Be direct. Maximum 400 words.

## Runde 3: Die Verteidigung
> Two others reviewed your plan and wrote this. [KRITIK 1] [KRITIK 2] Where are they right? Where are they wrong? Change your plan if you should, and state exactly what changed. If you change nothing, defend that. Maximum 400 words.

## Runde 4: Vier Menschen
> Apply your current plan to four people, ten years after it starts: a nurse earning $80,000, a truck driver whose job was automated, a retired couple living on Social Security, and a landlord with twenty apartments. For each: how much more or less money per month, and what changes in their life. Include the strongest reason each one might vote against your plan. Maximum 400 words.

## Runde 5: Die Wahl
> These are the final versions of the other two plans. [PLAN X] [PLAN Y] You may not choose your own. Which one would you put into law, and what one thing would you take from the other? Then finish this sentence in under 25 words: "Basic income works only if..."

## Ablage
Je Modell eine Datei in `gespraeche/`: genaue Modellkennung, Datum und Uhrzeit, Zugangsweg, Einstellungen, danach Frage und Antwort im Wortlaut.
