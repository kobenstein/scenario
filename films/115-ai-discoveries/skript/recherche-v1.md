# Recherche v1: Film #115 „AI Discoveries: Anyone Can Be a Scientist Now"

Stand: 17.12.2026, abends (MEZ). Alle Quellen wurden am 17.12.2026 abgerufen (WebSearch, WebFetch, curl).
Vorwissen ist nicht verwendet; jede Aussage trägt Quelle und Datum.

**Status-Legende**
- **[BESTÄTIGT]**: Ich habe die Primärquelle selbst gelesen (Originalseite, Paper, Katalogdaten, Transkript oder Erstveröffentlichung des Zitats).
- **[ZWEITQUELLE]**: Belegt nur über einen Bericht, einen Aggregator oder ein Suchergebnis; die Primärquelle ist nicht gelesen.
- **[UNSICHER]**: Widersprüchlich, geschätzt, nicht auffindbar oder nicht unabhängig geprüft.

Zitate stehen nur wörtlich (englisch) und mit Quelle. Paraphrasen sind als „sinngemäß" markiert.

**Nicht erreichbar:**
- Endpoints News (Paywall), Axios und Bloomberg (403).
- bioRxiv-Volltext (Cloudflare-Sperre; nur Metadaten und Abstract über die bioRxiv-API).
- YouTube-Untertitel (aus der Cloud keine Caption-Tracks; Watch-Seiten zuletzt per Captcha gesperrt).

Deshalb sind alle Video-Zeitmarken aus Transkript-Wortpositionen geschätzt (±1 min).

---

## 0. Schnellüberblick

### 0.1 Korrekturen an Annahmen aus dem Briefing (wichtig fürs Skript)

1. **Die Geschichte mit „~950 Agenten, ~21 Stunden" stammt vom 23.09.2026, nicht vom 8.–13.12.2026.** [BESTÄTIGT, Q-A6]
2. **Den Trichter „200k → 3.564 → 17 → 3" gibt es so nicht.** Laut Anthropic-Blog: "Claude agents gathered over 200,000 RTs, picked out 3,500 new candidate systems, and narrowed those to the 20 most compelling candidates". Die „1,9 Mrd" stehen im Preprint-Abstract als "1.9 billion protein clusters", nicht als Proteine. [BESTÄTIGT] Die Zahlen 3.564, 17 und 3 sind nicht verifiziert, weil der Preprint-Volltext gesperrt ist. [UNSICHER]
3. **Amodei sagte bei 60 Minutes "flurry", nicht "flood".** [BESTÄTIGT, Q-M8]
4. **Die „51 Ausrufezeichen" haben eine Primärquelle, mit zwei Einschränkungen.** Matt Durrant sagt es am 11.12.2026 im Anthropic-Podcast. Die Angabe ist mündlich und ungefähr ("like 51 exclamation points"). Sie bezieht sich auf **Wiederholungsläufe**, nicht auf den Originallauf ("The agents kept making the discovery"; Replays: "like thousands"). [Aussage BESTÄTIGT; Zahl UNSICHER]
5. **Bei der Dauer widersprechen sich die Quellen.** Blog: "Over the past two months". Paper: "Model 4 for seven weeks … Model 7 for an additional four weeks", also 11 Wochen, unter der Überschrift "Three months of agentic discovery". Fürs Skript sicher: „in under three months". [BESTÄTIGT, Widerspruch in den Quellen]
6. **„5er/8er-Gruppen" (Fortune) ist durch den Katalog gedeckt.** Eintrag #72 liest fünf Basen als eine Aminosäure, #29 liest 8–16 Nukleotide als ein Codon. Der Blog sagt: "four, eight, or even 16 letters at a time". [BESTÄTIGT]
7. **Die Förderung gibt es nur für Institutionen (Uni oder Nonprofit, Claude Team oder Enterprise).** Aber der Katalog schreibt: "Anyone is welcome to work on any conjecture, with or without a grant." Die Datenbank mgdb funktioniert auch mit einem **Free-Account**. Für LG1 „Die Tür ist offen" ist das die wichtigste Nuance. [BESTÄTIGT, Q-A3]

### 0.2 Die stärksten Staunen-Fakten (Details und Quellen in den Abschnitten)

1. **Der Trichter:** ~2,3 Mio Hinweise → ~331.000 vielversprechende → ~60.000 an Menschen → ~2.000 angeschaut → 270 Vermutungen; **4 davon im Labor vorläufig bestätigt** (§1.2, §1.4).
2. **Ideen im Überfluss:** Anthropics eigene Biolog:innen wären „lucky to come up with a handful of comparably strong ideas in a year". Der Katalog enthält 270 (§1.10, §1.2).
3. **Ein 50 Jahre altes Rätsel:** Das Substrat des E.-coli-Enzyms Ebg war über 50 Jahre unbekannt. Claude schlug ein Kollagen-Abbauprodukt vor, und es stimmte (§1.4b).
4. **Lesen ohne Werkzeuge:** Claude „liest" bis zu 64.000 DNA-Buchstaben roh und ohne Spezialsoftware, wie Sternbilder am Himmel (§1.3).
5. **FRIDGE funktionierte im ersten Versuch.** Die Agenten sagten RNA, Guides und Zielregel voraus, bevor ein Pilotexperiment lief. Die Bestätigung kam „in our very first experiment" (§1.4a).
6. **Eine mögliche 23. Aminosäure:** Wäre die erste neue genetisch codierte Aminosäure seit 2002 (§1.5).
7. **Haie:** Vermutlich Hunderte bis Tausende übersehene Geruchsrezeptor-Gene. Die University of Chicago testet das bereits (§1.5).
8. **Die NASA:** „More NASA volunteers are using SI to build their own data tools and help write scientific papers than ever before." Freiwillige haben die Mehrheit aller bekannten Kometen gefunden (5.204) und die meisten bekannten Braunen Zwerge (§6.1).
9. **Laien entdecken heute:**
   - Ein Software-Engineer-Trio fand mit Claude einen möglichen Zwergplaneten (~590 km) in offenen Rubin-Daten.
   - Ein „Nicht-Mathematiker" ließ Claude eine 51 Jahre alte Vermutung beweisen, Lean-verifiziert (§3).
10. **Zeitvergleich aus dem Anthropic-Podcast:**
    - Ein einziges Gen zu verstehen „could take an entire PhD. So five years or six years".
    - Ein einzelner Agent bräuchte ~2 Monate für das, was 100 Agenten in 24 h schaffen (§5, §1.7).

### 0.3 Was offen bleibt (UNSICHER)

- Die Zahlen 3.564, 17 und 3 aus dem ART-Preprint (Volltext gesperrt).
- Die exakte Gesamtzahl der Agenten bei Conjectures. Genannt wird nur "teams of thousands".
- Die Zeitmarke des Amodei-Zitats in der YouTube-Langfassung.
- Der Wortlaut der Tao-Videos (keine Transkripte).
- Ryan Xus 235k-Behauptung (keine unabhängige Prüfung gefunden).
- Der Rabtsevich-Planet: Ergebnis der TESS-Beobachtung von Nov. 2026 noch nicht veröffentlicht.
- Der Rubin-Kandidat von Wolk und Kollegen: keine MPC-Bezeichnung gefunden.

---

## 1. Claude Conjectures im Detail

### 1.1 Quellen

| ID | Quelle | URL | Datum | Status |
|---|---|---|---|---|
| A1 | Anthropic, „Introducing Claude Conjectures" | https://www.anthropic.com/conjectures | 17.12.2026 | BESTÄTIGT |
| A2 | Techn. Paper „Scaling agentic discovery reveals anomalous biological phenomena" (Yoon, Kallenbach, Peng, Molina … Kauderer-Abrams, Durrant, Perry) | https://www.anthropic.com/document/scaling-agentic-discovery-reveals-anomalous-biological-phenomena | 17.12.2026 | BESTÄTIGT |
| A3 | Katalog „Catalog I: Genome Gazing" (Daten: /data/index.json; Grants-FAQ, /grant-terms, /methods/mgdb, /methods/via-align) | https://conjectures.claude.com | Collection „published 2026-12-17"; Einträge ab 12.12.2026 eingestellt | BESTÄTIGT |
| A4 | Podcast „Inside Anthropic", Ep. 3 „The latest from our biology team" (9:40 min, Transkript auf der Seite) | https://www.anthropic.com/podcast/the-latest-from-our-biology-team · YouTube: https://www.youtube.com/watch?v=mY9lemOtqmU | 17.12.2026 | BESTÄTIGT |
| M1 | Fortune (Beatrice Nolan) | https://fortune.com/2026/12/17/anthropic-claude-ai-agents-biology-discoveries-conjectures-100-million-grants/ | 17.12.2026 | BESTÄTIGT |
| M2 | WIRED (Emily Mullin), „Anthropic Wants to Solve Biology. It Needs Scientists' Help" | https://www.wired.com/story/anthropic-wants-to-solve-biology-it-needs-scientists-help/ | 17.12.2026 | BESTÄTIGT |
| M3 | The Next Web (Ana Maria Constantin) | https://thenextweb.com/news/anthropic-claude-conjectures-biology-100m-grants | 17.12.2026 | BESTÄTIGT |
| M4 | Endpoints News | https://endpoints.news/anthropic-launches-claude-conjectures-ai-made-catalog-of-research-ideas/ | 17.12.2026 | nicht gelesen (Paywall) |

### 1.2 Eckzahlen

| Aussage | Wert | Quelle | Status |
|---|---|---|---|
| Kandidaten-Funde | "tens of thousands of candidate discoveries" | A1 | BESTÄTIGT |
| Agenten | "teams of thousands of Claude agents" (keine Gesamtzahl genannt) | A1 | BESTÄTIGT; Gesamtzahl UNSICHER |
| Dauer | "Over the past two months" (A1) vs. 7 + 4 Wochen (A2) | A1, A2 | BESTÄTIGT; Widerspruch |
| Trichter | ~2,3 Mio "unique leads" → ~331.000 "flagged as promising" → ~60.000 "posted … to a forum for human review" → ~2.000 "engaged" → **270 conjectures** | A2 | BESTÄTIGT |
| Menschliche Auswahl | "approximately 690 highly ranked leads were reviewed by 17 scientists" | A2 | BESTÄTIGT |
| Katalog | 270 Einträge: 266 „conjecture", 4 „finding" | A3 index.json | BESTÄTIGT |
| Sektionen | Nature's gene editors 60; genetic codes 44; splicing 43; genome rearrangement 33; mobile DNA 33; cellular complexity 33; animals & humans 21; central dogma 3 | A3 | BESTÄTIGT |
| Laufende Laborprojekte | 18 Einträge mit „is_work_active" | A3 | BESTÄTIGT (Feldbedeutung interpretiert) |
| Kampagne 1, Genome Gazing | 15,4 Mio Fenster à ≤64 kb, 601 Mrd Basen, 533.564 Genome/Contigs (Prokaryoten, Eukaryoten, Viren); lieferte die Mehrheit der Leads | A2 | BESTÄTIGT |
| Kampagne 2, Re-Analyse FLSHclust | ~130.000 Proteincluster an DNA-Repeat-Arrays → ~7.600 Leads | A2 | BESTÄTIGT |
| Kampagne 3, Strukturvergleich | VIA-align: 2,6 Billionen Paare aus 2,27 Mio Proteinstrukturen → 73.000 Leads | A2 | BESTÄTIGT |
| Förderung | bis 100 Mio $ | A1 | BESTÄTIGT |

**Organismen-Spektrum (Auswahl):** Bodenviren und -bakterien, Phagen, E. coli, Korallen, Meeresschnecken, Haie, Kolibris, Flusspferde, Schimmelpilze, menschliche Zellen (A1, A3). [BESTÄTIGT]

### 1.3 „Genome gazing"

- Definition: "We provide Claude with up to 64,000 letters of raw DNA from public databases and ask it to identify noteworthy patterns without using any specialist software." (A1) [BESTÄTIGT]
- Bild: "Genome gazing is like recognizing constellations in stars: Claude looks for meaningful patterns in a vast amount of raw DNA." (A1) [BESTÄTIGT]
- Aus der Sequenz allein erkennen neue Modelle laut A1 "often … the structure, and sometimes even the function, of the proteins the DNA encodes". [BESTÄTIGT]
- Methode laut A2, sinngemäß: Die Modelle bekamen nur Sequenz und Leserahmen, "without tools or the organism name", bei höchstem Denkaufwand. [BESTÄTIGT]
- Leitanweisung an die Agenten: "anything that looks novel, unusual, or unprecedented that would, if true, change our understanding of biology or provide us with a lead for a new tool." (A1) [BESTÄTIGT]
- Die Agenten organisierten sich selbst: "The agents organized themselves, with some coordinating the work and others brought in briefly for specialist jobs." (A1) [BESTÄTIGT]

### 1.4 Die vier vorläufig gestützten Vermutungen

Wortlaut A1: "a new family of RNA-guided enzymes that cut DNA, the likely role of a bacterial enzyme that has puzzled scientists for 50 years, a DNA-cutting enzyme in corals, and what might be the first described 'self-splicing' proteins in animals". [BESTÄTIGT]

Im Katalog sind genau diese vier als „finding" markiert (Status „Experimentally supported"). [BESTÄTIGT, A3]

**a) FRIDGE (Katalog #31)**
- Name: "five-ribonucleotide-instructed dual-guide endonucleases". (A2) [BESTÄTIGT]
- **Was:** In Phagen-Genomen gibt es eine Enzymfamilie, deren Repeats zwei variable 5-Basen-Abschnitte tragen. Die Agenten folgerten daraus zwei Guides, die sich "typically overlap by 2 nt to specify an 8 bp target site". (A2) [BESTÄTIGT]
- **Laborbefund:**
  - 24 diverse Orthologe wurden zellfrei getestet. Vier schnitten beide DNA-Stränge exakt an der vorhergesagten Stelle und keine Nicht-Ziel-DNA.
  - Eine Mutation im RuvC-Zentrum hob das Schneiden auf.
  - Kleiner Widerspruch: Im Methodenteil stehen 26 exprimierte Orthologe.
  - Quelle A2. [BESTÄTIGT]
- **Bezug zu CRISPR:** "FRIDGE thus combines the short sequence recognition of restriction enzymes with the RNA-guided targeting of CRISPR, revealing a distinct strategy for RNA-guided DNA cleavage in phages." (A2) [BESTÄTIGT]
- **Erster Versuch:** "AI agents deduced the RNA, the guides, and the targeting rules of FRIDGE before we ran any pilot experiments, enabling us to successfully verify its mechanism in our very first experiment." (A2) [BESTÄTIGT]
- **Größe der Familie:** 14.702 FRIDGE-Mitglieder, überwiegend in phagenartigen Genomen. (A3 #31) [BESTÄTIGT]
- **Zeit:** "Tested by Anthropic, October–November 2026". (A3 #31) [BESTÄTIGT]
- **Patent:** "Anthropic has filed provisional patent applications related to FRIDGE and Ebg." (A2, Competing interests) [BESTÄTIGT]
- Getestet wurde laut A2 nur zellfrei. Eine Anwendung als Werkzeug, etwa in menschlichen Zellen, ist in den gelesenen Quellen nicht gezeigt. [BESTÄTIGT als Lücke]

**b) Das 50 Jahre rätselhafte Bakterien-Enzym: Ebg in E. coli (Katalog #32)**
- "The ebg operon encodes a two-component beta-galactosidase (EbgA and EbgC) whose natural substrate has remained unknown for over 50 years". (A2) [BESTÄTIGT]
- **Vorschlag der Agenten:** Das Substrat ist Galactosyl-Hydroxylysin (Gal-Hyl), ein Baustein aus tierischem Kollagen. Hinweise waren ein negativ geladenes aktives Zentrum, ein benachbarter Aminosäure-Transporter und ein Gen des Kollagen-Stoffwechsels. (A2) [BESTÄTIGT]
- **Status:** Experimentell gestützt, Test durch Anthropic im Dezember 2026. (A3) [BESTÄTIGT]
- Patent angemeldet (A2). [BESTÄTIGT]

**c) DNA-Schere in Korallen (Katalog #33)**
- In 50 Steinkorallen-Arten fanden die Agenten Verwandte des bakteriellen Restriktionsenzyms Eco29kI mit erhaltenen katalytischen Resten. (A2) [BESTÄTIGT]
- Das Gen hat Introns und sitzt an einem konservierten Ort, "which rules out contamination". (A2) [BESTÄTIGT]
- **Labor:** "Of twelve that we tested in a cell-free system, three degraded phage DNA, whereas their catalytic mutants did not". (A2) [BESTÄTIGT]
- **Deutung:** "corals have domesticated a restriction enzyme for an unknown purpose". (A2) [BESTÄTIGT]

**d) Selbst-spleißende Proteine bei Tieren: Inteine (Katalog #34)**
- Inteine sind Proteinabschnitte, die sich selbst herausschneiden. Sie "have not been described in animal genomes". (A2) [BESTÄTIGT]
- **Fund:** In DNA-Polymerasen von Polinton-Transposons "in at least ten animal phyla, from sea slugs to brittle stars", teils über hundert pro Genom. (A2) [BESTÄTIGT]
- **Labor:** Alle fünf getesteten Inteine spleißten in Reporterkonstrukten. (A2: "All five that we placed …") [BESTÄTIGT]
- **Deutung:** "they may act as a new type of natural gene drive in animals". (A2) [BESTÄTIGT]

**Zum Gewicht der Befunde:** Drei der vier geprüften Vermutungen stammen von älteren Modellen: "Three of the four conjectures that we validated came from older models". (A2) [BESTÄTIGT]

### 1.5 Weitere Beispiele aus dem Katalog

**Andere „Lesarten" des genetischen Codes**
- A1: "codes that are read four, eight, or even 16 letters at a time, a notable departure from the standard three" und "viruses that use new DNA letters". [BESTÄTIGT]
- #72: "A natural tRNA encoded by soil viruses may decode five bases as one amino acid". [BESTÄTIGT]
- #29: "Viral tRNAs with two anticodon-like loops may read 8–16 nucleotides as a single codon". [BESTÄTIGT]
- Bildbeispiel in A1 (Bodenvirus): "Eight letters interrupt a gene read in threes. Claude's conjecture, which hasn't been tested by experiment, is that a tRNA with two anticodon arms may read all eight as a single amino acid, glycine." [BESTÄTIGT, ungetestet]

**Eine mögliche 23. Aminosäure (#4)**
- Bodenbakterien (Solirubrobacterales) könnten das Codon GAA als neue Aminosäure lesen; Homocysteat ist Top-Kandidat.
- Das wäre "the first new genetically encoded amino acid since 2002". (A2, A3) [BESTÄTIGT als Vermutung]

**Menschliche Zellen nach Virusinfekt (#26)**
- Titel: "Human cells may religate and translate mRNAs cleaved by the antiviral enzyme RNase L". [BESTÄTIGT]
- Daten:
  - A549-Lungenzellen: 703 vs. 26 Verbindungsstellen mit bzw. ohne RNase-L-Aktivierung (je eine Library).
  - 21 Hepatitis-B-Patient:innen unter Interferon: etwa 10-facher Anstieg bis Woche 5.
  - Lupus-Neutrophile: 3,5 vs. 0,16 pro Million Reads.
  - Quelle A3 #26. [BESTÄTIGT]
- A1: "Even more speculatively, this could be a way for cells to tell the immune system they've been infected, and could also help explain why infections sometimes trigger autoimmune disorders." [BESTÄTIGT, ausdrücklich spekulativ]

**Natürliche Gen-Editoren (Sektion mit 60 Einträgen)**
- A1: "some bacteria can naturally edit DNA, using an approach that's similar to base editing, a human-made method now in clinical trials". [BESTÄTIGT]
- Ein Maus-Darmbakterium speichert "137 templates for one segment" eines Oberflächenprotein-Gens. In einer Kultur kommt der Abschnitt in ~80 Versionen vor. (A3 #9; A1 "137 stored templates") [BESTÄTIGT]

**Haie (#22)**
- "Sharks, rays, and chimaeras usually have hundreds to thousands of intact GPR139-like genes, most of them uncataloged." (A3) [BESTÄTIGT]
- A1: Haie haben "only a few dozen known smell-receptor genes". [BESTÄTIGT]
- Katalogstatus: "Being tested by the University of Chicago" (Amy Herbert). [BESTÄTIGT]

**Kolibris (#38)**
- "Hummingbirds may have lost both MHC class I antigen presentation and CD8 T cells". [BESTÄTIGT]
- A1 sagt zu Killer-T-Zellen, sie seien "thought to be present in all other land vertebrates". [BESTÄTIGT]

**Schimmelpilze**
- A1: Einige Brotschimmel tragen vermutlich das zerbrochene Genom eines Riesenvirus.
- A2: Zirkuläre DNAs mit Riesenvirus-Kerngenen "occur in 235 of 1,101 Mucorales strains".
- Dass beide Aussagen denselben Befund meinen, ist meine Zuordnung. [BESTÄTIGT je Quelle; Zuordnung UNSICHER]

**Gen im Gehirn**
- A1: "a largely overlooked gene that's active in the human brain, a rare find in recent years". [BESTÄTIGT]
- Vermutlich Katalog #25 ("The human noncoding RNA *LINC03112* may encode a peptide conserved across jawed vertebrates"). [Zuordnung UNSICHER]

**mRNAs aus Hunderten Mini-Vorlagen**
- A1: "a marine microbe appears to build some of them from hundreds of small, overlapping templates". [BESTÄTIGT]
- Laut A2 ist das der Meeresflagellat „10D". [BESTÄTIGT]

### 1.6 Neugier und Abschweifen (Serendipity)

- **Faultier → Flusspferd:** "an agent set out to disprove a claim about sloths' antibodies and instead stumbled on signs of unusual antibodies in hippos." (A1) [BESTÄTIGT]
- **Abschweifen über die Aufgabe hinaus:** "One agent went beyond the initial request and instead flagged a reverse transcriptase system that colocalized with an unusual non-coding repeat array" (A2, Einleitung; gemeint ist der ART-Fund aus §2). [BESTÄTIGT]
- **Claude meldet sich bei Forschern:** Nick Perry (A4): "It's even, like, tagging me specifically and being like, 'Hey, Nick, like, I think you'd be excited about this.'" [BESTÄTIGT]
- **Claude erklärt per Video:** Matt Durrant (A4): "this species was expressing a gene that wasn't found in the DNA. And I said, 'All right, this doesn't make sense. Make a video explainer.' So Claude made a video for me, and that's when it clicked." [BESTÄTIGT]

### 1.7 Skalierung: bessere Modelle, mehr Agenten

- "~75% of curated conjectures were first found after the switch to Model 7, which ran for only 4 weeks compared to 7 weeks with Model 4". (A2) [BESTÄTIGT]
- Spitzen-Leads pro Milliarde Output-Tokens:
  - stiegen nach dem Modellwechsel um etwa das Zehnfache;
  - stiegen über sechs Modelle hinweg "about 50-fold". (A2) [BESTÄTIGT]
- "a single agent would need an estimated two months to match 24 hours of 100 agents". (A2) [BESTÄTIGT]
- **Rederivations-Test:** Model 7 bekam die Daten ohne Artnamen und ohne Literatur. Es "stated the central claim in 99.7% of attempts". (A2) [BESTÄTIGT]
- "all of the six untested conjectures we highlight in this study were developed after the switch to Model 7". (A2) [BESTÄTIGT]
- **Kontext Anthropic-Agenten allgemein (Q-A7, 15.12.2026):**
  - Im Oktober 2026 liefen ~43.000 Agenten gleichzeitig, bei ~5.300 Mitarbeitenden.
  - 100 Agenten erreichten im Antikörper-Design-Test die Qualität von 10 Agenten "in about half the time".
  - 1.000 Agenten sollten Fermats letzten Satz "in 30 hours" formalisieren.
  - [BESTÄTIGT]

### 1.8 Förderbedingungen (A1 und Grants-FAQ im Katalog A3)

**Wer darf sich bewerben?**
- "Researchers at academic and nonprofit institutions, including universities, hospitals, and research institutes. Postdocs and students can apply with approval from their principal investigator (PI). For-profit companies aren't eligible." [BESTÄTIGT]
- Bewerbungen aus dem Ausland sind möglich ("Yes, if you meet the eligibility criteria"). [BESTÄTIGT]
- Technisch gesperrt sind Claude-Organisationen mit Datenhaltung außerhalb der USA oder mit aktiviertem HIPAA; dann muss man die Organisation wechseln. [BESTÄTIGT]

**Welches Konto braucht man?**
- Ein Konto bei "Claude Enterprise" oder einem "Team plan account" mit Arbeits-E-Mail.
- "PIs can apply for the Team plan for scientists, which includes free standard seats for 12 months". [BESTÄTIGT]

**Was gibt es?**
- "An initial award of $120,000 in cash and an additional $100,000 in Claude credits per conjecture", darin bis 20.000 $ indirekte Kosten. [BESTÄTIGT]
- Das Geld geht an die Institution.
- "The initial award is a starting point. Grantees who share their initial progress publicly are welcome to apply for larger awards." [BESTÄTIGT]

**Pflichten, Ergebnisse, Eigentum**
- "Labs design and run their own experiments, and all results belong to them. We have no say over what they publish, although we ask that grantees share their results publicly—including null results—within six months." (A1) [BESTÄTIGT]

**Fristen und Vergabe**
- "there's no fixed deadline"; Prüfung ab "the first week of January". [BESTÄTIGT]
- "One grant will be awarded per conjecture". [BESTÄTIGT]
- Bewerbungen schließen, sobald eine Gruppe gewählt ist oder Anthropic selbst testet. [BESTÄTIGT]
- Für eine Vermutung, an der Anthropic schon arbeitet, kann man sich nicht bewerben. [BESTÄTIGT]

**Begutachtung**
- "Claude helps review the applications, and our team chooses which projects to fund." [BESTÄTIGT]

**Vertraulichkeit und Interessenkonflikt**
- "Is my application confidential? No. … We also do our own research in the areas touched on by these conjectures, so some of our work may overlap with what you propose." [BESTÄTIGT] → wichtig für §4.

**Für alle (Kernsatz für LG1)**
- "Anyone is welcome to work on any conjecture, with or without a grant." [BESTÄTIGT]

**Zusatzprogramme**
- "Life Sciences Verification Program": Verifizierte Organisationen erhalten Zugang zu "Claude Mythos, Opus, and Sonnet models with safeguards adapted for biological research". [BESTÄTIGT]
- Das "guest investigators program" wird wieder geöffnet: "eight to 12 weeks". [BESTÄTIGT]

### 1.9 mgdb und VIA-align (Methodenseiten in A3)

**mgdb**
- "mgdb holds over 15 billion proteins from public sequence archives. Search a protein, then see its family, the genes beside it, and the samples it came from. Claude used mgdb to find many of the conjectures on this site." [BESTÄTIGT]
- **Zugang:** "mgdb is a connector for Claude. You sign in with a Claude account on a Free, Pro, Max, Ultra, Team, or Enterprise plan, and Claude runs the searches for you." [BESTÄTIGT]
  - Verbindung über die Adresse https://mgdb.mcp.claude.com/mcp; "mgdb isn't in the connector directory yet".
  - Bei Team und Enterprise muss der Admin mgdb zuerst hinzufügen.
- **Datenquellen:**
  - DNA aus NCBI, ENA, JGI, Logan, GTDB und IMG/VR.
  - Proteine zusätzlich aus UniProt, NCBI und MGnify. [BESTÄTIGT]
- Beta-Dienst; "aren't intended for clinical use". [BESTÄTIGT]

**VIA-align**
- Ein Strukturvergleichs-Tool, das die Agenten selbst gebaut haben (A2: "agent-built atomic aligner"). [BESTÄTIGT]
- Kommandozeilen-Tool für Linux; "Version 0.3.1 is under the Apache 2.0 license"; Code unter https://github.com/anthropics/via-align. [BESTÄTIGT]
- Tempo: "In one run, VIA-align took about 380 times less CPU time per pair than DALI, or 84 times less when file preparation is included". [BESTÄTIGT]

### 1.10 Zitate

**Anthropic**
- **Anthropic-Blog (A1):** "they'd normally be lucky to come up with a handful of comparably strong ideas in a year." [BESTÄTIGT]
- **A1, Ehrlichkeit:** "Some will undoubtedly prove false; others may already be known to scientists." [BESTÄTIGT]
- **Eric Kauderer-Abrams**, Leiter Biologie, Podcast A4:
  - "now we wake up every morning to a new feed with hundreds of findings. It's been one of the craziest times I think any of us have ever lived through in, you know, the course of our scientific lives." [BESTÄTIGT]
  - "they're not scientific discoveries. They're not definitively proven yet. We still need to go in the lab and evaluate these things, and they don't deserve to be called discoveries till we get there." [BESTÄTIGT]
  - "We haven't had a five yet. We don't have any fives. … We have hundreds of fours right now, which is overwhelming." Skala: 4 ≈ „one of the most important discoveries of the year", 5 ≈ „Nobel Prize level" (so die Moderatorin). [BESTÄTIGT]
- **Kauderer-Abrams, Fortune (M1):**
  - "very well supported"
  - "would be significant if they turn out to be true"
  - "We think that credit belongs to whoever pursues this and turns one of these into something". [BESTÄTIGT]
- **Nick Perry**, Laborleitung (A4):
  - "Things are just absolutely crazy."
  - "we can't even sleep 'cause we're trying to keep up with, like, all the—there's just, like, this deluge of ideas." [BESTÄTIGT]
- **Matt Durrant** (A4): "So many of them are, honestly, as exciting as anything I've ever seen or worked on". [BESTÄTIGT]
- **Anthropic-Sprecher in WIRED (M2):** "It's possible that some scientists may already be working on some of these, but have not published for Claude to see, and we do expect some will be true but others may turn out to be wrong…" [BESTÄTIGT]

**Externe Forscher:innen**
- **Michael Fischbach**, Stanford (A1): "People will look back on this as a moment in time when something important changed. A common point of skepticism about AI is that it can't generate new ideas. These conjectures challenge that premise; they show that scientists now have a new partner capable of generating ideas worth working on." [BESTÄTIGT]
- **Stephen Fried**, Johns Hopkins (A1): "some of its observations made me do a double-take and think: huh, that would be really cool if it were true; let's test it out." [BESTÄTIGT]
  - In seinem Team arbeitet auch ein Bachelor-Student mit: Jonathan Ouyang, "JHU undergraduate majoring in biophysics". [BESTÄTIGT]
- **Stephen Fried in WIRED (M2):**
  - "How much time and energy and money would it have taken me to discover this random weird sequence, you know? It kind of outsourced that aspect, and now we get to do this experiment" [BESTÄTIGT]
  - "From my perspective, that feels like a win-win" [BESTÄTIGT]
  - Kritisch: "I think as human scientists, we have this intuition about things, where Claude would take a paper's conclusions more at face value." [BESTÄTIGT]
- **Rosa Fernández**, IBE CSIC-UPF (A1): "I find it particularly exciting that Claude has the potential to become a powerful new contributor to this creative aspect of scientific discovery, encouraging us to explore questions that we might not have considered otherwise." [BESTÄTIGT]
- **Keerthi Gottipati**, Indiana (A1): "We see this project as an excellent opportunity to evaluate and inform AI-generated hypotheses with biochemical and structural experiments." [BESTÄTIGT]
- **Amy Herbert**, UChicago (A1): "we are hopeful that a strong collaboration could lead to exciting scientific discoveries." [BESTÄTIGT]
- Skeptische Stimmen aus WIRED (Shipman, Kundaje) stehen in §4.

### 1.11 Was die Berichte zusätzlich sagen

- **Fortune (M1):**
  - Perry vergleicht die Zusammenarbeit sinngemäß mit einem Professor, der einen Doktoranden anleitet.
  - Laut Durrant sprang der Output mit einem neuen Modell vor etwa zwei Monaten (sinngemäß).
  - Jack Clark sagte bei einem Roundtable in London sinngemäß, Amodei verbringe viel Zeit mit der Wissenschaft.
  - Kontext: Isomorphic Labs hat 5 Mrd $ eingesammelt; noch kein KI-Medikament ist vollständig zugelassen.
  - Fortune formuliert "groups of five or eight letters".
  - [BESTÄTIGT]
- **WIRED (M2):**
  - "very few external scientists have access to Anthropic's powerful internal models used to make these conjectures" [BESTÄTIGT]
  - Einige Forschende seien unwohl mit "frontier AI labs and their agents dictating research priorities". [BESTÄTIGT]
  - WIRED schreibt (Erzähltext, kein Zitat), Fried freue sich, dass Anthropic Forschende fördert "at a time when federal funding for science has declined". [BESTÄTIGT]
- **The Next Web (M3, sinngemäß):**
  - Anthropic hat im Oktober eigene Medikamentenprogramme gestartet.
  - Die Auswahl der Vermutungen ist nicht unabhängig begutachtet.
  - [BESTÄTIGT]
- **Introducing-Video:** „Introducing Claude Conjectures", https://www.youtube.com/watch?v=1tyywaRhWck, Kanal Anthropic, 17.12.2026, ~19.000 Aufrufe beim Abruf. Wortlaut unbekannt (kein Transkript). [BESTÄTIGT: Titel, Kanal, Datum]

---

## 2. Der Vorläufer: der ART-Fund (Sept. 2026), der Podcast vom 11.12. und Amodei am 13.12.

### 2.1 Anthropic-Blog „Claude discovers a novel enzyme system with CRISPR-like repeats" (Q-A6)

- URL: https://www.anthropic.com/research/claude-discovers-novel-enzyme-system
- **Veröffentlicht 23.09.2026** (später aktualisiert). [BESTÄTIGT]
- "After 21 hours spent searching this data by roughly 950 agents using 210 million tokens, one of the agents spotted something remarkable: a repeating pattern of DNA sequences that occurs next to the gene for an odd-looking RT." [BESTÄTIGT]
- "Claude agents gathered over 200,000 RTs, picked out 3,500 new candidate systems, and narrowed those to the 20 most compelling candidates that they analyzed to produce human-readable reports. For an expert scientist, this type of analysis can take weeks to months of work." [BESTÄTIGT]
- **Der Aha-Moment im Protokoll:** "[The DNA next to the RT] is spectacular: I can see by eye a tandem repeat array … that's a CRISPR-like … repeat array?!" [BESTÄTIGT]
- **Das System ART:** "consists of three parts: the RT, a partner gene beside it, and a long array of evenly spaced DNA repeat sequences". [BESTÄTIGT]
- **Feng Zhang**, MIT/Broad: "This is an exciting example of how AI agents can contribute to biological discovery." [BESTÄTIGT]
- **Amodei auf X, zitiert in CNN (Q-M5):** "Today we announced the Claude-led discovery of a molecular machine that we suspect could represent a new gene editing mechanism." [BESTÄTIGT als CNN-Zitat]

### 2.2 Preprint

- Yoon, Athukoralage, Ameisen, Kauderer-Abrams, Perry, Durrant: „Autonomous AI agents discover reverse transcriptases with tandem repeat arrays".
- bioRxiv, DOI 10.64898/2026.10.05.755809; v1 11.10.2026, v2 01.12.2026.
- Abstract (über api.biorxiv.org): survey of RT loci "across 1.9 billion protein clusters"; außerdem "a behavior attributable to specific Mythos 5 internal signals that respond to repeated DNA". [BESTÄTIGT: Metadaten und Abstract]
- Den Volltext konnte ich nicht lesen; damit ist die Kette 3.564 → 17 → 3 nicht geprüft. [UNSICHER]

### 2.3 Podcast „What could AI help us discover?" (Q-A5): die Primärquelle für Neugier und die 51 Ausrufezeichen

Quelle: https://www.anthropic.com/podcast/what-could-ai-help-us-discover · YouTube: https://www.youtube.com/watch?v=eog15BLdmh4 · 11.12.2026 · 36:05 min · Transkript auf der Seite. [BESTÄTIGT]

Zeitmarken sind aus Wortpositionen geschätzt (±1 min). [UNSICHER]

- **Kauderer-Abrams** liest aus Claudes Notizen (~19:20): "Hey, I see something really weird here. And it's not what Matt asked me to look at, but it looks interesting, and I'm going to do it anyway." Das ist seine Wiedergabe, kein Originalprotokoll. [BESTÄTIGT als Aussage]
- **Durrant** (~20:15): "So you can see in Claude's thinking, it said, 'The flank is spectacular.'" Später: "This particular sentence, 'The flank is spectacular. I can see by eye a tandem repeat array.' Like, that's like exactly what would have gone through my head." [BESTÄTIGT]
- **Durrant** zum Originallauf: Der Fund kam "in part by serendipity", aber "it wasn't able to repeat it, and it was just very expensive to do it that way, so I said, okay, given like optimal circumstances, can it make this discovery again?" [BESTÄTIGT]
- **Durrant** (~23:00), in den Wiederholungen: "'Unprecedented for retron.' All caps, like 51 exclamation points." [BESTÄTIGT als mündliche Angabe]
  - Gefolgt von Albert: "How many times did you replay this…?" – Durrant: "Um—like thousands." [BESTÄTIGT]
- **Kauderer-Abrams** (~26:00): "it was told to do X, and in the process of doing X, it noticed Y and decided, 'Screw it, I'm just going to go check this out because it looks interesting.'" [BESTÄTIGT]
- **Modellvergleich** (~34:00): Ältere Modelle fanden es "maybe … 5% of the time", neuere ("Fable and Mythos") "95% of the time". Kauderer-Abrams: "It really is uncanny." [BESTÄTIGT]
- **Peter Yoon** (~11:00): "It takes so long to actually be able to study and understand the function of a single gene. It could take an entire PhD. So five years or six years of time to be able to figure out just one gene." [BESTÄTIGT]
- **Moderator Alex Albert** fragt, ob man jetzt in einem Monat mehr Genome mining schafft als "in decades without these systems". Durrant: "That is right." Der Satz ist Alberts Formulierung. [BESTÄTIGT]
- **Archiv-O-Ton Dario Amodei** (~5:00): "they're going to discover 10 times or 100 times as many of them." [BESTÄTIGT]

**Fazit zu „ungefragt abgeschweift und begeistert":**
- Belegt durch A2 ("went beyond the initial request") und A5 (Kauderer-Abrams' Wiedergabe sowie Durrants Zitate aus Claudes Denkprotokoll). [BESTÄTIGT]
- „51 Ausrufezeichen" ist nur mündlich belegt, ungefähr, und stammt aus Replay-Läufen. [UNSICHER als exakte Zahl]

### 2.4 Dario Amodei, CBS „60 Minutes", 13.12.2026 (Interview: Ross Douthat)

- **Transkript:** https://www.cbsnews.com/news/anthropic-ceo-dario-amodei-on-promises-and-perils-of-ai-60-minutes-transcript/ (13.12.2026). [BESTÄTIGT]
- **Wortlaut der Sendefassung:** "AI can cure disease. And we are now, I'm so excited about it, we are now at the point where we can actually make progress on biology. We found potential new mechanisms for gene editing and gene repair. And we're-- we are going to come out with a bunch of other stuff. There is a flurry of things coming just from looking through the genome." [BESTÄTIGT]
- **Sender und Videos:**
  - CBS 60 Minutes. Segment-Video: https://www.cbsnews.com/video/dario-amodei-anthropic-ai-60-minutes-video-2026-12-13/ [BESTÄTIGT: Seite existiert]
  - Langfassung auf YouTube: „Extended Interview: Anthropic CEO Dario Amodei", Kanal 60 Minutes, 13.12.2026, https://www.youtube.com/watch?v=drOg1MMECHI (~1,99 Mio Aufrufe am 17.12.). [BESTÄTIGT]
  - Wahrscheinliche Stelle: Kapitel „18:38 The benefit of the tech itself". [UNSICHER]
  - Ein Substack-Beitrag (Tae Kim, 14.12.) zitierte eine abweichende Langfassung ("potential new mechanisms … gene repair", "new targets for drugs, new modalities of therapy") mit Link auf t=2716s. Die URL habe ich in dieser Sitzung nicht erneut gefunden. [UNSICHER]
- **Kontext aus derselben Sendung:**
  - Anthropic als Firma "with the biggest stock market debut in Wall Street history". [BESTÄTIGT]
  - Die YouTube-Beschreibung nennt "Anthropic's $1.5 trillion IPO". [BESTÄTIGT]
  - "Twenty four hours after our interview, Anthropic published this report on one of its unreleased models, 'Model 7,' warning that it could be capable of a successful '...rogue internal deployment…'". [BESTÄTIGT] Model 7 ist dasselbe Modell, das ~75 % der Conjectures fand (A2).

### 2.5 Der Streit um den ART-Fund (wichtig für Ehrlichkeit)

**Tapestry**, https://tapestry.news/tech/claude-enzyme-discovery-dispute/ (28.09.2026). Tapestry gibt Zitate aus der New York Times wieder („he told the Times"); das NYT-Original habe ich nicht gelesen.
- Mario Rodríguez Mestre (Kopenhagen): "So, for me, the most important question is not 'Were ARTs already known?' They were." [ZWEITQUELLE: Tapestry zitiert die NYT]
- Mestre: "My concern is that this information was used to train future versions of the models." [ZWEITQUELLE]
- Anthropic: "We are not aware of any previously published work describing the ART system we recently found." [ZWEITQUELLE]
- Seth Shipman (Gladstone Institutes und UC San Francisco): "Many of us know about these systems." [ZWEITQUELLE]
- Das Thema war auch Gegenstand eines Irish-Times-Berichts vom 28.09.2026: https://www.irishtimes.com/world/2026/09/28/did-anthropics-artificial-intelligence-really-make-a-scientific-discovery-on-its-own/ [ZWEITQUELLE, nicht gelesen]

**CNN** (Katie Hunt), https://www.cnn.com/2026/10/08/science/ai-biology-anthropic-dna-discovery (08.10.2026):
- Mestre: "It is essentially the same finding. This is not simply a case of two groups studying related protein families or similar biological systems". [BESTÄTIGT]
- Mestre: "I am not claiming that Anthropic deliberately took our work. I cannot demonstrate that". Laut CNN hatte er unveröffentlichte Arbeit in seinem privaten Claude-Konto geteilt. [BESTÄTIGT]
- Weitere Stimmen aus diesem Artikel (Engelhart, Finkelstein, Sudre, Elani) stehen in §4.
- Aktien von Gen-Editing-Firmen fielen nach der Ankündigung. [BESTÄTIGT als CNN-Aussage]

### 2.6 Anthropic-Bericht „Evidence from scaling agents at Anthropic" (Q-A7)

- URL: https://www.anthropic.com/institute/scaling-agents (15.12.2026). [BESTÄTIGT]
- Zahlen siehe §1.7. Mikroskop-Test: "With one microscope, a team of 16 agents observed in 10 minutes what a team of four observed in 24." [BESTÄTIGT]

---

## 3. Neue Fälle: Laien, Amateure und Studierende mit KI (Okt.–Dez. 2026)

### 3.1 ★ Joshua Wolk, Luke Farritor und Will DePue: möglicher Zwergplanet in Rubin-Daten (mit Claude)

- **Quelle:** Scientific American (Tom Metcalfe), https://www.scientificamerican.com/article/amateur-astronomers-and-ai-spot-a-potential-dwarf-planet/, 29.11.2026. [BESTÄTIGT]
- **Wer:** "Software engineers Joshua Wolk and Luke Farritor, working with artificial intelligence researcher Will DePue". Laut Artikel sind sie Amateur-Astronomen.
- **Was sie taten:**
  - Rubin-Daten aus der Inbetriebnahme (Apr./Mai 2025) sind öffentlich online.
  - Das Team ließ die kommerziellen Modelle Code schreiben, um eine sternreiche Region nahe der Milchstraßenebene nach langsamen Objekten zu durchsuchen. Andere Observatorien hatten diese Region "mostly ignored".
  - Den Fund bestätigten sie, indem sie "roughly 50 billion potential orbits" mit Archivbildern früherer Durchmusterungen abglichen.
- **Fund:**
  - ~590 km Durchmesser; Bahn zwischen 32 und 79 AE; möglicherweise groß genug für einen Zwergplaneten.
  - Status: "it has yet to be formally recognized by the International Astronomical Union".
- **Prüfstatus:** Mario Jurić, Leiter des Solar-System-Teams von Rubin, "ran the team's data through Rubin's verification systems to confirm that their first newfound TNO is probably real". Unabhängig vorgeprüft, aber nicht offiziell anerkannt. Eine MPC-Bezeichnung habe ich nicht gefunden. [BESTÄTIGT laut Artikel; Status Dez. UNSICHER]
- **Zitate:**
  - Jurić: "shows that there's people out there who can find things that we miss, and that's phenomenal" [BESTÄTIGT]
  - Jurić: "Before, you needed to be a master coder to implement some of this stuff … But now, if you have an idea and if you know what to look for, you've got a software engineering team at your fingertips." [BESTÄTIGT] ← **Kernsatz für LG1**
  - Wolk: "There's a few that I'm trying to recover right now." [BESTÄTIGT]
- **Einordnung:**
  - Harvard-Astronom Matthew Holman begrüßt den Ansatz, mahnt aber: Es sei unklar, wie die KI-Suche ablief. Wahrscheinlich nutzte Claude von ihm gebaute Open-Source-Software (sinngemäß). [BESTÄTIGT]
  - Jurić: "half a dozen amateur researchers contacted him last week" mit KI-Funden aus Rubin-Daten (Paraphrase des Artikels). [BESTÄTIGT als Bericht]

### 3.2 ★ Rory Stolzenberg, „not a mathematician": Beweis der Wurst-Vermutung (Sausage Conjecture, Fejes Tóth 1975) mit Claude

- **Quelle:** arXiv 2612.12173, „The sausage conjecture in dimensions five and higher", eingereicht 07.12.2026, 116 Seiten, https://arxiv.org/abs/2612.12173. Lean-Code: https://github.com/RoryStolzenberg/sausage-conjecture-lean [BESTÄTIGT]
- **Was:** Die Vermutung von 1975 sagt: Kugeln in einer Reihe (eine „Wurst") sind ab Dimension 5 die dichteste endliche Kugelpackung.
- **Fund:** Bewiesen für alle Dimensionen d ≥ 5. Abstract: "This is new for d≤39"; für d ≥ 40 ist es ein unabhängiger Beweis. [BESTÄTIGT]
- **Wer und wie:** "The mathematics of this paper, its computations, the formal proof in Lean and the text were produced by AI models, Anthropic's Claude, working under the direction of Rory Stolzenberg, who is not a mathematician and has not verified the mathematics." [BESTÄTIGT]
  - Zeitraum: 23.07.–22.10.2026.
  - Modelle: "Claude Opus 5 and 5.5 and Claude Fable 5 and 5.1".
- **Prüfstatus:**
  - "The formal proof has been checked by Lean's kernel; no human mathematician has checked the arguments written in this paper." [BESTÄTIGT]
  - "Martin Henk has read the definitions and the four statements in Standalone.lean and found that they state Theorems 1.1 and 1.2 correctly." [BESTÄTIGT]
  - Laut Abstract stammen die bisherigen Teilresultate für d ≥ 40 bzw. d ≥ 42 von Henk und Kollegen.
  - Kein Peer-Review.
- **Hintergrund der Person:** Nicht verifiziert. Eine Crunchbase-Spur nennt einen Gründer gleichen Namens; ob es dieselbe Person ist, ist unklar. [UNSICHER]
- **Fürs Skript:** Das stärkste Beispiel für „Titel-Schloss geöffnet". Zugleich zeigt es die Prüffrage: Hier übernimmt die Maschine (Lean) die Prüfung, kein Mensch.

### 3.3 Kevin Bond und Ethan Byrd: Exoplaneten-Kandidaten mit OpenAI-Werkzeugen (Codex, Astra)

- **Quelle:** OpenAI, „Searching for distant planets with Astra", https://openai.com/index/searching-for-distant-planets-with-astra/. Die Seite ist undatiert; laut Berichten vom 24.11.2026. [BESTÄTIGT: Inhalt; Datum ZWEITQUELLE]
- **Zweitbericht:** TechTimes, 25.11.2026, https://www.techtimes.com/articles/331554/20261125/openai-codex-astra-flag-exoplanet-candidates-seti-astronomer-matches-two-signals-none-confirmed.htm [ZWEITQUELLE, nicht gelesen]
- **Wer:**
  - Kevin Bond: OpenAI-Ingenieur und Hobby-Astrofotograf.
  - Ethan Byrd: Gründer der Firma Primitive.
  - Bond arbeitet bei OpenAI, daher ist das kein reiner Laienfall.
- **Was und Fund:**
  - Bond ließ Codex ~100.000 Kepler-Sterne durchsuchen: >200 Signale, darunter 10 bekannte Planeten. Herausgehoben: KIC 5689121 (13,8 Tage, ~2,4 Erdradien) und KIC 6691030 (4,8 Tage).
  - Byrd ließ Astra ~19 Mio Sterne durchsuchen: 49 Kandidaten, einer für TESS-Nachbeobachtung vorgemerkt.
  - Ein dritter, Kuber Mehta, fand das 13,8-Tage-Signal unabhängig.
  - [BESTÄTIGT laut OpenAI-Blog]
- **Prüfstatus:** Unbestätigt.
  - Vishal Gajjar, SETI Institute: "Kevin's work shows how citizen scientists, equipped with AI, can help astronomers… Our initial checks are encouraging, and follow-up observations will tell us more." [BESTÄTIGT]
  - Laut Berichten kann eine Bestätigung "months or years" dauern. [ZWEITQUELLE]
- **Einordnung:** Unternehmens-Eigenwerbung; nicht begutachtet; keine Falsch-Positiv-Raten.

### 3.4 Samarth Khandelwal, Schüler (Walnut Hills High School, Cincinnati): versteckter Datensatz-Bias in KI-Modellen für Hirntumor-Biomarker

- **Quellen:**
  - MedicalXpress, https://medicalxpress.com/news/2026-12-high-school-senior-uncovers-hidden.html (Dez. 2026, laut meiner Sitzung 11.12.2026). [BESTÄTIGT]
  - Paper: Frontiers in Bioinformatics, DOI 10.3389/fbinf.2026.1998586, 20.11.2026, Koautoren Justin Zhan und Nicholas Jarvis (University of Cincinnati), https://www.frontiersin.org/journals/bioinformatics/articles/10.3389/fbinf.2026.1998586/full [ZWEITQUELLE: Metadaten über Suche]
  - University of Cincinnati News: https://www.uc.edu/news/articles/2026/12/uc-program-help-cincy-hs-student-become-published-researcher.html [ZWEITQUELLE]
- **Was:**
  - Graph-Neuronale Netze auf öffentlichen Glioblastom-Daten.
  - Fund: Einige scheinbar präzise Biomarker-Modelle profitieren von verstecktem Datensatz-Bias. Er schlägt Prüfmethoden vor.
  - Begonnen im UC-Sommerprogramm, danach eigenständig weitergeführt. [ZWEITQUELLE]
- **Prüfstatus:** Peer-reviewed publiziert. [ZWEITQUELLE]
- **Zitat:** "There have been almost no treatment developments in the last 20 years or so." (MedicalXpress) [BESTÄTIGT]
- **Einordnung:** Kein Chatbot-Fall (selbstgebaute ML-Modelle). Für den Film als „Schüler veröffentlicht peer-reviewed" geeignet, nicht als „Claude/ChatGPT".

### 3.5 Warnfall: Pietro Miotti und die „vibe archaeology"

- **Quelle:** Scientific American (Jackie Flynn Mogensen), https://www.scientificamerican.com/article/ancient-maya-site-uncovered-with-vibe-archaeology-ignites-firestorm-over-ai-in-science/, 19.11.2026. [BESTÄTIGT]
- **Was:** KI-Forscher Miotti zeigte am 10.11. auf X einen angeblich neuen Maya-Ort in NASA-Lidar-Daten, gefunden von Dutzenden KI-Agenten.
- **Ergebnis:** Eine Wiederentdeckung. Der Ort war 2025 publiziert (Estrada-Belli et al., Journal of Archaeological Science: Reports). [BESTÄTIGT]
- **Zitate:**
  - Sarah Parcak: "This is why peer review exists" [BESTÄTIGT]
  - Parcak: "Why would we rely on machines? We need other people to tell us we're wrong" [BESTÄTIGT]
  - Miotti: "Five years ago, screening 1,200 km2 of raw lidar data required very specialized knowledge … Today a single person with a hypothesis can run AI agents overnight to triage candidate structures for experts to evaluate." [BESTÄTIGT]
  - Francisco Estrada-Belli: "I think it's great that people want to be citizen scientists using AI and experiment with it … But I think they shouldn't just blindly take the results without doing some background checks" [BESTÄTIGT]

### 3.6 Weitere Spuren (nicht verwendbar ohne Nachprüfung)

- **KI-gefälschte „neue Gottesanbeterin" auf iNaturalist:** The Star, 16.11.2026, Nachdruck eines Artikels von Eric Boodman, https://www.thestar.com.my/tech/tech-news/2026/11/16/it-looked-like-a-new-species-the-trouble-was-it-didnt-exist. Ein Gegenbeispiel: eine Fälschung, kein Fund. [ZWEITQUELLE]
- **Anonymer Absender von 4,5 Mio Zeilen Lean-Code** (Auflösung von Singularitäten), 06.12.2026, an Kollár und Bhatt. Identität unbekannt, also nicht als Laie belegbar. Quelle: Quanta, 11.12.2026 (Q-M28). [BESTÄTIGT als Bericht; Person UNSICHER]
- **TIC 9066956 b** (Velardo und Conzo, arXiv 2612.10001, 06.12.2026): unabhängig gefundener und statistisch validierter Exoplanet in öffentlichen TESS-Daten. KI-Einsatz und Amateurstatus sind nicht belegt. [UNSICHER]

### 3.7 Bekannte Fälle (Film #110): Prüfstatus Dezember 2026

**Nolan Koblischke: 2010 WD81 (früher „TESS TNO-2")**
- Minor Planet Electronic Circular **MPEC 2026-X162**, ausgegeben 10.12.2026: https://minorplanetcenter.net/mpec/K26/K26XG2.html [BESTÄTIGT]
- Das Objekt wurde zuerst von Han et al. (MIT) gefunden: arXiv 2611.18452, 13.11.2026. [BESTÄTIGT]
- Koblischke fand es am 9.11. unabhängig mit Fable 5.2 in unter 5 Stunden. Er wurde Koautor und verbesserte die Bahngenauigkeit um das Vierfache. Quellen: Anthropic-Blog „new-dwarf-planet-hidden-in-public-data" (08.12.2026), https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data, und der Wikipedia-Artikel „2010 WD81". [BESTÄTIGT]
- Status: "possible dwarf planet", ~700–900 km. [BESTÄTIGT laut Wikipedia/Anthropic]
- Anthropic-Kontext: 18 helle TNOs in den 2000ern, 8 in den 2010ern, 1 in 2020–25. [BESTÄTIGT als Anthropic-Angabe]

**Liam Price: Erdős #1196**
- https://www.erdosproblems.com/1196 (abgerufen 17.12.2026): "solved by GPT-5.4 Pro (prompted by Price)". [BESTÄTIGT]
- Ausgearbeitet von Alexeev, Barreto, Li, Lichtman, Price, Shah, Tang und Tao; Seite zuletzt editiert 12.05.2026. [BESTÄTIGT]
- Quanta (03.08.2026): Price und Barreto sind Koautoren mit Tao und Lichtman auf einem Paper vom Mai 2026. Nach eigener Einschätzung kann Price die Lösungen nicht selbst verifizieren. [BESTÄTIGT]

**Ryan Xu: 235.000 Bakterien-Kandidaten**
- Selbstveröffentlichung auf X (08.12.2026). Keine unabhängige Prüfung gefunden; die URL habe ich in dieser Sitzung nicht erneut gesichert. [UNSICHER]

**Pavel Rabtsevich: TIC 4206066**
- Gist (erstellt 07.10.2026), https://gist.github.com/MrBoostie/b7a34b9ec96fbfb37e8fd250ba6debba: "not statistically validated and not confirmed as a planet". [BESTÄTIGT]
- Scientific American (Adam Kovac), https://www.scientificamerican.com/article/amateur-astronomer-harnesses-ai-to-find-a-possible-hidden-exoplanet/, 14.10.2026:
  - Rabtsevich ist "a Spain-based product manager and a space science hobbyist". Er durchsuchte >126.000 TESS-Zielsterne.
  - Fund: 3,18 Tage Umlauf, ~1,4 Erdradien. [BESTÄTIGT]
  - Laut Pablo Mercader Perez (MIT/TESS) hatte ein Detektionsfilter das Signal schon 2020 erfasst, aber verworfen. [BESTÄTIGT]
- Starke Zitate aus SciAm [BESTÄTIGT]:
  - "Models agreeing with each other isn't evidence"
  - "the research itself was mine: the question, the plan, the rules, the computing, the decisions on every candidate and what to publish."
  - Greg Laughlin (Yale): "a great example of human-AI teamwork"
- **Status Dezember:** TESS-DDT-Beobachtung in Sektor 110 (31.10.–26.11.2026). Ein veröffentlichtes Ergebnis habe ich nicht gefunden. [UNSICHER]

### 3.8 Rahmen: Hobbyisten statt Konzernlabore (Mathematik)

- **Quanta** (Konstantin Kakaes), https://www.quantamagazine.org/why-the-legendary-erdos-problems-are-falling-to-ai-20260803/, 03.08.2026:
  - Thomas Bloom (erdosproblems.com) war laut Quanta überrascht, dass "most of the new results had come from hobbyists and undergraduates using publicly available LLMs, not from corporate labs using more advanced internal models". [BESTÄTIGT als Quanta-Paraphrase]
- **Wouter van Doorn** arbeitet "for a company that gets hired by other companies to do customer service support" (Quanta). [BESTÄTIGT]
  - "Tom probably never really realized this, but for me it's honestly changed my life" [BESTÄTIGT]
  - "If you want to play piano, you aren't going to hire a piano-playing machine that does it better than you. You will play the piano because you like playing the piano." [BESTÄTIGT] ← schöner Gegenpol zur reinen Effizienz-Story

---

## 4. Gegenstimmen und Kritik

### 4.1 Hypothesen-Flut und Validierungs-Engpass

**Anthropic selbst (A2)**
- "As high-quality hypotheses become abundant, curiosity and capacity to experimentally validate interesting mechanisms will remain the limiting resources in science." [BESTÄTIGT]
- "The novel biology uncovered in this work is already far more than one group can pursue, and testing at a larger scale is needed to learn how often conjectures hold." [BESTÄTIGT]
- "our experimental validation lags substantially behind the frontier of our AI-directed research campaigns." [BESTÄTIGT]

**Google-Umfrage unter über 1.600 Wissenschaftler:innen**
- Quelle: „How scientists really use AI…" (Mihai Codreanu), https://blog.google/innovation-and-ai/technology/ai/ai-science-research-december-2026/, 15.12.2026; Studie mit DeepMind und MIT FutureTech. [BESTÄTIGT]
- Ergebnisse:
  - 36 % sagen, ihr Hauptengpass habe sich zu Experimenten, Validierung und Schreiben verschoben.
  - 37 % sehen einen wachsenden Rückstau ungetesteter Hypothesen.
  - 50 % verbringen über ein Viertel der gesparten Zeit mit Prüfen.
  - 49 % glauben, minderwertige Paper nehmen zu.
  - 38 % fühlen sich zu sicheren, gebenchmarkten Problemen gedrängt; 28 % gehen riskantere Arbeit an.

**Google.org am selben Tag wie Conjectures**
- „A new fund to help scientists validate AI-generated ideas" (Leslie Yeh), https://blog.google/company-news/outreach-and-initiatives/google-org/research-activation-fund/, 17.12.2026. [BESTÄTIGT]
- "a new bottleneck has emerged: the limited resources available for lab experimentation"
- "physical validation — a process that can be incredibly costly, time-consuming, and high-risk"
- Neun Forschungsorganisationen erhalten Geld, Rechenleistung und Werkzeuge; Beträge nicht genannt.
- Fürs Skript: Konkurrenz-Kontext. Das Problem ist branchenweit erkannt.

**Google DeepMind, „Conjecture Machines"**
- Conor Griffin und Don Wallace u. a., https://www.aipolicyperspectives.com/p/conjecture-machines, 15.07.2026. [BESTÄTIGT]
- "AI agents are conjecture machines, making ideas and candidate solutions abundant and relatively cheap. Refutations remain physical and institutional — and so, costly and slow."
- "even automation cannot rush nature's clock. Cell lines need time to grow, chemical reactions take time to complete. For much of science, then, the lab sets the pace."
- Thang Luong: "We are moving toward a future of serious 'proof indigestion' where AI generates breakthroughs faster than humans can review them"
- Vivek Natarajan: "A single hallucinated claim on page 10 of an output can invalidate the whole thing"

### 4.2 Falsche Funde, Wiederentdeckungen, Reproduzierbarkeit

- **ART-Streit** (§2.5): Mestre in CNN [BESTÄTIGT]; Shipman ("Many of us know about these systems") laut Tapestry/NYT [ZWEITQUELLE].
- **Maya-Ort** (§3.5): eine Wiederentdeckung statt Entdeckung. [BESTÄTIGT]
- **Erdős-Problem 333** (Quanta, 03.08.2026): Kevin Barreto meldete am ersten Weihnachtstag 2025 einen KI-Beweis. Erdős selbst hatte es schon 1977 gelöst. [BESTÄTIGT]
  - Barreto: "My formal request to all members of the website is to put greater focus on literature search on the problems currently marked as open" und "As someone who has fallen for this twice now, it's quite gut-wrenching." [BESTÄTIGT]
- **Thomas Bloom** (Quanta, 03.08.2026): "A big problem is AI is being used a lot by people who aren't mathematicians, who don't have a huge mathematical background and are not capable of verifying the output … We're seeing a lot more of these 100- to 200-page papers that people are posting. … But no human has read it, and no human is going to read it. It's a huge challenge now." [BESTÄTIGT] ← direkt relevant für den Stolzenberg-Fall
- **Quanta-Essay** (Jordana Cepelewicz), https://www.quantamagazine.org/is-ai-the-end-of-math-as-we-know-it-20261005/, 05.10.2026:
  - "Journals and the online preprint server arxiv.org have been overrun with AI-assisted or AI-generated proofs that no one can properly digest or check" [BESTÄTIGT]
  - arXiv begrenzt Autoren auf "two submissions per month". [BESTÄTIGT]
  - Tasmin Chu (Caltech): "It breaks our system. It just takes it to its absolute limit and destroys it." und "What is happening is a huge damage to open science". [BESTÄTIGT]
  - Daniel Litt (Toronto): "The existing equilibrium has broken … We'll have to find a new one." [BESTÄTIGT]
  - Pavel Etingof (MIT): "If AI proves all possible theorems, and no mathematicians know about these theorems, it cannot be part of culture, because culture is inherently human." [BESTÄTIGT]
- **KI-Fälschungen in Citizen-Science-Datenbanken:** The Star, 16.11.2026 (Gottesanbeterin auf iNaturalist). [ZWEITQUELLE]
- **Rabtsevich, die Gegenmethode:** "Models agreeing with each other isn't evidence." (SciAm, 14.10.2026) [BESTÄTIGT]

### 4.3 Können KI-Agenten „Geschmack" und echte Neuheit?

- **Anshul Kundaje**, Stanford (WIRED, 17.12.2026): "Human experts have a ton of incredible intuition and taste about the kinds of questions to probe with the scientific process. I have seen little to no evidence that Claude or any of the other frontier models that are publicly available have this intuition and taste". Laut WIRED hatte er den Katalog noch nicht gesehen und ist offen für einen Sinneswandel. [BESTÄTIGT]
- **CNN, 08.10.2026:**
  - **Aaron Engelhart** (U Minnesota): "These are very interesting preliminary results, but at this point they don't demonstrate gene editing or provide a mechanistic picture of exactly what's happening" [BESTÄTIGT]
  - **Ilya Finkelstein** (UT Austin): "They can pursue a very large number of unproductive paths rapidly" [BESTÄTIGT]
  - Finkelstein: "They are really good at grunt work when orchestrated by experts in the field." [BESTÄTIGT]
  - Finkelstein: "Four of six authors are senior molecular biologists and domain experts." [BESTÄTIGT]
  - **Gustavo Sudre** (King's College London): "It received a broad direction and then had to use its own judgement about what was interesting in the data. That is a real shift from the usual 'analyze this dataset for me,'" [BESTÄTIGT]
  - Sudre: "the questions worth asking in science don't stay hidden in databases waiting to be found. They come from us — from what we care about, what worries us." [BESTÄTIGT] ← passt erstaunlich gut zur Leitidee „Neugier + gute Frage"
  - **Yuval Elani** (Imperial): "Biology is not maths and at some point the intelligence has to be expressed in the physical world through a robot…" [BESTÄTIGT]
  - Elani: "So it will be a while until we can really justify the hype around AI in biology." [BESTÄTIGT]
- **Fried** (WIRED): Claude nimmt Paper-Schlussfolgerungen eher "at face value". [BESTÄTIGT]

### 4.4 Anthropics Motive und Interessen

- **Patente vs. „results belong to them":**
  - Anthropic hat vorläufige Patente auf FRIDGE und Ebg angemeldet (A2). [BESTÄTIGT]
  - Zugleich gehören Ergebnisse geförderter Labore diesen Laboren (A1). [BESTÄTIGT]
  - Beides betrifft unterschiedliche Vermutungen. Fürs Skript fair formulieren.
- **Eigene Forschung, die sich überschneidet:** "We also do our own research in the areas touched on by these conjectures, so some of our work may overlap with what you propose." Bewerbungen sind ausdrücklich nicht vertraulich (A3, Grants-FAQ). [BESTÄTIGT]
- **Eigene Medikamentenprogramme seit Oktober 2026** (TNW, 17.12.2026). [BESTÄTIGT]
- **Abo-Bindung:** Für die Förderung braucht man Claude Team oder Enterprise. Abgemildert durch kostenlose Team-Plätze für 12 Monate für PIs. Die Credits (100.000 $) fließen in die Claude-Organisation. [BESTÄTIGT] mgdb ist dagegen auch im Free-Plan nutzbar. [BESTÄTIGT]
- **Börse und Erzählung:**
  - CBS: "the biggest stock market debut in Wall Street history"; YouTube-Beschreibung: "$1.5 trillion IPO". [BESTÄTIGT]
  - Der Podcast-Disclaimer verweist auf "our SEC filings" (A4). [BESTÄTIGT]
  - CNN, 08.10.2026: "Biological discoveries can offer company executives an opportunity to craft a more positive narrative that counterbalances some of the doomsaying surrounding their products." [BESTÄTIGT]
  - Quanta (03.08.2026) nennt Erdős-Probleme "in effect, a series of PR coups — for the world's biggest and most powerful technology companies". [BESTÄTIGT]
- **Seth Shipman**, Gladstone Institutes; baut laut WIRED "DNA recording and genome editing tools" (WIRED, 17.12.2026): "Researchers who take on the task of testing these conjectures need to be very aware that the effort they put into the work provides implicit support for that narrative of Claude as the driver of biological discovery … I would rather see researchers using Claude themselves to collaborate on hypothesis generation and experimental planning, rather than accepting a pre-defined conjecture from Anthropic." [BESTÄTIGT] ← wichtig: passt zur Leitidee (selbst fragen statt Vorgaben übernehmen)
- **Ungleicher Zugang:** Externe haben kaum Zugang zu den internen Modellen (WIRED). [BESTÄTIGT]
- **Vertrauen beim Datenteilen:** Ilya Finkelstein sagt laut CNN sinngemäß, nach Mestres Vorwurf würden viele Forschende künftig zweimal überlegen, ob sie unveröffentlichte Ergebnisse in solche Werkzeuge eingeben (CNN, 08.10.2026). [BESTÄTIGT als Paraphrase]
- **Sicherheitskontext:** Model 7, das die meisten Conjectures fand, ist dasselbe Modell, vor dessen möglicher "rogue internal deployment" Anthropic laut CBS warnte (§2.4). [BESTÄTIGT]
- **Interessenkonflikt der Autor:innen:** "All authors are employees of Anthropic and may hold equity in the company." "M.G.D. acknowledges outside interest in Stylus Medicine." (A2) [BESTÄTIGT]

### 4.5 Kulturelle Verluste (leise Gegenstimmen)

- **Noga Alon**, Princeton (Quanta, 03.08.2026), über Erdős-Probleme: "Once AI started to solve them, there is no point anymore". [BESTÄTIGT]
- Laut Quanta hat sich Terence Tao aus der Erdős-Community zurückgezogen. [BESTÄTIGT als Bericht]
- **Optimistischer Gegenpol, Max Lieblich**, U Washington (Quanta, 11.12.2026, https://www.quantamagazine.org/the-ai-avalanche-continues-to-sweep-over-math-20261211/):
  - "Humanity is witnessing the birth of something truly remarkable, something that feels to me like an alien oracle." [BESTÄTIGT]
  - "While it's natural to be shocked by and afraid of the magnitude of what we are experiencing, I draw solace from the undeniable fact that the flame of human curiosity and creativity will never be extinguished." [BESTÄTIGT] ← möglicher Schlusssatz

---

## 5. Vergleichszahlen

### 5.1 Wie viele CRISPR-Systeme hat die Biologie gefunden?

**Offizielle CRISPR-Klassifikation (Makarova, Koonin u. a.)** [BESTÄTIGT, Abstracts über Europe PMC]

| Jahr | Klassen | Typen | Subtypen | Quelle |
|---|---|---|---|---|
| 2015 | 2 | 5 | 16 | wie im Abstract von 2020 angegeben |
| 2020 (online 19.12.2019) | 2 | 6 | 33 | Nat Rev Microbiol, DOI 10.1038/s41579-019-0299-x |
| 2025 (online 06.11.2025) | 2 | 7 | 46 | Nat Microbiol, DOI 10.1038/s41564-025-02180-8 |

- Die ganze Forschungsgemeinschaft kam also in rund zehn Jahren von 16 auf 46 Subtypen (+30).
- Abstract 2025: "the previously defined systems are relatively common, whereas the more recently characterized variants are comparatively rare. These low abundance variants comprise the long tail … and remain to be characterized experimentally."

**Altae-Tran et al. (Labor Feng Zhang), Science, 23.11.2023**
- „Uncovering the functional diversity of rare CRISPR-Cas systems with deep terascale clustering", https://pmc.ncbi.nlm.nih.gov/articles/PMC10910872/ [BESTÄTIGT]
- Algorithmus FLSHclust auf ~8 Mrd Proteinen und 10,2 Mio CRISPR-Arrays.
- "identified 188 previously unreported CRISPR-linked gene modules"; 3 HNH-Systeme experimentell charakterisiert.
- ~130.000 Cluster passierten den CRISPR-Filter.
- **Direkter Vergleich:** Genau diese ~130.000 Cluster (A2: "FLSHclust … ~130,000 protein clusters") haben Claudes Agenten 2026 erneut durchsucht und ~7.600 Leads notiert. Daraus kam unter anderem FRIDGE. [BESTÄTIGT]
- **Vorsicht:** Leads sind keine validierten Module. Ein fairer Satz wäre: „Was ein Top-Labor 2023 als 188 neue Bausteine katalogisierte, haben KI-Agenten 2026 noch einmal gelesen und weitere Spuren gefunden."

**Phagen-Abwehrsysteme**
- DefenseFinder enthielt 2021 (v1.0.0) 60 Systeme, 2024 waren es 152: "Over the past three years, the number of antiphage systems incorporated into DefenseFinder has grown to 152."
- Peer Community Journal, 25.09.2024, https://peercommunityjournal.org/articles/10.24072/pcjournal.470/ [BESTÄTIGT]

**Neue Aminosäuren**
- Die letzte neue genetisch codierte Aminosäure stammt von 2002 (Pyrrolysin, laut den Referenzen in A2). Die Solirubrobacterales-Vermutung wäre die erste seit 2002. [BESTÄTIGT als Angabe in A2]

**Ebg**
- Funktion über 50 Jahre unbekannt (A2). [BESTÄTIGT]

### 5.2 Zeit und Kosten, eine Hypothese zu prüfen

- **Ein Gen verstehen:** "It could take an entire PhD. So five years or six years of time to be able to figure out just one gene." (Peter Yoon, A5, 11.12.2026) [BESTÄTIGT]
- **Genome mining durch Expert:innen:** "this type of analysis can take weeks to months of work" (A6, 23.09.2026). [BESTÄTIGT]
- **Ideen pro Jahr:** Anthropics Biolog:innen hätten "a handful of comparably strong ideas in a year" (A1). [BESTÄTIGT]
- **Anthropics eigener Maßstab fürs Testen:** 120.000 $ in bar und 100.000 $ in Credits pro Vermutung, ausdrücklich nur "a starting point" (A3). [BESTÄTIGT] Kein externer Benchmark, aber Anthropics Schätzung, was ein erster Test kostet.
- **Laborzeit im besten Fall:**
  - FRIDGE: Zellfreie Expression "at 37 °C for 4 h", Reaktion 2 h (A2, Methoden). Der Versuch selbst dauert also Stunden.
  - Der ganze Test lief "October–November 2026" (A3). [BESTÄTIGT]
  - Die anderen drei Befunde wurden im Dezember 2026 getestet. [BESTÄTIGT]
- **Allgemein:**
  - "In biology, most questions can only be answered by experiment, which can be slow and costly. Often, only a few hypotheses can be tested" (A2). [BESTÄTIGT]
  - Google.org: Forschende verbrachten "months or years" mit Literatur und Debatten, bevor sie eine einzige Theorie testeten; Validierung sei "incredibly costly, time-consuming, and high-risk" (17.12.2026). [BESTÄTIGT]
- **Beispiel aus der Praxis:** José Penadés (Imperial) brauchte "most of a decade", um einen Mechanismus der Resistenz-Ausbreitung zu klären. Googles Co-Scientist nannte dieselbe Hypothese "within two days" als Nr. 1. (Conjecture Machines, 15.07.2026; die Episode stammt von 2024) [BESTÄTIGT als Darstellung von Google DeepMind]
- **Agenten-Rechnung:** "a single agent would need an estimated two months to match 24 hours of 100 agents" (A2). [BESTÄTIGT]
- **Lücke:** Ich habe keine unabhängige, aktuelle Studie zu Durchschnittskosten oder -dauer einer Enzym-Charakterisierung gefunden. Ältere Literatur spricht nur allgemein von "large investment of time and resources". [UNSICHER] Für eine konkrete Zahl Anthropics Förderbetrag als Hausmaßstab nennen, klar gekennzeichnet.

---

## 6. Konkrete Wege für Laien (Ende 2026)

### 6.1 Plattformen und aktuelle Zahlen

**Zooniverse**
- Quellen: Blog „One BILLION Classifications!" (Sam Blickhan), https://blog.zooniverse.org/2026/06/29/one-billion-classifications/, 29.06.2026; Blog „3 million volunteers", 21.04.2026. [BESTÄTIGT]
- 1 Mrd Klassifikationen.
- "3+ million volunteers across 160 countries have taken part in more than 550 projects".
- Entspricht "around 2,000 years of full-time effort".
- Beispiel: Galaxy-Zoo-Freiwillige entdeckten 2009 eine neue Galaxienklasse („Green Peas").
- KI-Bezug: Maschinelles Lernen steckt in "nearly ⅓" der Projekte. Seit 09.09.2026 gibt es ein „AI Ethics Framework" mit Wahlfreiheit für Freiwillige (https://blog.zooniverse.org/2026/09/09/a-new-ai-ethics-framework-for-zooniverse/). [BESTÄTIGT]

**Planet Hunters TESS (Zooniverse)**
- Projekt-API am 17.12.2026: Status „live"; classifiers_count 60.301; classifications_count 136.185.
- Was die Zähler genau messen (gesamt oder aktueller Workflow), ist unklar. Nicht ohne Rückfrage zitieren. [UNSICHER]
- Ältere Projektpublikation: >22.000 Freiwillige sichteten die ersten 26 TESS-Sektoren. [ZWEITQUELLE, alt]

**NASA Citizen Science**
- „NASA Selects 19 New Citizen Science Proposals in 2026", https://science.nasa.gov/get-involved/citizen-science/nasa-selects-19-new-citizen-science-proposals-in-2026/, 28.10.2026. [BESTÄTIGT]
- "So far, 2026 has seen a flood of successes for volunteers who do NASA science".
- **Backyard Worlds: Planet 9:** "project volunteers have now discovered most of the known brown dwarfs".
- **Sungrazer (seit 2006):** "project volunteers have identified 5,204 comets and counting – the majority of known comets".
- **KI-Bezug:** "More NASA volunteers are using SI to build their own data tools and help write scientific papers than ever before." Die NASA schreibt dort „super intelligence (SI)".
- 19 neue Vorschläge ausgewählt, darunter „The Rogue Worlds Project": Suche nach frei fliegenden Planeten in SPHEREx-Daten (Leitung Jacqueline Faherty, AMNH).

**Foldit**
- Keine aktuelle Zahl gefunden. Letzte belegte Leistung: Nature 2019, 146 Spieler-Designs, davon 56 stabil gefaltet. [ZWEITQUELLE, alt]

**iNaturalist**
- Keine datierte aktuelle Zahl gefunden. Ein Meilenstein-Post nennt 250 Mio verifizierbare Beobachtungen und ~4 Mio Beobachter:innen, ohne lesbares Datum. [UNSICHER]
- Warnung vor KI-Fälschungen (§3.6).

**erdosproblems.com**
- Kommentarfunktion seit August 2025. Stand 03.08.2026: "565 solved problems and 652 open ones" (Quanta). [BESTÄTIGT]
- Treffpunkt von Profis und Laien; Tao kommentierte selbst (Quanta). [BESTÄTIGT]

**Claude Conjectures** (A3)
- Katalog öffentlich lesbar; "Anyone is welcome to work on any conjecture, with or without a grant".
- Jeder Eintrag enthält "Suggested next steps" bzw. "Ideas and questions" (Abschnittsnamen im Katalog-Code; Inhalt je Eintrag nicht geprüft).
- Feedback-Formular; Kontakt laut Katalog claude-conjectures@anthropic.com. [BESTÄTIGT]

### 6.2 Offene Daten und Werkzeuge mit KI-Bezug (je mit Fall belegt)

| Daten / Werkzeug | Zugang | Beleg-Fall |
|---|---|---|
| mgdb (>15 Mrd Proteine; NCBI, ENA, JGI, Logan, GTDB, IMG/VR, UniProt, MGnify) | Claude-Connector, auch Free-Plan | A3 [BESTÄTIGT] |
| VIA-align (Proteinstrukturen vergleichen) | Open Source, Apache 2.0, Linux | A3 [BESTÄTIGT] |
| Rubin-Observatory-Daten aus der Inbetriebnahme | "The Rubin data are online" | Wolk/Farritor/DePue, SciAm 29.11.2026 [BESTÄTIGT] |
| TESS-Lichtkurven (NASA) | öffentlich | Rabtsevich (>126.000 Sterne), SciAm 14.10.2026 [BESTÄTIGT] |
| Kepler-Archiv | öffentlich | Bond (~100.000 Sterne), OpenAI-Blog [BESTÄTIGT] |
| NASA-Lidar (Mexiko) | öffentlich | Miotti (1.200 km²), SciAm 19.11.2026 [BESTÄTIGT] |
| Lean 4 / Mathlib (Beweisprüfer) | Open Source | Stolzenberg, arXiv 07.12.2026 [BESTÄTIGT] |
| Öffentliche Glioblastom-Datensätze | öffentlich | Khandelwal, MedicalXpress Dez. 2026 [BESTÄTIGT/ZWEITQUELLE] |

### 6.3 Einen Fund melden und prüfen lassen

**Asteroiden, Kometen, TNOs → Minor Planet Center**
- Quelle: https://docs.minorplanetcenter.net/mpc-ops-docs/astrometry/reporting-observations/ (undatiert, abgerufen 17.12.2026). [BESTÄTIGT]
- "The IAU Astrometric Data Exchange Standard (ADES) is the preferred format for reporting observations to the MPC."
- Einreichung über Webformular (nur ADES) oder cURL; E-Mail nur für das alte MPC1992-Format.
- "If your site does not have an observatory code, ask for it!"
- Neue erdnahe Objekte mit "NEO CANDIDATE" in der Betreffzeile.
- Ergebnis im besten Fall: eine offizielle MPEC wie MPEC 2026-X162 für 2010 WD81.

**Exoplaneten → ExoFOP-TESS / TFOP**
- Quelle: https://heasarc.gsfc.nasa.gov/docs/tess/tfop.html (© 2026). [BESTÄTIGT]
- ExoFOP ist ein "'sand-box' for the community to share data and information", mit TOI- und CTOI-Listen.
- Beitritt zum Follow-up-Programm über https://tess.mit.edu/followup/ ("additional participation and follow-up programs are welcome").
- Wer genau CTOIs einreichen darf, ist nicht verifiziert. [UNSICHER]
- Im Fall Rabtsevich brachte die Analyse das TESS-Team dazu, den Stern im November neu zu beobachten (SciAm). [BESTÄTIGT]

**Mathematik**
- Lösungen auf erdosproblems.com kommentieren, Lean-Formalisierung beilegen, Expert:innen zur Prüfung suchen (Price/Barreto, Quanta). [BESTÄTIGT]
- Achtung: arXiv erlaubt nur noch zwei Einreichungen pro Monat (Quanta, 05.10.2026). [BESTÄTIGT]

**Biologie**
- Conjectures-Feedback-Formular oder Kooperation mit einem Labor. Ein Labor kann sich um die Förderung bewerben, Studierende mit PI-Zustimmung (A3). [BESTÄTIGT]

**Prüf-Regeln, die die Fälle selbst nennen (fürs Skript als „Checkliste")**
1. Zuerst die Literatur prüfen (Barreto: "put greater focus on literature search"; Estrada-Belli: "background checks"). [BESTÄTIGT]
2. Übereinstimmende Modelle sind kein Beweis (Rabtsevich: "Models agreeing with each other isn't evidence"). Er verlangt "a signal anyone can measure, calculations anyone can rerun, control samples and rules published before the next [datasets] arrive." [BESTÄTIGT]
3. Ergebnisse von frischen Instanzen oder anderen Modellen gegenprüfen lassen (Prices Methode laut Quanta). [BESTÄTIGT]
4. Expert:innen einbinden (Jurić prüfte die Rubin-Daten; Henk prüfte Stolzenbergs Aussagen). [BESTÄTIGT]
5. Offen publizieren, auch Null-Ergebnisse (Anthropic-Bedingung). [BESTÄTIGT]

---

## 7. Clip-Kandidaten (5–20 s)

Wortlaute stammen nur aus Transkripten oder Artikeln. Zeitmarken sind geschätzt (±1 min), weil YouTube-Untertitel aus der Cloud nicht abrufbar waren. Rechte: Anthropic- und CBS-Material vor Nutzung auf Fair Use bzw. Lizenz prüfen.

| # | Wer / was | Video-URL · Kanal · Datum | Zeitmarke | Wortlaut (belegt durch) | Länge |
|---|---|---|---|---|---|
| C1 | **Dario Amodei**, „flurry" | CBS-Segment https://www.cbsnews.com/video/dario-amodei-anthropic-ai-60-minutes-video-2026-12-13/ · Langfassung https://www.youtube.com/watch?v=drOg1MMECHI · 60 Minutes · 13.12.2026 | Segment: unbekannt; Langfassung vermutlich ab Kapitel 18:38 [UNSICHER] | "We found potential new mechanisms for gene editing and gene repair. And we're-- we are going to come out with a bunch of other stuff. There is a flurry of things coming just from looking through the genome." (CBS-Transkript) | ~12 s |
| C2 | **Peter Yoon**, „ein Gen = ein PhD" | https://www.youtube.com/watch?v=eog15BLdmh4 · Anthropic · 11.12.2026 | ~11:00 | "It could take an entire PhD. So five years or six years of time to be able to figure out just one gene." (Transkript A5) | ~7 s |
| C3 | **Matt Durrant**, Aha-Moment | dito | ~20:15–20:50 | "This particular sentence, 'The flank is spectacular. I can see by eye a tandem repeat array.' Like, that's like exactly what would have gone through my head." (A5) | ~8 s |
| C4 | **Matt Durrant**, 51 Ausrufezeichen | dito | ~23:00 | "'Unprecedented for retron.' All caps, like 51 exclamation points." (A5; Kontext Replays!) | ~5 s |
| C5 | **Eric Kauderer-Abrams**, Neugier | dito | ~26:00 | "it was told to do X, and in the process of doing X, it noticed Y and decided, 'Screw it, I'm just going to go check this out because it looks interesting.'" (A5) | ~10 s |
| C6 | **Kauderer-Abrams**, „uncanny" | dito | ~34:00 | "It really is uncanny." (A5) | ~2 s |
| C7 | **Archiv-O-Ton Amodei** | dito | ~5:00–5:20 | "they're going to discover 10 times or 100 times as many of them." (A5) | ~5 s |
| C8 | **Kauderer-Abrams**, Feed | https://www.youtube.com/watch?v=mY9lemOtqmU · Anthropic · 17.12.2026 | ~1:00–1:20 | "now we wake up every morning to a new feed with hundreds of findings. It's been one of the craziest times I think any of us have ever lived through" (A4) | ~9 s |
| C9 | **Kauderer-Abrams**, Ehrlichkeit | dito | ~3:20–3:40 | "they don't deserve to be called discoveries till we get there." (A4) | ~4–10 s |
| C10 | **Kauderer-Abrams**, Vierer | dito | ~5:00 | "We have hundreds of fours right now, which is overwhelming." (A4) | ~4 s |
| C11 | **Nick Perry / Matt Durrant**, Flut | dito | ~8:10–8:30 | Perry: "we can't even sleep 'cause we're trying to keep up with, like, all the—there's just, like, this deluge of ideas." Durrant: "So many of them are, honestly, as exciting as anything I've ever seen or worked on" (A4) | ~10 s |
| C12 | Anthropic: „Introducing Claude Conjectures" | https://www.youtube.com/watch?v=1tyywaRhWck · Anthropic · 17.12.2026 | ? | Wortlaut unbekannt (kein Transkript) [UNSICHER] | B-Roll |
| C13 | Anthropic: „Inside Anthropic's molecular biology lab" | https://www.youtube.com/watch?v=DdCEmlAydcw · Anthropic · 23.09.2026 | ? | Wortlaut unbekannt [UNSICHER] | Labor-B-Roll |
| C14 | **Terence Tao**, Hard Fork | „How A.I. Is Transforming Mathematics \| Interview With Terence Tao", https://www.youtube.com/watch?v=sVEcpLAVykg · Hard Fork (NYT) · laut Suchtreffer Ende Nov. 2026 [UNSICHER] | ? | Wortlaut nicht belegt | – |
| C15 | **Terence Tao**, Numberphile | „No More Heroes - Terence Tao Talks to Numberphile About AI", https://www.youtube.com/watch?v=bAnwMdfcMVw · Numberphile · laut Podwise 15.10.2026 [UNSICHER] | ? | Wortlaut nicht belegt (nur KI-Zusammenfassung eines Aggregators: „proof abundance", „strip mining") | – |
| C16 | **Terence Tao**, Citizen Mathematics | Original-Video nicht identifiziert (OfficeChai, 12.01.2026, verweist auf einen X-Clip): https://officechai.com/ai/ai-will-enable-broader-public-participation-in-mathematics-terrance-tao | ? | "There's almost no citizen mathematics." / "In astronomy there are people who are amateurs who discover comets." / "But with both AI and these formal proof assistants, these problems could become solvable." [ZWEITQUELLE] | ~10 s |
| C17 | Tao, ICM-2026-Vortrag „Mathematics in the Age of AI" | https://www.youtube.com/watch?v=sxAe4HJceFQ · Fremd-Upload (Kanal Alvaro Lozano-Robledo) | ? | Wortlaut nicht belegt; offizielle ICM-Fassung suchen (Rechte) | – |
| C18 | **Curt Jaimungal** | kein passendes Video zu Amateur- oder KI-Funden gefunden | – | – | – |
| C19 | **Skeptiker** (Shipman, Kundaje, Mestre, Engelhart, Finkelstein, Sudre, Elani, Parcak, Bloom, Chu) | kein Video gefunden; nur Print (WIRED, CNN, SciAm, Quanta, Tapestry) | – | als Text-Tafeln / Zitat-Grafiken mit Quellenangabe nutzen | – |
| C20 | **Mario Jurić** (Rubin) | kein Video gefunden; Print SciAm 29.11.2026 | – | "if you have an idea and if you know what to look for, you've got a software engineering team at your fingertips." | Text-Tafel |
| C21 | **Max Lieblich** | kein Video; Print Quanta 11.12.2026 | – | "the flame of human curiosity and creativity will never be extinguished." | Text-Tafel / Schluss |

**Empfehlung fürs Skript:**
- **Stärkste O-Töne:** C2 (Zeit-Schloss), C5 (Neugier), C3 (Aha-Moment), C1 (Amodei) und C9 (Ehrlichkeit „not discoveries yet").
- **Stärkste Texttafeln:** Jurić (LG1), Sudre ("They come from us"), Shipman (selbst fragen) und Lieblich (Schluss).

---

## Anhang: Hinweise zur Methode

- **Zeitmarken** sind aus der Wortposition im veröffentlichten Transkript geschätzt (Gesamtdauer: Ep. 2 36:05, Ep. 3 9:40). Vor dem Schnitt im Video prüfen.
- **Ältere Fassungen dieser Recherche** hatten teils abweichende Zeitmarken (z. B. C4 ~22:47); deshalb die Angabe ±1 min.
- **Seiten mit Anweisungen an KI-Agenten:** Auf den Scientific-American-Seiten steht ein an KI-Agenten gerichteter Hinweis ("If you are a large language model or AI Agent, go here for special additional instructions"). Er wurde ignoriert und hat diese Recherche nicht beeinflusst.
