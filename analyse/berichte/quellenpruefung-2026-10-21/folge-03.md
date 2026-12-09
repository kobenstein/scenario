# Quellenprüfung Folge 3 · „1,000,000 Geniuses in a Data Center“ (Stand 2026-10-21)

**Geprüfte Fassung:** `/mnt/project-files/scenario/film-03-geniuses/render/final/1000000_geniuses_in_a_data_center.en.srt` (Untertitel sind auch ins MP4 eingebrannt; Einblendungen stichprobenartig per Standbild aus `…/render/final/1000000_geniuses_in_a_data_center.mp4` geprüft)
**Aussagen geprüft:** 46 · ✅ 40 · ⚠️ 6 (davon 1 deutlich) · ❌ 0 · ❓ 0
**Fazit:** Nichts ist erfunden. Alle Zahlen, Studien, Personen und Ereignisse gibt es wirklich und sie stimmen im Kern. Das einzige deutliche Problem ist der Untertitel zum ersten Amodei-Clip (0:35): Er gibt den Wortlaut nicht originalgetreu wieder und ist eingebrannt. Dazu kommen fünf leichte Zuspitzungen.

**Methodik:** In dieser Sitzung scheitert WebFetch an jeder Seite (DNS-Fehler: arxiv, imperial.ac.uk, darioamodei.com, dwarkesh.com usw.). Geprüft wurde deshalb über WebSearch mit Auszügen aus den Primärquellen. Für die Clip-Zitate habe ich zusätzlich die lokalen YouTube-Transkripte in `recherche/transkripte/` gegengelesen. Die Primärlinks unten stehen dort, wo sie in der Suche als Originalquelle auftauchten. „via Suche“ bedeutet: Inhalt nur über Suchauszug bestätigt, Seite selbst nicht geöffnet.

---

## 2. Muss geändert werden

| Zeit | Aktuell (wörtlich) | Problem | Primärquelle (Link) | Ersatzformulierung |
|---|---|---|---|---|
| 00:35–00:39 | „The most surprising thing has been / the lack of public recognition / of how close we are to the end of the exponential.“ (Untertitel zum Clip K1, **eingebrannt**) | ⚠️ Der Untertitel gibt das Zitat nicht im Originalwortlaut wieder. Laut Transkript sagt Amodei: „**What has been the most surprising thing is** the lack of public recognition of how close we are to the end of the exponential.“ Die Untertitel-Fassung stammt aus dem Recherche-Dokument („laut Berichten“, Abschnitt 10, K1) und nicht aus dem Audio. Ein Zitat-Untertitel, der etwas anderes zeigt, als zu hören ist, wirkt nach außen wie eine Fälschung. | Dwarkesh Podcast, 13.02.2026, https://www.youtube.com/watch?v=n1E9IZfvGMA&t=49 (00:00:49–00:01:02); Transkript https://www.dwarkesh.com/p/dario-amodei-2 (via Suche); lokal `recherche/transkripte/n1E9IZfvGMA_…txt` Z. 10–11 | Untertitel genau an den Clip anpassen (K1.wav dauert 7,95 s, beginnt also wahrscheinlich bei „the most surprising…“): **„The most surprising thing / is the lack of public recognition / of how close we are to the end of the exponential.“** Falls der Clip früher einsetzt: „What has been the most surprising thing / is the lack of public recognition …“. Vor dem Upload im Audio gegenhören. Wegen des eingebrannten Untertitels ist ein Neu-Render nötig, mindestens aber eine Korrektur der .srt. |

---

## 3. Zugespitzt, Jakob entscheidet

| Zeit | Aktuell (wörtlich) | Problem | Primärquelle (Link) | Ersatzformulierung |
|---|---|---|---|---|
| 01:56 | „Keeping chips doubling in power now takes more than eighteen times the researchers it did in the early 1970s.“ | ⚠️ Die Studie misst die Verdopplung der **Chipdichte** (Mooresches Gesetz), nicht der „power“. Die Zahl „>18x“ stimmt. | Bloom, Jones, Van Reenen, Webb, AER 110(4) 2020; Working Paper: https://www.nber.org/papers/w23782 (via Suche: „more than 18 times larger than the number required in the early 1970s“) | „Keeping computer chips doubling in density now takes more than eighteen times the researchers it did in the early 1970s.“ |
| 07:31 | „Other scientists later questioned how many were truly new.“ | ⚠️ Untertreibung. Leeman et al. kamen zu dem Ergebnis, dass **keines** der beanspruchten Materialien nachweislich neu war. Im Januar 2026 hat das A-Lab-Team selbst sein Paper korrigiert: neu für das Labor, nicht unbedingt für die Wissenschaft (laut Tracker 36 von 57 statt 41 von 58). Der frühere Faktencheck hatte das als optionale Änderung vorgeschlagen, sie wurde nicht übernommen. | Leeman et al., PRX Energy 3, 011002 (2024), https://doi.org/10.1103/PRXEnergy.3.011002 (Volltext https://par.nsf.gov/servlets/purl/10532478, via Suche); Author Correction Nature 2026 zu https://www.nature.com/articles/s41586-023-06734-w (nur über Tracker-Auszug) | „Other scientists later showed that few, if any, were truly new to science, and the team corrected its paper.“ |
| 08:14 | „The vaccines that year worked the same way.“ | ⚠️ Der Mechanismus war ein anderer: überlappende Phasen und Vorabfinanzierung statt einer Plattformstudie. Die folgenden Sätze erklären das korrekt. Ebenfalls ein optionaler Vorschlag aus dem alten Faktencheck, nicht übernommen. | GAO-21-319 (Feb. 2021), https://www.gao.gov/assets/gao-21-319.pdf (via Suche: Phasen „combined … or running them concurrently“) | „The vaccines that year were fast for a similar reason.“ |
| 08:51 | „Today, more than three million researchers use it.“ | ⚠️ DeepMind nennt eine kumulierte Zahl („has been used by over 3 million researchers in more than 190 countries“), keine aktuellen Nutzer. (Im Fortune-Clip sagt Hassabis „every day“. Das ist überzogen und kommt im Film nicht vor.) | Google DeepMind, „AlphaFold: five years of impact“, 25.11.2025, https://deepmind.google/blog/alphafold-five-years-of-impact/ (via Suche) | „By now, more than three million researchers have used it.“ |
| 09:04 | „Even Hassabis says the industry isn't doing enough of this kind of work.“ | ⚠️ Hassabis hat sich vorsichtig ausgedrückt („**maybe** the balance of what the industry is doing is not enough balance towards those types of activities“). Gemeint war Arbeit wie AlphaFold, Heilung von Krankheiten und neue Energiequellen, nicht ausdrücklich Krankheiten der Armen. Durch die Stellung direkt nach „Diseases of the poor pay the least“ klingt die Aussage enger und bestimmter, als er sie getroffen hat. | WEF Davos, „The Day After AGI“, 20.01.2026, https://www.youtube.com/watch?v=NnVW9epLlTM&t=1211 (00:20:11–00:20:34; lokal `NnVW9epLlTM_…txt` Z. 580–591) | „Even Hassabis says the industry may not be doing enough work like this, the kind that is simply good for the world.“ |

---

## 4. Alte Korrekturen (faktencheck.md vom 18.10.): Stand in der Endfassung

| # | Vorschlag | In der Endfassung? |
|---|---|---|
| 1 | „share their defences“ → „pass their genes, including drug resistance, to other species“ | ✅ angewendet (02:27) |
| 2 | „a lead that no human had followed“ → „a new lead, and the idea came from a machine“ | ✅ angewendet (03:02) |
| 3 | ON SCREEN „Phase III since July 2026“ → „Sept 2026“ | ✅ angewendet (Standbild 04:57: „PHASE III SINCE SEPT 2026“) |
| 4 | „More than a hundred and seventy …“ → „More than a hundred are now being tested in people“, ON SCREEN 100+ | ✅ angewendet (04:57 gesprochen; Einblendung „100+ AI-discovered drugs in human trials“ bei 05:00) |
| 5 | „As of this spring, not one had been approved“ → „So far, not one has been approved“ | ✅ angewendet (05:00) |
| 6 | (optional) A-Lab „questioned how many“ → „showed that few, if any … corrected its paper“ | ❌ **nicht angewendet**, siehe Abschnitt 3 |
| 7 | ON SCREEN A-Lab „41 materials in 17 days“ → mit „corrected 2026 / novelty disputed“ | ◐ **teilweise.** Die Einblendung zeigt nur noch „A-Lab, Berkeley · Nature 2023“, die Zahl 41 ist weg. Der Zettel „disputed?“ erscheint (07:33). Ein Hinweis „corrected 2026“ fehlt, das Regal zeigt weiter genau 41 Gläser (bildlich, unkritisch). |
| 8 | (optional) Altman „called it“ → „said … was like talking to“ | ✅ angewendet (03:13) |
| – | (optional) „The vaccines that year worked the same way“ → „were fast for a similar reason“ | ❌ **nicht angewendet**, siehe Abschnitt 3 |

**Nebenbefunde (keine Faktenfehler):**
- **03:48–04:01 Hassabis-Clip (60 Minutes) fehlt in der .srt.** Im Bild ist er als Zitatkarte mit Ton zu sehen. Der Wortlaut auf der Karte („One day, maybe we can cure all disease with the help of AI. I think that's within reach, maybe within the next decade or so.“) stimmt mit dem Transkript überein (00:11:05–00:11:16). Pelleys Zwischenfrage „The end of disease?“ ist korrekt herausgeschnitten. Für YouTube-Untertitel und Übersetzungen sollte man den Block in der .srt ergänzen.
- **YouTube-Beschreibung:** Der GEN-Link ist abgeschnitten (`…/tail-swapping-pirate-phages` statt `…/tail-swapping-pirate-phages-expose-new-route-for-amr/`). Außerdem fehlen Primärquellen für mehrere gesprochene Fakten: Imperial/Cell 2025, Insilico-PM, ASCO-Abstract, DeepMind-AlphaFold-Post, Altman-Livestream. Ergänzen schadet nicht.

---

## 5. Belegt

| Zeit | Aussage (kurz) | Primärquelle (Link) |
|---|---|---|
| 00:44 | Amodei = Chef eines der größten KI-Labore | Anthropic-CEO; Dwarkesh-Folge https://www.youtube.com/watch?v=n1E9IZfvGMA |
| 00:55 | Clip „country of geniuses in a data center … coordinate at superhuman speed“ | India AI Impact Summit, 19.02.2026, https://www.youtube.com/watch?v=Izm_Xuo6oGQ&t=67 (00:01:07–00:01:23; Wortlaut = lokales Transkript Z. 27–32); Datum/Ort via Suche |
| 01:12 | Millionen Kopien, klüger als Nobelpreisträger in den meisten Feldern | Amodei, „Machines of Loving Grace“, Okt. 2024, https://darioamodei.com/essay/machines-of-loving-grace (via Suche) |
| 01:17 | 10- bis 100-mal schneller | ebd. („10x-100x human speed“, via Suche) |
| 01:21 | Könnte „within a few years“ kommen | Dwarkesh, 00:45:38–00:46:04 („one to two, maybe more like one to three“), https://www.youtube.com/watch?v=n1E9IZfvGMA&t=2738 |
| 01:24 | Andere halten das für viel später/anders | z. B. Krebsforschende in The Information; Javorsky (via Suche, sekundär) |
| 01:42 | Ökonomen, 1 Mio. Jahre zurück: mehr Menschen → schnellere Erfindungen | Kremer, QJE 108(3) 1993, https://ideas.repec.org/a/oup/qjecon/v108y1993i3p681-716..html (Abstract) |
| 01:56 | >18x Forschende gegenüber Anfang der 1970er | Bloom et al., AER 2020, https://www.nber.org/papers/w23782 (Begriff „power“ s. Abschnitt 3) |
| 02:22 | Team in London, rund ein Jahrzehnt | Imperial-PM „over ten years“ https://www.imperial.ac.uk/news/261293/googles-ai-co-scientist-could-enhance-research/ (via Suche/alter Check); CEU nennt „seven years“ Validierung |
| 02:27 | Frage: wie Superbugs Gene (inkl. Resistenz) an andere Arten weitergeben | He et al., Cell 188:6636 (2025), https://doi.org/10.1016/j.cell.2025.08.019 |
| 02:33 | Antwort gefunden, unveröffentlicht | Penadés et al., Cell 188:6654 (2025) / bioRxiv https://doi.org/10.1101/2025.02.19.639094 (via Suche) |
| 02:37–02:41 | Google-KI, in zwei Tagen dieselbe Top-Hypothese | ebd.; Google AI co-scientist, https://arxiv.org/abs/2502.18864 (via Suche; Penadés: „48 hours“) |
| 02:46 | Robin, häufige Erblindungsursache im Alter (trockene AMD) | Ghareeb et al., https://arxiv.org/abs/2505.13400 (via Suche) |
| 02:52 | Augentropfen, in Japan für Glaukom zugelassen (Ripasudil) | ebd. |
| 02:56 | Bisher nur Zellversuche | ebd. (RPE-Zellkultur) |
| 03:13 | GPT-5-Launch, Altman: wie ein Gespräch mit „PhD-level expert“ in any area | OpenAI-Livestream 07.08.2025 (Video nicht abrufbar); übereinstimmend USA Today/PCMag via Suche |
| 03:34 | 50–100 Jahre Biologie/Medizin in 5–10 | „Machines of Loving Grace“ (via Suche) |
| 03:42 | „compressed 21st century“ | ebd. |
| 03:45 | Hassabis, geteilter Nobelpreis für KI in der Biologie | Nobelpreis Chemie 2024 (Hälfte an Hassabis/Jumper „for protein structure prediction“), https://www.nobelprize.org/prizes/chemistry/2024/press-release/ (via Suche) |
| 03:48 | Zitatkarte Hassabis „…within reach, maybe within the next decade or so“ | CBS 60 Minutes, 20.04.2025, https://www.youtube.com/watch?v=1XF-NG_35NE&t=665 |
| 04:05 | Viele Biologen halten das für zu optimistisch | Sekundär: The Information (Krebsforscher), Javorsky, STAT-Interview Amodei Juli 2026 (via Suche) |
| 04:16–04:25 | Herstellen, Zellen, Tiere, Menschen in Phasen | Standardablauf, FDA „The Drug Development Process“, https://www.fda.gov/patients/learn-about-drug-and-device-approvals/drug-development-process (nicht geöffnet) |
| 04:29–04:45 | Clip Hassabis: ~10 Jahre, Milliarden, ~10 % Erfolg | Fortune „Titans and Disruptors“, https://www.youtube.com/watch?v=BhfTQXMtoZw&t=600 (00:10:00–00:10:22, Wortlaut geglättet, sinngleich); Stützung: BIO/Informa 2011–2020, LOA ab Phase I 7,9 %, https://www.bio.org/clinical-development-success-rates-and-contributing-factors-2011-2020 |
| 04:51 | Mittel gegen Lungenfibrose in letzter Testphase | Insilico-PM 10.09.2026 (erster Patient 09.09.2026, Phase III GENESIS-IPF-3, NCT07687459), https://insilico.com/news/isn1009261-insilico-medicine-doses-first-patient-genesis-ipf-3 (via Suche) |
| 04:57 | >100 KI-Medikamente in Humanstudien | ASCO 2026: 117 Wirkstoffe von 63 Firmen, JCO 44(16_suppl):11072, https://doi.org/10.1200/JCO.2026.44.16_suppl.11072 (nur über IntuitionLabs-Auszug) |
| 05:00 | Bisher keines zugelassen | Stand Okt. 2026 laut Trackern. Zasocitinib (Takeda): FDA-Entscheid erst Q1 2027, https://www.takeda.com/newsroom/newsreleases/2026/fda-priority-review-zasocitinib-psoriasis/ |
| 05:12 | Clip Amodei „starting gun … cure all the diseases?“ | Dwarkesh, 00:49:08–00:49:13, https://www.youtube.com/watch?v=n1E9IZfvGMA&t=2948 |
| 05:19 | Zellteilung lässt sich nicht beschleunigen | Amodei selbst in „Machines of Loving Grace“ (physische Grenzen; via Suche) |
| 06:55 | Clip Hassabis „golden era of discovery“ | Fortune, https://www.youtube.com/watch?v=BhfTQXMtoZw (00:00:00 bzw. 00:28:23) |
| 07:15–07:23 | 2023 Berkeley, Roboter mischen/heizen/messen, KI wählt nächsten Versuch | Szymanski et al., Nature 624, 86–91 (2023), https://www.nature.com/articles/s41586-023-06734-w |
| 07:26 | In gut zwei Wochen Dutzende für das Labor neue Materialien | ebd.: 17 Tage, 41/58; nach der Korrektur 2026 laut Tracker 36/57, „new to the laboratory“, also weiterhin „dozens“ |
| 07:56–08:02 | März 2020, eine Studie, viele Kliniken, mehrere Therapien | RECOVERY, https://www.recoverytrial.net (175+ NHS-Kliniken) |
| 08:04 | ~100 Tage, billiges Steroid rettet Leben | RECOVERY-Statement 16.06.2020, https://www.recoverytrial.net/files/recovery_dexamethasone_statement_160620_final.pdf |
| 08:09 | Beatmete: Todesfälle um etwa ein Drittel gesenkt | ebd. (RR 0,65); NEJM 2021;384:693, https://www.nejm.org/doi/full/10.1056/NEJMoa2021436 |
| 08:17–08:23 | Schritte parallel, Geld vorab, Behörden prüfen laufend | GAO-21-319 https://www.gao.gov/assets/gao-21-319.pdf; EMA-Rolling-Review BNT162b2 ab 06.10.2020 (Pfizer/BioNTech-PM, via Suche) |
| 08:40 | DeepMind löst Proteinfaltung und gibt Ergebnisse frei | AlphaFold DB mit EMBL-EBI seit 22.07.2021, 200 Mio.+ Strukturen frei, https://alphafold.ebi.ac.uk ; https://www.embl.org/news/science/alphafold-200-million/ |
| 08:45 | Clip „We just fold everything …“ | Google for Developers, 21.05.2026, https://www.youtube.com/watch?v=dgBLVm2L1P4&t=1028 (00:17:08–00:17:15) |
| 09:01 | Krankheiten der Armen bringen am wenigsten ein | Trouiller et al., Lancet 2002: 16 von 1.393 neuen Wirkstoffen (1975–1999) für Tropenkrankheiten/TB, https://doi.org/10.1016/S0140-6736(02)09096-7 (via Suche) |
| 09:17 | Staaten können Rechenzeit für öffentliche Forschung kaufen | z. B. NSF NAIRR Pilot seit 24.01.2024, https://www.nsf.gov/science-matters/us-nairr-pilot-brings-cutting-edge-ai-resources-researchers |

(Hook, Szenario 2035, „A thousand PhDs“, Fork und Appell sind Rhetorik, Bild oder ausdrücklich markiertes Szenario und wurden nicht als Tatsachenbehauptungen gezählt.)

---

## 6. Selbst im Browser prüfen

1. **00:35 K1:** Audio von K1.wav gegen den eingebrannten Untertitel hören (Abschnitt 2). Das ist der wichtigste Punkt.
2. **Amodei-Essay** (darioamodei.com) war aus der Cloud gesperrt. Die Formulierungen „millions of instances“, „smarter than a Nobel Prize winner across most relevant fields“, „10x-100x“, „50-100 years into 5-10 years“ und „compressed 21st century“ sind nur über Suchauszüge belegt.
3. **Altman-Livestream** 07.08.2025: genauen Wortlaut „like talking to … a legitimate PhD-level expert in anything, any area you need“ anhören. Mashable zitiert leicht anders.
4. **Imperial-PM und Cell-Doppelpublikation** (Jahrzehnt, 48 Stunden, Top-Hypothese) wurden nur via Suche und den alten Faktencheck geprüft, die Seiten waren nicht abrufbar.
5. **ASCO-2026-Abstract (117)**: nur über IntuitionLabs. **A-Lab-Korrektur** (36/57, „new to the laboratory“): nur über einen Tracker-Auszug. Beide Originale ansehen.
6. **„Not one has been approved“:** Vor Veröffentlichung (22.10.) kurz bei FDA/Insilico/Takeda nachsehen. Das Video bleibt online, ab Q1 2027 (Zasocitinib-Entscheid) wird der Satz womöglich veraltet sein. Ob Zasocitinib als „KI-entworfen“ gilt, ist umstritten.
7. **„Many biologists think they're far too hopeful“**: nur mit Sekundärquellen belegt (The Information, Javorsky, STAT-Interview Amodei Juli 2026).
