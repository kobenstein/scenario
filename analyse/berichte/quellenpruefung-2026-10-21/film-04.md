# Quellenprüfung Film 4 – „You Don't Have to Work Anymore“ (Stand 21.10.2026)

**Geprüfte Fassung:** `/mnt/project-files/scenario/film-04-v2/render/subtitles.srt` (Fassung 3, 9:32). Die drei eingebetteten Clips habe ich zusätzlich geprüft: Musk und Altman sind ins Bild eingebrannt und stehen nicht in der .srt. Grundlage dafür sind `film-04-v2/audio/clips.json`, `segments.json` und die Einzelbilder in `film-04-v2/clips/{M,S,A}/`.
**Ergebnis:** 20 Tatsachenaussagen geprüft: **✅ 18 · ⚠️ 2 (beide leicht) · ❌ 0 · ❓ 0**.
**Fazit:** Erfunden ist nichts. Alle Studien, Personen, Zitate und Clips gibt es wirklich, und sie sind richtig zugeordnet. Zwei Stellen sind leicht zugespitzt.

Wichtig vorab: Die Endfassung ist ein völlig anderer Film als die älteren Skripte (`film-04-agents/script.md`, „Agenten + Einkommen“). Agenten, IDC, METR, Klarna, Stanford, BLS, Alaska, Trump-Konten, Marienthal usw. kommen **nicht mehr vor**. **„1 Milliarde Agenten“ steht nicht in der Endfassung**, weder im Sprechertext noch in einem Clip. Dazu ist also nichts zu tun.

## 1. Muss geändert werden

Keine Einträge. Es gibt keine ❌, keine ❓ und keine deutliche ⚠️.

## 2. Zugespitzt, Jakob entscheidet

| Zeit | Aktuell (wörtlich) | Problem | Primärquelle | Ersatzformulierung (optional) |
|---|---|---|---|---|
| 03:15–03:21 | "Researchers watched people without a job reach retirement age. Nothing about their days changed. But they got noticeably happier." | Der Befund stimmt (SOEP 1984–2009, deutliche Zunahme der Lebenszufriedenheit). Drei Einschränkungen: Gemessen wird der Übergang in den Rentenstatus, nicht das Erreichen eines Alters. „Nothing changed“ ist die Deutung der Autoren, nicht gemessen. Laut Autoren-Poster ist der Effekt nur bei Männern signifikant. Der Faktencheck v2 hatte das als optional markiert, es wurde nicht übernommen. | Hetschko, Knabe, Schöb (2014), *Economic Journal* 124(575), doi:10.1111/ecoj.12046; Abstract: https://www.diw.de/de/diw_01.c.455847.de/publikationen/soeppapers/2011_0399/changing_identity__retiring_from_unemployment.html | "Researchers followed people without a job into retirement. On paper, their days stayed the same. But they got noticeably happier." |
| 05:23 | "And most people don't stop working." | Als allgemeines Gesetz formuliert. Belegt ist es nur für Lotteriegewinner in Schweden (kleiner Rückgang der Erwerbsarbeit) und für das ländliche Kenia (insgesamt gleich viel Arbeit). Der Film nennt beide Belege direkt davor bzw. danach, deshalb ist das vertretbar. | Cesarini et al. (2017), AER 107(12) (Kopie: https://eml.berkeley.edu/~saez/course/cesarinietalAER17.pdf); Banerjee et al. (2023): https://conference.nber.org/conf_papers/f192616.pdf | "And most people, studies suggest, don't stop working." |

## 3. Alte Korrekturen nicht angewendet

- **Faktencheck v2** (`schreibraum/film-04-faktencheck-v2.md`, gilt für diesen Film):
  - Beide Pflichtkorrekturen stehen in der Endfassung. Musks Bedingung lautet jetzt „If artificial intelligence and robots keep getting better. He thinks they will.“ (00:40), nicht mehr „If it goes well“. Bronnie Ware heißt jetzt „spent years caring for people…“ (07:51), nicht mehr „palliative nurse“.
  - Von den optionalen Punkten sind drei angewendet: „Researchers looked at how much free time people have…“ (03:54), „mostly“ statt „only“ (04:04), und „like everyone who says this“ ist gestrichen.
  - **Nicht angewendet:** der optionale Hetschko-Hinweis (siehe Abschnitt 2).
  - Die Autorenangabe Notowidigdo statt Wallace ist in der YouTube-Beschreibung korrigiert.
- **Alter Faktencheck** (`film-04-agents/faktencheck.md`, Entwurf 1 „Agenten“): Keine der dort beanstandeten Aussagen steht noch im Film. Gemeint sind Alaska 1970er, Trump-Konten, Jahoda 1933, „Nobody fired the young ones“ und die 13 Zuspitzungen. Nichts davon ist offen.

## 4. Belegt

| Zeit | Aussage (kurz) | Primärquelle |
|---|---|---|
| 00:27 | „The people building artificial intelligence are now saying it on stage“ (Musk, xAI/Tesla, auf der Bühne) | siehe 00:32 |
| 00:32 | **Clip M:** Elon Musk: "My prediction is that work will be optional." Bauchbinde „CEO, Tesla · U.S.–Saudi Investment Forum 2025“. Im Clip-Bild ist die Rückwand des Forums zu sehen, die Untertitel des Originals stimmen mit dem Wortlaut überein. | CNBC Television, „Elon Musk: In the future, 'work will be optional'…“ (Titel und Kanal per YouTube-oEmbed bestätigt): https://www.youtube.com/watch?v=mV4cfQIp6jA&t=7 ; Forum Washington, 19.11.2025: https://www.c-span.org/program/public-affairs-event/elon-musk-and-nvidia-ceo-discuss-ai-at-us-saudi-investment-forum/669369 |
| 00:35 | „ten, maybe twenty years“ | wie oben; Musk: "maybe it's 10, 20 years or something like that" (via Suche: Fortune, NewsNation, Yahoo Finance) |
| 00:40 | Bedingung: KI und Robotik werden weiter besser, er hält das für wahrscheinlich | Musk: "assuming there's a continued improvement in AI and robotics, which seems likely" (via Suche: Fox Business, https://www.foxbusiness.com/technology/musk-predicts-money-stop-being-relevant-future-ai-robotics-progress). Der Satz fiel im selben Panel im Zusammenhang mit „money irrelevant“. Inhaltlich passt er. |
| 02:58–03:03 | Große Lotteriegewinner, schwedische Forscher, über Jahre verfolgt, die meisten arbeiteten weiter | Cesarini, Lindqvist, Notowidigdo, Östling (2017), AER 107(12): "modestly reduces earnings": https://eml.berkeley.edu/~saez/course/cesarinietalAER17.pdf |
| 03:05 | Jahre später zufriedener mit dem Leben | Lindqvist, Östling, Cesarini (2020), REStud 87(6): Lebenszufriedenheit 5–22 Jahre nach dem Gewinn anhaltend höher: https://www.nber.org/papers/w24667 |
| 03:23–03:26 | Ursache ist das Etikett „unemployed“ statt „retired“ | Hetschko et al. 2014 (Identitäts- bzw. Normerklärung der Autoren), Link siehe Abschnitt 2 |
| 03:45 | **Clip S:** "If you didn't have to work today, what would you do with your life?" Mustafa Suleyman, CEO Microsoft AI, bei „What Now? with Trevor Noah“, 18.09.2025. Im Clip-Bild spricht Suleyman selbst. | Kanal Trevor Noah, „Mustafa Suleyman: Will AI Save Humanity or End It?“ (oEmbed bestätigt): https://www.youtube.com/watch?v=tQ5wO1lznCQ&t=1620 |
| 03:54–04:04 | Freizeit: mehr hilft bis zu einem Punkt, danach kann es schaden, vor allem wenn sie allein und ohne Sinn verbracht wird | Sharif, Mogilner, Hershfield (2021), JPSP 121(4) 933–947 (umgekehrtes U, „attenuated“ bei produktiver oder sozialer Nutzung): https://www.apa.org/pubs/journals/releases/psp-pspp0000391.pdf |
| 05:26 | Kenia: Grundeinkommen, nicht weniger gearbeitet | Banerjee, Faye, Krueger, Niehaus, Suri (2023): "Labor supply did not change overall, but shifted … towards self-employment": https://conference.nber.org/conf_papers/f192616.pdf |
| 05:30 | Viele gründeten eigene Betriebe | wie oben ("more enterprises … non-agricultural"). Am stärksten war der Effekt in der Gruppe mit Einmalzahlung. |
| 05:35 | Flow häufiger bei der Arbeit als in der Freizeit | Csikszentmihalyi & LeFevre (1989), JPSP 56(5) 815–822, doi:10.1037/0022-3514.56.5.815 (78 Beschäftigte, eine Woche Experience Sampling). |
| 05:52 (Clip, eingebrannt) | **Clip A:** Sam Altman, CEO OpenAI: "The thing about that farmer … that's not real work … to fill your time and your need to feel important." Der Wortlaut in `clips.json` stimmt mit den Originaluntertiteln im Clip überein (Stichproben in den Einzelbildern). Im Bild sind Altman und der Interviewer Rowan Cheung zu sehen. | The Rundown AI (oEmbed bestätigt): https://www.youtube.com/watch?v=W_uJB2Q0RK4&t=15 ; aufgenommen laut Presse bei OpenAI DevDay, Oktober 2025 (via Suche: TechRadar, eWeek) |
| 07:42–07:47 | ~4.000 Wochen ≈ 80 Jahre | Burkeman, *Four Thousand Weeks* (2021): "just over four thousand weeks". Rechnung: 80 × 52,18 = 4.174. |
| 07:51 | Bronnie Ware pflegte jahrelang Sterbende | Ware, *The Top Five Regrets of the Dying* (2011/12); Guardian 01.02.2012: https://www.theguardian.com/lifeandstyle/2012/feb/01/top-five-regrets-of-the-dying |
| 07:58 | "I wish I'd had the courage to live a life true to myself, not the life others expected of me." | wie oben, Bedauern Nr. 1, wörtlich |
| 08:05 | "I wish I hadn't worked so hard." | wie oben, Bedauern Nr. 2, wörtlich |

Nicht gezählt habe ich Rhetorik und Szenario, also keine Tatsachenbehauptungen mit Zahl oder Beleg: „help no scientist had ten years ago“, „For decades, we drifted apart“, „Most of them never made it up here… survival ate their days“ und die ganze ausgemalte Zukunft.

## 5. Selbst im Browser prüfen

1. **Clip S (Suleyman):** Den Wortlaut der Frage konnte ich nicht gegen ein Transkript prüfen. Die Transkript-Seiten waren gesperrt. Ein Suchauszug bestätigt aber, dass Suleyman in der Folge über diese Frage spricht. Bitte bei 26:59–27:04 anhören: https://www.youtube.com/watch?v=tQ5wO1lznCQ&t=1619
2. **Clip M (Musk):** Wortlaut, Zeitrahmen und Bedingung habe ich nur über Presseauszüge geprüft (Fortune, Fox Business, NewsNation), nicht am C-SPAN-Mitschnitt.
3. **Clip A (Altman):** Die YouTube-Beschreibung nennt „Oct 9, 2025“. Das ist vermutlich das Upload-Datum des Shorts, das Gespräch selbst fand rund um DevDay am 06.10.2025 statt. Das Datum habe ich nicht verifiziert, es ist unkritisch. Der Clip enthält außerdem Archivbilder von Bauern, die der Rundown-Short selbst einschneidet. Prüfen, ob das zur Zeile „Nothing in them is generated“ in der Beschreibung passt.
4. **Bronnie Ware und Burkeman:** Die Wortlaute habe ich über Suchauszüge und Sekundärquellen geprüft. Guardian, Wikipedia und die Verlagsseite waren aus dem Container nicht erreichbar.
5. **Studien (Lotterie, Hetschko, Sharif, Kenia, Flow):** Geprüft habe ich die Abstracts über Suchauszüge (NBER, APA, DIW, J-PAL, VoxDev). Die Volltexte waren gesperrt.
