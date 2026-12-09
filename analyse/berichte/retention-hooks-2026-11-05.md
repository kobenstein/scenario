# Warum die Bindung sinkt + was einen Hook stark macht (5.11.2026)

Quelle: YouTube Analytics API (audienceWatchRatio + relativeRetentionPerformance, ORGANIC, Lebenszeit-Kurven; Ø-Dauer = erste 3 Tage). Text an den Ausstiegsstellen aus den finalen Untertiteln. 100 Years (3.11.) und Constitution (4.11.) haben noch keine Kurve (API hinkt 2 Tage).

## 1. Zahlen

| Film | 0:10 | 0:30 | 1:00 | 3:00 | 5:00 | Ø-Dauer 3 Tage |
|---|---|---|---|---|---|---|
| Arrival 19.10. | 89 | 69 | 52 | 41 | 35 | 239 s |
| Vertical 21.10. | 86 | 67 | 52 | 45 | **42** | 271 s |
| No Work 23.10. | 89 | 72 | 54 | 43 | 33 | 212 s |
| Physics 25.10. | 83 | 67 | **63** | **50** | 40 | **289 s** |
| Singularity 26.10. | 88 | 72 | 53 | 44 | 37 | 246 s |
| Dumber 28.10. (George) | 88 | 67 | 43 | 29 | 23 | 167 s |
| Body 29.10. (George) | 89 | 70 | 46 | 33 | 27 | 189 s |
| Bubble 31.10. | 87 | 65 | 49 | 36 | 32 | 203 s |
| Keys 1.11. | 88 | 60 | 50 | 36 | 27 | 183 s |
| Free Time 2.11. | 87 | 64 | 52 | 38 | 32 | 208 s |

Relativ zu vergleichbaren YouTube-Videos (0,5 = Median) bei 5:00: Vertical 0,63, Physics 0,59 → Dumber 0,42, Keys 0,32.

## 2. Diagnose

1. **Der Hook ist nicht schlechter geworden, aber auch nicht besser.** 0:30 liegt seit Film 1 bei 60–72 %. Die Hook-Regeln vom 28.10. haben 0:30 nicht angehoben (danach 60–67 %). Ehrlich: die Skript-Optimierung hat am Anfang nichts messbar gebracht.
2. **Was schlechter wurde, ist Minute 1–5.** Verlust 1:00→5:00: Vertical −10, Singularity −16 → Dumber −20, Body −19, Keys −23, Free Time −20. Ø-Dauer fiel von ~250–290 s auf ~170–210 s. Das bremst den Startseiten-Schub.
3. **Nicht die Stimme:** Dumber und Body liefen noch mit George und fielen genauso.
4. **Wo es kostet (wiederkehrend):**
   - 0:10–0:30 verlieren alle 15–25 Punkte, genau dort, wo wir vom Versprechen zu einem *Zitat über jemanden* wechseln („The man running one of those labs wrote it down plainly“, „the man behind ChatGPT asked it out loud“) oder zu Statistik (Morgan Stanley, „weights … one giant file“).
   - „In the next ten minutes: …“ kostet jedes Mal 5–13 Punkte (Singularity −13, Dumber −10, Body −5). Steht trotz Regel noch in Dumber und Body → Regel wird nicht durchgesetzt.
   - Rückblick in Minute 1 (Bubble „It's happened before“, Free Time „The washing machine made it“, Dumber „For sixty-six years, Go players…“) kostet 5–6 Punkte.
   - Zu viele offene Fragen gleichzeitig: Keys/Free Time stapeln 3–4 Fragen in 40 s, keine wird bis 1:00 auch nur teilweise beantwortet.
5. **Was die Mitte gehalten hat:** Vertical = Countdown („Twenty-five days. August twenty-sixth.“), Physics = ein Rätsel, das Schritt für Schritt gelöst wird. Beides hat eine *Uhr* oder ein *Rätsel mit Fortschritt*. Die schwächeren Filme sind in der Mitte Aufzählungen/Essay (Lösungen, Kompass, Pfade).

## 3. Was einen Hook wirklich stark macht (Regeln, aus unseren Kurven)

1. **0:00–0:10 = Titel + Thumbnail-Bild.** Klappt schon (86–89 %). Nicht anfassen.
2. **0:10–0:30 = eine Szene, in der der Zuschauer selbst steckt, mit sichtbarem Einsatz.** Kein Zitat, keine Firma, keine Zahl, kein „jemand sagte“. Zeigen, nicht berichten.
3. **Eine einzige Hauptfrage**, die man nicht erraten kann. Nicht drei.
4. **Erster Gewinn bis ~0:45:** ein überraschendes Teilstück der Antwort, das die Frage schärfer macht (nicht kleiner).
5. **Verboten in den ersten 60 s:** Inhaltsangabe („In the next…“), Rückblick/Jahreszahl der Vergangenheit, mehr als eine Zahl, Zuschreibungs-Sätze.
6. **Mitte = Uhr oder Rätsel.** Jeder Abschnitt (60–90 s) beantwortet eine Teilfrage und öffnet eine schärfere; eine sichtbare Uhr (Stunde, Datum, Countdown) treibt nach vorn. 10 Punkte mehr bei 5:00 ≈ +60 s Ø-Dauer, das ist jetzt der größere Hebel als der Hook.
7. **Durchsetzung per Prüfskript statt Regeltext:** das Skript wird vor der Hörfassung automatisch auf „next ten/eleven minutes“, Jahreszahlen vor 1:00, Zahlen- und Zitat-Anzahl im Hook geprüft.

## 4. Für die nächsten Filme

**Singularity Friday (vo-v3):** stärkster Ausgangspunkt (Datum, Rätsel, „you were born ahead of schedule“). Risiko: 4 Fragen in 40 s (What bent it? Who turned it? Why Friday 13th? Who puts a singularity on his birthday?) und der Geburtstags-Witz als Umweg bei ~0:40; KI taucht erst spät auf. Vorschlag: eine Hauptfrage, KI-Kurve in den Hook, Geburtstag als Atempause später.

**2037 (Hook v3):** Richtung stimmt (ein Ort, eine Zeit, Szene mit Einsatz, „Tuesday exists twice“). Stunde-für-Stunde ist genau die Uhr, die die Mitte trägt. Feinschliff: Dreier-Liste (black holes / dad / forms) auf ein Bild kürzen; jede Stunde endet mit einem Haken in die nächste.

**Kapitalismus (vo-v4, im Bau für 6.11.):** erster Satz stark. Danach Definition („Capitalism, in one sentence…“), dann drei Zahlen (20 $ → 7 Cent → 13×), dann Gawdat-Zitat, dann Profit-Statistik 1947. Der stärkste Satz („A system built on charging for things runs out of things to charge for.“) kommt erst bei ~1:15. Ideal wäre, ihn auf ~0:25 vorzuziehen. Neu vertonen + Animation umbauen ist im Bau aber nicht billig → nur wenn der Bau es ohne Neu-Timing hergibt.

## 5. Messen
100 Years + Constitution ab ~7.11. nachziehen; danach die ersten Filme mit Uhr-Struktur (2037) gegen Vertical/Physics bei 5:00 vergleichen.

## 6. Warum der Kanal insgesamt abflacht (Nachtrag 5.11. abends)

- Aufrufe pro 3 Tage: 24.–26.10. ~36.000, 31.10.–2.11. ~19.000. >90 % kommen von der Startseite (Browse).
- Damals liefen 3 Filme gleichzeitig im Schub (Vertical 9,1k, Singularity 8,2k, Arrival 7,1k in 3 Tagen) und wurden weiter ausgespielt. Jetzt bekommt jeder neue Film einen kurzen Test (Bubble 6,6k, Keys 4,0k, Free Time 2,7k in 3 Tagen) und stirbt dann; die alten Gewinner laufen aus (Singularity 208, Arrival 416 in 31.10.–2.11.).
- Die Startseite schiebt weiter, wenn Klickrate × Wiedergabedauer besser ist als bei Konkurrenz-Videos. Wiedergabedauer fiel ~25–30 % (250–290 s → 170–210 s); laut Studio sinkt die Kanal-CTR seit 24.10., System-Themen 4,6–5,0 % vs. Ereignis-Themen ≥6,5 %. Beides zusammen beendet den Schub früher.
- Themen: Gewinner = „KI passiert gerade“ (Vertical, Arrival, Singularity). Danach mehr System-/Lösungsthemen (Free Time, Keys, One Person, Physics) → weniger Klicks.
- Täglicher Upload bei kleinem Stammpublikum: neue Filme konkurrieren mit den eigenen vom Vortag um dieselben Startseiten-Zuschauer.
- CTR-Basis: Studio-Werte vom 2.11. (Jakob: reicht).

## 7. Nachtrag 7.11.: 100 Years + Constitution

| Film | 0:10 | 0:30 | 1:00 | 3:00 | 5:00 | Ø-Dauer 3 Tage | Aufrufe 3 Tage |
|---|---|---|---|---|---|---|---|
| 100 Years 3.11. | 85 | 71 | **61** | **50** | **43** | 234 s (44,7 %) | 985 |
| Constitution 4.11. | 92 | 65 | 54 | 42 | 34 | 210 s (36,2 %) | 486 |

100 Years hält in der Mitte so gut wie nie zuvor (5:00 43 % = Vertical-Niveau), bekam aber nur ~1k Aufrufe. Bei diesen beiden liegt der Engpass klar beim Klick/bei den Impressionen, nicht bei der Bindung.

## 8. Korrektur 7.11. (nach Jakobs Screenshots)

Abschnitt 7 („Engpass = Klick“) war zu grob. Impressionen gibt die API nicht her; stattdessen Aufrufe nach Abo-Status und Tag:

| Film | Tag 1 | Tag 2 | Abonnenten-Aufrufe | Nicht-Abonnenten |
|---|---|---|---|---|
| Singularity | 8.155 | 999 | 265 | 9.873 |
| Bubble | 3.751 | 1.751 | 255 | 6.402 |
| Keys | 2.715 | 1.246 | 244 | 3.813 |
| Free Time | 2.655 | 815 | 245 | 3.515 |
| 100 Years | 806 | 179 | 222 | 759 (2 Tage) |
| Capitalism | 4.560 in ~18 h (Data API) | | | |

- Abonnenten liefern konstant ~220–265 Aufrufe pro Film. Was schrumpft, ist der Startseiten-Test bei Fremden.
- 100 Years: Ø-Klickrate 7,7 % stammt v. a. aus den ersten Stunden (Fans); die Kurve fällt an Tag 2–3 auf ~3–3,5 %, als YouTube den Film Fremden zeigt → Schub endet. Engpass = Klick bei kalten Zuschauern (Thema/Titel), nicht die Gesamt-CTR.
- Tägliche Uploads gab es auch bei Vertical (19.–23.10. täglich) → keine Hauptursache, These zurückgenommen.
- Capitalism wird nicht gebremst: bester Start seit Bubble/Singularity. Abfall nach Tag 1 um 80–90 % ist bei uns normal; Vertical/Arrival waren Ausnahmen mit zweiter Welle.
