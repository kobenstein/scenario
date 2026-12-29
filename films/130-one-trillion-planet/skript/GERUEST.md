# Gerüst, Film #130 „I Gave 3 AIs $1 Trillion a Year to Fix the Planet“

Stand 29.12.2026, von Lino freigegeben (17:07), Skript in Arbeit. Lino will: zuerst ganz klar, was auf dem Spiel steht, so dass es auch Skeptiker überzeugt. Danach ein echtes Experiment: Wie antworten die besten KIs von heute, und welche Lösung sehen sie?

## Fundament
- **Fokussatz:** Drei KIs sollen mit einer Billion im Jahr die Erwärmung stoppen, aber ihr erster Versuch geht nicht auf.
- **Grundfrage:** Can three AIs find a plan that adds up, even for people who don't care?
- **Erkenntnis:** Wir zahlen längst. Offen ist nur, wofür.
- **Missverständnis:** Klimaschutz klappt nur, wenn alle dran glauben und verzichten.
- **Kernsatz:** We're already paying. We just haven't chosen what for.

## Ablauf
**Hook (erste Minute).** Fertig geschrieben: [hook-v2.txt](hook-v2.txt). Offene Frage: Warum setzen zwei KIs gegen ihre eigene Antwort?

**Station 1: Was steht für mich auf dem Spiel?** Fünf Folgen in kurzen Bildern, erst für dich, dann für andere: Zuhause, Hitze, Essen, Wasser, Heimat ([FOLGEN.md](FOLGEN.md)). Dazu die Kosten der nächsten 50 Jahre als rote Fläche ([KOSTEN.md](KOSTEN.md)). Das Meer nie in Zentimetern allein, sondern als Rechnung (Hurrikan Sandy). Hausversicherung hier höchstens ein Satz. Neue Frage: Reicht eine Billion, um das zu stoppen?

**Station 2: Drei KIs, drei Pläne, und keiner geht auf.** Die Regeln des Experiments, dann die drei Ideen nebeneinander (Tabelle unten). Alle drei sagen, die Billion reicht nicht. Der Zweifler fragt: „Why should this money not go to them?“ Astra: „If you're struggling to pay rent, you have a very good argument.“ Dann finden sie Rechenfehler beieinander, und der Köder aus dem Hook löst sich. In Runde 6 setzen Astra und Gemini beide auf Claudes Jahr. Astra: „I'd bet on Claude's 2063 over our 2050.“ Gemini: „I'd bet on Claude's early 2060s.“ Der Grund: Das Geld reicht nicht für 2050. Später rechnet Astra noch einmal und nennt rund 2067. Neue Frage: Wer macht da freiwillig mit?

**Station 3: Und wenn es den Leuten egal ist?** Jede KI hat eine andere Antwort, und sie zerpflücken einander. Claude: „Ask people to pay, 4% do. Ask them to do nothing, 80% stay.“ Dazu eine Szene, Schweizer Haushalte oder Weirton in West Virginia, wo auf dem alten Stahlwerksgelände heute Batterien gebaut werden. Neue Frage: Gibt es einen Plan, den alle drei unterschreiben?

**Station 4: Der gemeinsame Weg.** Zuerst sinken Stromrechnungen, Verträge für Beschäftigte kommen vor jeder Schließung. Claude und Gemini holen das fehlende Geld dort, wo Staaten Öl, Gas und Kohle billiger machen, Astra nennt die Lücke weiter offen. Die Folgen aus Station 1 kehren zurück, jede mit dem, was der Plan dagegen tut. Ergebnis: rund 1,8 Grad, Ende der Erwärmung zwischen 2060 und 2067, laut den KIs. Claude gibt dem vollen Plan höchstens eine Chance von eins zu zehn.

**Schluss mit Bonus.** Etwa eine Minute über unsere Kinder: Bis etwa 2050 liegen die Linien mit und ohne Klimaschutz nah beieinander, danach gehen sie weit auseinander. Dann zurück zu dem, der sagt, das Klima sei ihm egal, und der Kernsatz.

**Durchgehend im Bild:** eine einfache Anzeige mit Versuch, fehlendem Geld und Jahr, in dem die Erwärmung stoppt.

## Drei KIs, drei Ideen
Jede KI bekommt im Film eine eigene Handschrift. Der Vergleich beginnt in Station 2, streitet in Station 3 und löst sich in Station 4 auf. Zahlen in Milliarden Dollar im Jahr.

| | Claude | GPT Astra | Gemini |
|---|---|---|---|
| Grundidee | Kohlekraftwerke früh kaufen und schließen (85) | zuerst Menschen schützen (300, am meisten von allen) | Fabriken, Wälder und CO2-Entnahme stärker fördern, Investoren absichern |
| So machen Leute mit | Gratisstrom zu Mittag, ohne Formular | automatisch 100 Dollar Gutschrift, einmal im Jahr | eigene Solaranlage und Batterie, günstigere E-Autos |
| Bester Dollar (Runde 3) | Methan | Frühwarnung | Methan und andere Gase |
| Erstes Versprechen | um 2060, 1,8 Grad | um 2050, 1,7 Grad | 2050, 1,65 Grad |

**Wo sie sich widersprechen (Runde 8, sinngemäß)**
- Astra zu Claude: Gratisstrom zu Mittag bringt Mietern wenig, die tagsüber arbeiten und sich keine Batterie leisten können.
- Claude zu Astra: Aus 120 Dollar Stromrechnung werden 20, aber nur einmal im Jahr.
- Claude und Astra zu Gemini: Ausländische Fabriken ab 2028 zahlen lassen, eigene erst ab 2030, das führt zu Streit im Handel.
- Gemini zu Astra: Dass Regierung und Opposition bis Juni 2027 zusammen Gesetze schreiben, ist unrealistisch.

**Worauf sie sich einigen:** kein neues Kohlekraftwerk, Verträge für Beschäftigte vor jeder Schließung, Hilfe ohne Formulare, 15 Jahre feste Abnahme für sauberen Strom, keine neue Steuer an der Zapfsäule, rund die Hälfte des Geldes für saubere Energie und rund ein Viertel für Schutz.

**Was offen bleibt:** Ob man eine Billion im Jahr überhaupt zusammenbekommt. Gemini glaubt eher nicht an einen gemeinsamen Topf.

## Stimmt das Experiment so?
Geprüft an den [Gesprächen](../code/docs/gespraeche/).
- **Stimmt:** In Runde 1 kannte keine KI die Antworten der anderen. Alle bekamen denselben Wortlaut. Eine zweite, einfachere Aufgabe kam erst nach der Kritik (Runde 9).
- **Genau bleiben:** Wir haben dazwischen nachgefragt, insgesamt neun Runden. Das muss der Film sagen. „Versuch 2“ kam nicht von selbst.
- **Genau bleiben:** Denkstufen und Zugang waren verschieden, die KIs durften im Netz suchen. Also nicht „exactly the same conditions“ sagen, sondern „the same task“.
- **Nicht sagen:** „free“ oder „gratis“. Wir haben bezahlte Zugänge benutzt.

## Quellen
Alle Zahlen für Hook, Folgen und Kosten stehen in [KOSTEN.md](KOSTEN.md) und [FOLGEN.md](FOLGEN.md). Dazu:
- **Helene:** Regen etwa 10 % stärker durch den Klimawandel ([World Weather Attribution](https://www.worldweatherattribution.org/climate-change-key-driver-of-catastrophic-impacts-of-hurricane-helene-that-devastated-both-coastal-and-inland-communities/)). Mary Ann Roser zog von Austin nach Asheville, ihr Haus blieb heil, das Wasser fiel aus ([NPR](https://www.npr.org/2024/10/09/nx-s1-5137024/climate-haven-hurricane-helene-asheville)).
- **Weirton:** [WV Public Broadcasting, 13.9.2024](https://wvpublic.org/it-feels-like-home-steels-heritage-lives-at-form-energy-weirton-site), 2024 rund 250 Beschäftigte, heute laut Form Energy über 500. Früher waren es 12.000, das muss der Film sagen.
- **Weglassen:** 80 % teureres Gemüse in den USA nach der Dürre 2022. Die [Studie](https://www.carbonbrief.org/mapped-16-times-extreme-weather-drove-higher-food-prices-since-2022/) misst nicht, welchen Anteil der Klimawandel hat.
