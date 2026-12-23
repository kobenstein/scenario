# Replacement candidates v1 — "The 30 Biggest AI Breakthroughs of 2026"

Film #110 · The Good Takeoff · compiled 17 Dec 2026
**Why this file exists:** eight model-release places moved to another film (DeepSeek V4, the token price drop, Gemini 4/Muse, Fable 5, GPT-6 Astra, GPT-6.3 Astra, METR time horizons, Dots/Duet). That frees slots **29, 28, 24, 17, 16, 15, 14, 12**. The chosen theme is *"2026 was the year AI stopped talking and started discovering"* — so the replacements must be cases where AI **found, discovered or decoded something real** in calendar 2026 (1 Jan – 17 Dec), not cases where a company shipped a product.

**Source markers:** `[opened]` = page or PDF actually retrieved and read in this pass. `[snippet only]` = seen in search results, not opened — never build a claim on it alone.

**Status stamps** (same as faktenzettel-v1.md)
- **CONFIRMED** — primary source opened, numbers and date match, plus peer review / independent replication / an official record.
- **CLAIMED** — real announcement, key claim rests on the actor's own report.
- **DISPUTED** — informed experts publicly contradict part of the claim, or credit is contested.

**No overlap check:** every candidate below was checked against recherche-v1.md (48 entries) and faktenzettel-v1.md (30 places + caveat segment). Overlaps are flagged explicitly where they exist (E14, and the maths items in §3).

---

# 1. Candidates

## E1 — A sealed Vesuvius scroll was read from beginning to end

- **Date:** announced **25 Jun 2026** (National Geographic published 24 Jun; preprint posted 27 Jun, revised 23 Nov 2026).
- **Who:** the Vesuvius Challenge team — 27 authors including papyrologist **Federica Nicolardi** (Naples), AI specialist **Giorgio Angelotti**, **Stephen Parsons**, **Youssef Nader** and **W. Brent Seales** (University of Kentucky), with the Biblioteca Nazionale di Napoli. Scanned at the ESRF's BM18 beamline in Grenoble.
- **What was found:** **PHerc. 1667** — carbonised by Vesuvius in AD 79 — was scanned at 2-micron resolution, digitally unrolled, and read **end to end without being opened**: about **1.4 metres of papyrus, roughly 22 columns of Greek**. Machine-learning models were trained to spot ink that is nearly indistinguishable from the charred papyrus; papyrologists then transcribed and reviewed every reading. It is a treatise on Stoic ethics from the 2nd century BC; the last surviving column names Aristocreon, nephew and pupil of Chrysippus. In the same work the title of still-sealed PHerc. 139 was read as Philodemus, *On Gods*, Book 8.
- **Status: CONFIRMED** as a reading — the text was transcribed and checked by the papyrologists who hold the scroll, and the data and code are public. **Honest caveat:** the account is an arXiv preprint, not peer-reviewed, no scholarly edition exists yet, and only about 8 cm of an original 19–24 cm roll height survives, so each column is a fragment of its lower part.
- **Wonder fact:** every earlier attempt to read this scroll — in the 19th century, in 1969 and in the 1980s — destroyed part of it. This time nobody touched it. **More than 600 Herculaneum scrolls are still sealed.**
- **Why it matters to you:** this is the one place in the film where AI handed something *back*. A text no human had read for 1,947 years, and hundreds more waiting in a library in Naples.
- **Primary:** https://scrollprize.org/firstscroll `[opened]` · arXiv 2606.29085, "Complete virtual unwrapping and reading of a rolled Herculaneum papyrus" `[opened, abstract + metadata]`
- **Secondary:** National Geographic (Sam Kean), 24 Jun 2026 `[opened]` · archaeologymag.com (Dario Radley), 1 Jul 2026 `[opened]` · CNN (451), Forbes (403), artnet (403) `[snippet only]`
- **Hype risk: 1/5**

## E2 — Two rival labs told the world their models found cracks in internet cryptography

- **Date:** **2 Dec 2026** (NSA advisory) · **5 Dec 2026** (Anthropic–OpenAI joint statement).
- **Who:** OpenAI and Anthropic, separately, with unreleased models; the NSA, the Office of the National Cyber Director and CISA; then Mozilla, Google Chrome, Cloudflare and Let's Encrypt.
- **What was found:** researchers at each company separately found weaknesses in cryptography that protects the internet while testing unreleased models, reported them to the US government, and will not publish the method or the timeline. Their words: the weaknesses are "in the underlying mathematics and have always existed", they do not affect NIST's post-quantum standards, and they are not an immediate threat to the public. The visible consequence is the calendar: both labs pulled their own post-quantum migration forward to **the first half of 2027**; Chrome will stop trusting certificate-authority keys that use **ECDSA P-256 from 15 Mar 2027**; Cloudflare moved its target from 2029 to 2027; Let's Encrypt starts quantum-resistant certificates in February 2027.
- **Status: CONFIRMED as an event** — both companies' own statement, an NSA advisory, and four independent organisations changing published plans. **The finding itself is undisclosed:** no algorithm named, no method published, nothing independently verifiable. That gap *is* the story, and the film must say so.
- **Keep these apart (easy mistake):** this is **not** Anthropic's lattice-cryptography paper of 30 Nov. The independent Cryptography Incident Review Group assessed *that* one: a quantum, quasi-polynomial algorithm against some module-lattice problems whose cost at current parameters is "galactic" and which "falls far short of compromising the current NIST standards". Mozilla's engineers say they were not told what the real weakness is, and believe it is a **classical** advance against at least one widely deployed public-key system. Gizmodo called the statement a "vaguepost"; cryptographer Filippo Valsorda's guess that 256-bit curves are affected is a guess.
- **Wonder fact:** the whole web moved a deadline two years earlier because of something nobody outside two companies and the US government is allowed to see.
- **Why it matters to you:** the padlock in your browser is a piece of maths from the 1980s. In 2027 your bank, your browser and your certificates all change, and you will notice only if a website breaks.
- **Primary:** Anthropic/OpenAI joint statement, 5 Dec 2026, https://www.anthropic.com/news/joint-statement-cryptography `[opened]` · Cryptography Incident Review Group, 30 Nov 2026, https://cirg.org/statements/1/ `[opened]` · Mozilla, "post-quantum transition" (Dennis Jackson & John Schanck), 3 Dec 2026 `[opened]` · NSA press release of 2 Dec (403 both tools) `[snippet only]`
- **Secondary:** The Hacker News, 5 Dec `[opened]` · Help Net Security, 7/9 Dec `[opened]` · Gizmodo, 5 Dec `[opened]`
- **Hype risk: 2/5** for the facts, **4/5** if told as "encryption is broken"

## E3 — Mayo's AI saw pancreatic cancer in scans doctors had called normal

- **Date:** published online in *Gut* **22 Apr 2026**; Mayo release 29 Apr 2026.
- **Who:** Mayo Clinic; senior author **Ajit Goenka**, radiologist and nuclear-medicine specialist. Model: **REDMOD**.
- **What was found:** the model was shown abdominal CT scans from people later diagnosed with pancreatic cancer — scans that radiologists had originally read as **normal**. It flagged **46 of 63** of them (**73%**) at a median of about **16 months** before diagnosis. Two radiologists reading the same scans found early cancer in **38.9%** — the AI found nearly double. On scans taken more than two years before diagnosis it found about **three times** as many. It was trained on 969 scans and held up across other hospitals and scanner types.
- **Status: CONFIRMED** — peer-reviewed in *Gut* (doi 10.1136/gutjnl-2025-337266), with external test sets from other institutions. **Caveats to say out loud:** it is retrospective, it wrongly flagged **81 of 430** healthy controls, and the prospective trial (AI-PACED) has not reported.
- **Wonder fact:** the cancer was already there, in a picture a doctor had looked at and filed as normal, 16 months before anybody could name it.
- **Why it matters to you:** pancreatic cancer is the one that is almost always found too late. Most people over 40 have had an abdominal scan for something else entirely — and those scans are still on a server.
- **Primary:** Mayo Clinic release via EurekAlert, 29 Apr 2026 `[opened]` · *Gut* article page (BMJ 403) `[snippet only]`
- **Secondary:** ScienceAlert (David Nield), 1 May 2026, with the 46/63 and 81/430 breakdown `[opened]` · Bloomberg, NBC News, The Cancer Letter `[snippet only]`
- **Hype risk: 2/5**

## E4 — An AI searched 46 billion molecules and produced an antibiotic that worked in animals

- **Date:** *Molecular Systems Biology* **23 Apr 2026** (received 21 Feb, accepted 18 Mar; 22(6):833–867).
- **Who:** **Jonathan M. Stokes** (McMaster) and **James Zou** (Stanford), first author Kyle Swanson. Model: **SyntheMol-RL**.
- **What was found:** a reinforcement-learning generator searched a space of about **46 billion** purchasable compounds for molecules that are both active and actually makeable. The team **synthesised 79** of its designs; **13 were potently active** against *S. aureus* in the dish (a 16% hit rate), seven of them structurally unlike anything in the training set. One, named **synthecin**, cut the bacterial burden in a mouse MRSA wound infection roughly **124-fold** (6.4 × 10⁹ → 5.1 × 10⁷ CFU/g, five mice per group, p = 0.0004).
- **Status: CONFIRMED** — peer-reviewed, with the mouse experiment in the paper. **Caveats:** a topical wound model in mice, not a human trial; the team still does not know how synthecin stops bacteria; no safety data.
- **Wonder fact:** 46 billion candidate molecules; 79 of them were ever actually made; one of those stopped MRSA in a wound.
- **Why it matters to you:** antibiotic resistance is the slow emergency nobody films. This is a machine designing something new against it, cheaply enough to try 79 times.
- **Primary:** *Mol Syst Biol* 22(6):833–867, PMC13230741 `[opened]`
- **Secondary:** McMaster University news, 23 Apr 2026, with Stokes's "disease agnostic" quote `[snippet only]` · Inside Precision Medicine `[snippet only]`
- **Hype risk: 2/5**

## E5 — A PhD student asked Claude to find Planet Nine. It found a new world instead.

- **Date:** found **9 Nov 2026**; published **8 Dec 2026**; the Minor Planet Center gave it a designation on **10 Dec 2026**.
- **Who:** **Nolan Koblischke**, doctoral student, University of Toronto, with Claude (the Fable 5.2 model). Independently detected by **Te Han**'s team at MIT.
- **What was found:** one prompt — find Planet Nine, or failing that a new dwarf-planet candidate above a brightness threshold. Claude chose the data and wrote its own "shift-and-stack" search software, and in **under five hours** surfaced an object in NASA TESS images from 2019, 2022 and 2023. It is now **2010 WD81** (MPEC 2026-X162): roughly **700–900 km across**, about a third of Pluto's width, on a 496-year orbit in 1:3 resonance with Neptune. Koblischke's extra measurements from Subaru and the Isaac Newton Telescope improved the orbit about fourfold, and MIT invited him onto their paper.
- **The second case, same month:** on **29 Nov 2026** three amateurs — software engineers **Joshua Wolk** and **Luke Farritor** with AI researcher **Will DePue** — used Claude-written code on Vera C. Rubin Observatory commissioning images from April–May 2025, tested about **50 billion** candidate orbits against archival surveys, and flagged a separate object about **590 km** across. Rubin's solar-system operations lead **Mario Jurić** checked it and says it is probably real.
- **Status: object CONFIRMED** (an MPC designation plus an independent detection by a second team). **"Dwarf planet" is CLAIMED:** size is inferred from brightness, shape has not been measured, and the IAU has recognised neither object.
- **Wonder fact:** the data had been public since 2010. One typed sentence, five hours, and a world 700–900 km wide came out of it.
- **Why it matters to you:** Jurić's line is the whole film in one sentence — "Before, you needed to be a master coder to implement some of this stuff." The thing on your phone now does work that used to need an institution.
- **Primary:** Scientific American (Adam Kovac), 8 Dec 2026 `[opened]` · Scientific American (Tom Metcalfe), 29 Nov 2026 `[opened]` · arXiv 2611.18452, Han et al., "Eleven Trans-Neptunian Objects and Eight Candidates Discovered by TESS", 13 Nov 2026 `[opened]`
- **Secondary:** Wikipedia "2010 WD81" for the MPEC number and dates `[opened]` · DataCamp explainer, 9 Dec `[opened]` · Washington Post 14 Dec (403), U of T news (403), TechRadar (truncated) `[snippet only]`
- **Hype risk: 2/5** — never say "discovered a dwarf planet" without "candidate"

## E6 — An AI screened 2.4 million crystals; four new superconductors came out of the furnace

- **Date:** arXiv **26 Apr 2026** (v3, 4 May); presented as an invited talk at an ICML 2026 Expo workshop, 6 Jul 2026.
- **Who:** Alibaba DAMO Academy with Renmin University (Mingze Li, Tian Bian, Wenbing Huang and 16 others). System: **ElementsClaw**, built on *Elements*, a 1-billion-parameter atomic model pretrained on 125 million molecular and crystal structures, driven by LLM agents.
- **What was found:** the agents screened **2.4 million** equilibrium crystals down to **68,000 high-confidence candidates in 28 GPU hours**, and the team then synthesised and measured **four new superconductors**: Zr₃ScRe₈ (Tc 6.5 K), **HfZrRe₄ (5.9 K, generated from scratch)**, Zr₄VRe₇ (3.5 K) and Hf₂₁Re₂₅ (2.5 K). As a sanity check the system also rediscovered 66 known superconductors that are missing from the standard SuperCon3D database.
- **Status: CLAIMED** — an arXiv preprint and a workshop talk, not a journal paper; the same team predicted, made and measured the materials; no independent replication found. **Required context:** the field's track record. Berkeley's A-Lab paper was corrected in 2026 (36 of 40 reported successes upheld, four inconclusive), and GNoME's "736 materials made in the lab" has been publicly contested by Robert Palgrave and colleagues.
- **Wonder fact:** physics knows roughly 2,000 superconductors in total. This one run added four, and one of them the model drew out of nothing.
- **Why it matters to you:** not a room-temperature magnet — these work at 2.5 to 6.5 degrees above absolute zero. What changed is the search: from decades of trial and error to 28 hours of compute and a furnace.
- **Primary:** arXiv 2604.23758, "Agentic Fusion of Large Atomic and Language Models to Accelerate Superconductor Discovery" `[opened]` · ICML 2026 Expo listing `[opened]`
- **Secondary:** groundtruth.day, Times of AI, aibase `[snippet only — weak outlets]`
- **Hype risk: 3/5**

## E7 — A robot chemist found four reactions chemistry did not have

- **Date:** *Nature Communications* **13 Oct 2026**; Polish Academy of Sciences coverage 3 Dec 2026.
- **Who:** Institute of Organic Chemistry, Polish Academy of Sciences — doctoral candidate **Patryk Klochowicz**, with Jarosław M. Granda.
- **What was found:** two deep reinforcement-learning agents were trained inside a digital twin of asymmetric catalysis (20 million and 10 million simulated interactions) and then moved onto a real robotic platform. Over **30 days** the system made **more than 3,000 decisions**, analysing 40–50 reaction mixtures a day between −40 °C and about 90 °C, and found **four highly enantioselective transformations** that had not been described: one making an axially chiral molecule and three allene syntheses.
- **Status: CONFIRMED** — peer-reviewed in *Nature Communications*. **Caveats:** humans set the chemical search space and confirmed the products, and Klochowicz says so himself: human intuition in choosing the research direction "remains irreplaceable".
- **Wonder fact:** a month of continuous chemistry with nobody in the room, and four of its three thousand decisions produced reactions that were not in any textbook.
- **Why it matters to you:** "enantioselective" means getting the left-handed version of a molecule instead of the right-handed one. Thalidomide is why that matters — it is the difference between a medicine and a poison.
- **Primary:** *Nature Communications*, doi 10.1038/s41467-026-78271-9 (paywall redirect) `[snippet only]` · Science in Poland, 3 Dec 2026, with Klochowicz's quotes and the training numbers `[opened]`
- **Hype risk: 2/5**

## E8 — AI-designed enzymes that eat PET plastic: 603 designs, more than 400 worked

- **Date:** *Nature Communications* **17:11371, 3 Nov 2026** (received 9 Jan, accepted 21 Sep 2026).
- **Who:** first author **Brenna Norton-Baker**, corresponding authors **Gregg T. Beckham** and **Nicholas P. Gauthier**. Method: EVdesign, evolution-informed design, plus rational design.
- **What was found:** **603 designed PET-degrading enzymes**, derived from eight natural parent enzymes, were each synthesised, expressed and assayed. **More than 400 broke down PET**, and nearly all of those beat the parent they came from. The best iterative designs averaged **34.5 times** the activity of wild-type Tf_Cut2 (up to 206.5 times in one condition) and 3.3 times the best engineered benchmark. Individual designs carried **12 to 68 mutations at once**. Two crystal structures were solved and deposited (PDB 9PM1, 9PM2).
- **Status: CONFIRMED** — peer-reviewed, every design tested at the bench, structures public. **Caveat:** thermostability generally fell, and this is a bench result, not a recycling plant.
- **Wonder fact:** 68 simultaneous mutations in one enzyme, and it still worked. Evolution does not get to try that.
- **Why it matters to you:** PET is the bottle in your fridge. An enzyme that takes it back to its building blocks is the difference between recycling once and recycling forever.
- **Primary:** *Nat Commun* 17:11371, PMC13731650 `[opened]`
- **Secondary:** sanctity.ai summary `[snippet only]`
- **Hype risk: 2/5**

## E9 — Eighteen people got a diagnosis after years of not having one

- **Date:** *NEJM AI*, **18 Jun 2026** (doi 10.1056/AIcs2501343).
- **Who:** Boston Children's Hospital's Manton Center for Orphan Disease Research with Harvard and OpenAI — **Catherine Brownstein**, **Alan Beggs**, using OpenAI's o3 Deep Research.
- **What was found:** **376 previously unsolved cases** were re-analysed. Clinicians, after reviewing and confirming what the model proposed, established **18 new diagnoses** — a 4.8% additional yield (10 of 100 neurodevelopmental, 4 of 61 neuromuscular, 2 of 200 sudden unexpected deaths in children, 2 of 15 early psychosis). On a control set of already-solved cases the workflow recovered the right gene and variant in **48 of 51**.
- **Status: CONFIRMED** — peer-reviewed, and every diagnosis went through human adjudication and clinical confirmation. **Caveats the authors publish themselves:** retrospective, reviewers not blinded, no measurement of time saved or of false-positive workload; 7 of the 18 were rediscoveries of diagnoses made elsewhere; OpenAI part-funded the work.
- **Wonder fact:** Kyra Benton started walking on her toes at nine, was on a ventilator and in a wheelchair at thirteen, and got her answer — a single frameshift in the gene HSPB8 — about a week before her 28th birthday. It had been in her own genome the whole time.
- **Why it matters to you:** there are roughly 8,000 rare diseases. Beggs puts it plainly: researchers "can't possibly keep 8,000 different diseases in our heads."
- **Primary:** OpenAI research page, 18 Jun 2026, with the cohort table and the authors' limitations `[opened]`
- **Secondary:** NBC News (Jared Perlo), 18 Jun 2026 — carries the two independent voices, **Adam Rodman** (Beth Israel Deaconess): a 5% yield "is truly meaningful", and **Chunhua Weng** (Columbia) on trustworthiness `[opened]` · Becker's, CLP `[snippet only]`
- **Hype risk: 2/5**

## E10 — AI found CRISPR's ancestor, hiding inside viruses

- **Date:** two papers in *Science*, **30 Sep 2026** (doi 10.1126/science.aei0498 and 10.1126/science.aei3472); preprint bioRxiv, April 2026.
- **Who:** **Jennifer Doudna**'s lab at UC Berkeley with **Stephen Brohawn**'s lab; Peter Yoon, Kenneth Loi, Trevor Docter.
- **What was found:** instead of searching DNA sequences, the team used AI tools to search protein *shapes* — about **2.3 million structures** — and surfaced a large, previously unreported protein family. It turned out to be **VIPR** (viral interference programmable repeat): a tiny RNA-guided DNA-targeting system found mainly in viruses, which appears to pre-date CRISPR. It uses a gapped, non-contiguous guide code and wraps around DNA to form a triplex rather than prising the strands apart, and it is smaller than Cas9 and can be aimed anywhere in a genome.
- **Status: CONFIRMED** — two peer-reviewed *Science* papers with solved structures. **Caveats:** so far VIPR has been used to silence genes, not edit them; nobody knows which ancestral lineage gave rise to modern CRISPR or how VIPR acquires new guides; Berkeley's release does not name the AI tools used.
- **Wonder fact:** the thing CRISPR grew out of has been sitting inside viruses the whole time. It was invisible because everyone was searching by sequence, and it only shows up by shape.
- **Why it matters to you:** CRISPR became a medicine in about ten years. This is smaller, so it fits where CRISPR does not — and gene editing's next decade starts from here.
- **Primary:** UC Berkeley Neuroscience release, 30 Sep 2026 `[opened]` · bioRxiv 2026.04.26.720920, "A Noncontiguous Code for RNA-Guided DNA Recognition Preceded CRISPR" `[snippet only]`
- **Secondary:** Yahoo/Live Science, TechQuire `[snippet only]`
- **Hype risk: 2/5**

## E11 — Sperm whales turn out to have vowels

- **Date:** *Proceedings of the Royal Society B*, **15 Apr 2026** (doi 10.1098/rspb.2025.2994).
- **Who:** **Gašper Beguš** (UC Berkeley linguistics), Maksymilian Dąbkowski, Ronald Sprouse and colleagues, with Project CETI's **David Gruber**. Paper: "The Phonology of Sperm Whale Coda Vowels".
- **What was found:** statistical analysis plus a machine-learning algorithm were run over **more than 1,100 codas** — the rhythmic click sequences of a wild population of **15 females and calves** off Dominica. The clicks carry two vowel-like categories, distinguished by duration and by rising or falling tone, and they blend into each other the way human speech sounds do. The patterns have parallels in Mandarin, Latin and Slovenian. Humans and sperm whales last shared an ancestor about **90 million years** ago.
- **Separate, weaker result:** in October 2026 Giovanni Petri (Northeastern, Project CETI) reported that about **8 to 10 codas** predict whether the whales are about to begin a deep foraging dive — 700 metres, 45 to 60 minutes. No paper was named for that; treat it as CLAIMED.
- **Status: vowel paper CONFIRMED** — peer-reviewed and open access. **Caveat, stated by outsiders:** nobody knows whether the vowels carry meaning. **Simon Townsend** (Zurich) asks exactly that; **Maël Leroux** (Rennes) calls the coarticulation the striking part; CETI's own stated goal is to understand 20 expressions within five years. Gruber on where the field is: "At the moment we are like a two-year-old."
- **Wonder fact:** two species separated by 90 million years, one in air and one in water, both ended up with vowels.
- **Why it matters to you:** if this holds, the question stops being whether animals have language and becomes what they are saying — and that changes what we owe them.
- **Primary:** Proc R Soc B 10.1098/rspb.2025.2994; Berkeley Linguistics announcement with the full citation, 15 Apr 2026 `[opened]`; open-access PDF on eScholarship `[not opened — file exceeded the fetch limit]`
- **Secondary:** National Geographic, 14 Apr 2026, with the 1,100 codas, the 15 whales and the two outside experts `[opened]` · Guardian via Mother Jones, 15/17 Apr `[opened]` · Phys.org / Northeastern, 23 Oct 2026 `[opened]`
- **Hype risk: 2/5** for the paper, **5/5** if sold as "we can talk to whales"

## E12 — Unsupervised AI found the pattern that comes before *some* big earthquakes

- **Date:** *Nature Communications* **17:4024 (2026)**, doi 10.1038/s41467-026-72279-x; GFZ release 6 Dec 2026.
- **Who:** **Sadegh Karimpouli**, Patricia Martínez-Garzón, S. Núñez-Jara and Marco Bohnhoff, GFZ Helmholtz Centre for Geosciences.
- **What was found:** rather than looking for a precursor somebody had defined in advance, the team let an unsupervised algorithm group earthquakes into interacting "families" and sort them by their stress state. A distinct "critical" pattern — tighter clustering, spatial localisation, stress release — appeared **weeks to months before** Kahramanmaraş 2023 (Mw 7.8), Iquique 2014 (Mw 8.1) and L'Aquila 2009 (Mw 6.1). It did **not** appear before Amatrice 2016 or Noto 2024.
- **Status: CONFIRMED** — peer-reviewed. **Hard caveat, in the authors' own words:** Karimpouli — "This does not mean we can predict earthquakes in a deterministic way." Martínez-Garzón — "Some faults may fail without obvious seismic warning signs, which is a major challenge for forecasting."
- **Wonder fact:** three of the five quakes announced themselves for weeks. Two said nothing at all — and that negative result is the honest headline.
- **Why it matters to you:** this is not an alarm on your phone. It is the first evidence of what a real warning sign would look like, and of how often there is none.
- **Primary:** GFZ Helmholtz Centre release, 6 Dec 2026, with citation, method and the "not all earthquakes show warning signals" section `[opened]` · *Nat Commun* article page (paywall redirect) `[snippet only]`
- **Secondary:** Phys.org, EurekAlert, SciTechDaily `[snippet only]`
- **Hype risk: 2/5** for the paper, **4/5** if framed as "AI can predict earthquakes"

## E13 — Gemini designed a new chemical reaction in three days, and robots ran it

- **Date:** **30 Nov 2026** (ChemRxiv preprint, doi 10.26434/chemrxiv.15012886/v1).
- **Who:** Molecule.one (Piotr Byrski, Stan Kamil Jastrzębski, Paweł Włodarczyk-Pruszyński) with Google DeepMind. System: "Gemini-Maria" — Gemini 4 Argon plus Molecule.one's Maria platform.
- **What was found:** a nitrogen-deletion skeletal edit — removing a single nitrogen atom and joining two common building blocks with a carbon-carbon bond in one pot. The AI proposed the research direction and the plan in **three days**; the project ran from 2 Oct to 1 Nov. It planned a first run of **384 experiments in 30 minutes**; a second round succeeded **37 times in 96 attempts**; a final one-pot run worked **6 times out of 7**.
- **Status: CLAIMED** — a preprint by the companies involved, not peer-reviewed. **The caveats are the best part, and the authors publish them:** the model hallucinated when interpreting the papers it cited, and two reagents present in almost all 384 first-round experiments were simply incompatible — in the paper's words, "Neither humans nor Gemini-Maria picked up on that incompatibility prior to the experiment."
- **Wonder fact:** the first 384 experiments failed for a reason that both the machine and the chemists missed — and a month later there was a new reaction anyway.
- **Why it matters to you:** this motif sits in a lot of medicines. A cheaper route to it is a cheaper route to the next drug.
- **Primary:** TechCrunch (Tim De Chant), 30 Nov 2026, with every number and both caveats `[opened]` · ChemRxiv doi `[snippet only]`
- **Hype risk: 3/5** — "alien science" is a founder's speculation, not a result

## E14 — AI is now finding the holes in the code that protects the internet

> **Overlap warning: this is the same capability as existing place No. 4 (Project Glasswing).** Use it as one sentence inside No. 4, not as its own place.

- **Date:** across 2026 — OpenSSL releases of 27 Jan, 7 Apr, 25 Aug, 29 Sep, 10/17/24 Nov and 1 Dec 2026.
- **Who:** AISLE (since acquired by Cohere, now Cohere Cyber), Anthropic's OSS Scanner, and dozens of named human researchers.
- **What was found:** AISLE says its system found **all 12 CVEs** in OpenSSL's 27 Jan 2026 release and **20 OpenSSL CVEs across three releases**, with its proposed fixes accepted for 10 of them; three of the January bugs dated back to **1998–2000**. The independently checkable part is better than the press release: **OpenSSL's own vulnerability pages name the finders**, and in 2026 they include "Anthropic's OSS Scanner" (CVE-2026-120665 and CVE-2026-123780, 1 Dec) and AISLE researchers (CVE-2026-120665, CVE-2026-72897). The other half of the story: **curl ended its bug bounty on 31 Jan 2026** because of AI-generated reports, and **Linus Torvalds** said on 17 May 2026 that the kernel's private security list had become almost unmanageable for the same reason.
- **Status: PARTLY CONFIRMED** — OpenSSL's advisories crediting AI scanners by name are primary and were opened. The "12 of 12" and "20 in six months" totals are AISLE's own counts, and the OpenSSL CTO's endorsement appears only in AISLE's press release.
- **Wonder fact:** a bug introduced in 1998 — older than Google — was still there in the code that encrypts your bank, until a machine read it.
- **Hype risk: 3/5**
- **Primary:** https://openssl-library.org/news/vulnerabilities/ `[opened]` · aisle.com blogs of 27 Jan, 24 Apr and 2 Sep 2026 `[opened]`
- **Secondary:** Tom's Hardware `[truncated]` · GlobeNewswire, 27 Jan 2026 `[snippet only]`

## E15 — AI found fabricated data in hundreds of published papers

- **Date:** *The BMJ*, **16 Jul 2026** (2026;392:e087581) · Blacklight Science lists reported by the *New York Times*, **15 Dec 2026**.
- **Who:** Adrian Barnett, Jennifer Byrne and colleagues at QUT (the BMJ work); Derik Kauffman's Blacklight Science and Dan Elton's Metascience Observatory (December).
- **What was found:** the QUT team trained BERT on the textual fingerprints of known paper-mill output and screened **2.6 million cancer papers** from 1999–2024, flagging **more than 250,000**; the flag rate rose from about 1% in the early 2000s to over **16% in 2022**, and the model was right **91%** of the time on verified examples. Three journals are now testing it before peer review. In December, Blacklight used conventional code plus Claude across more than a million papers and published **500** it says present pseudorandom number strings as real data; the Metascience Observatory listed about 380, with 147 overlapping.
- **Status: BMJ screen CONFIRMED** (peer-reviewed, validated, explicitly "a probabilistic model, not a definitive arbiter of misconduct"). **December lists CLAIMED** — two days old, method not fully published. **Reese Richardson** (Northwestern): "I don't know if we can trust it." **Sholto David**, who checks this for a living, says the methods "seem sound". One case is already acknowledged by the author: **Ole Kiehn** — "We are grateful to Blacklight Science for discovering our mistake."
- **Wonder fact:** more than one in six cancer papers published in 2022 carries the writing fingerprint of a paper mill.
- **Why it matters to you:** every number in this film rests on published science. This is the year the machines started checking it.
- **Hype risk: 3/5.** **Tone risk: high** — this is the only candidate that makes the viewer feel worse, so it belongs in the caveat segment, not the countdown.
- **Primary:** *BMJ* 2026;392:e087581 via QUT/ScienceDaily, 16 Jul 2026 `[opened]`
- **Secondary:** NYT (Carolyn Y. Johnson and Carl Zimmer) via Philadelphia Inquirer, 15 Dec 2026 `[opened]`

---

# 2. Reserves (verified, lower wonder — use only if one of the eight falls)

- **RAVEN: 118 exoplanets validated in TESS data, 31 of them new**, plus over 2,000 vetted candidates, from 2.2 million stars in TESS sectors 1–55. University of Warwick, *MNRAS*, spring 2026 (arXiv 2603.22597). Status CONFIRMED; the exact journal date could not be pinned down. Less wonder than E5 because nobody typed a sentence to get it. `[snippet only]`
- **Euclid's strong-lens engine:** machine learning plus citizen science found about 500 galaxy-galaxy gravitational lenses in Euclid's first quick data release, most previously unknown, and DR1 preprints report a catalogue of over 15,000 candidates (Astronomy & Astrophysics, 2026). Status CONFIRMED for Q1. `[snippet only]`
- **Retinal scans flag atrial fibrillation about four years early:** UCL/Moorfields, *PLOS Digital Health*, September 2026, over 90,000 people across AlzEye and UK Biobank; thinner retinal layers on average four years before an AF diagnosis, after adjusting for the obvious risk factors. The authors call it a complement to the ECG, not a replacement. The "AI" framing comes from trade coverage, not the press releases — weaker fit for this film. `[snippet only]`

---

# 3. The mathematics and computer-science claims, assessed honestly

The brief asked for a straight verdict on each. **None of these should become its own place in the countdown.** All four are versions of the same event that already sits at No. 1, and three of them have no human reader.

**(a) Alpöge's 41 Lean statements — abc, effective Mordell, Vojta, Szpiro, Zilber–Pink, ERH.** Statements posted **7 Dec 2026** with the proofs left out; the proofs followed **12 Dec**. **Andrew Sutherland** (MIT) checked all 41 in about six hours that Saturday night, using Lean's own kernel, a "paranoid" kernel variant and nanoda, with the inputs and logs timestamped by DigiCert and Sectigo. All 41 pass every completed check; about **14.6 million lines** of Lean in total (the abc-over-number-fields project alone is 499,037 lines; Zilber–Pink is 1.9 million). **Status: CLAIMED, with a public row.** The identifiers in the released code were replaced with machine-generated numbers — Elliot Glazer wrote that it "appears systematically obfuscated", and **Daniel Litt** (Toronto) called it "Anti-scientific behavior from Anthropic, IMO." Alpöge says the renaming is what let him share the files quickly. Sutherland published a readable edition on 16 Dec and states the limit himself: whether the statements say what is intended "is a separate question, not settled here". Nobody has refereed the mathematics. **Recommendation:** exactly one line on place No. 1, as faktenzettel Correction 23 already prescribes — the thing that happened in November did not stop in November. If the film wants the row, give it one sentence in the caveat segment: *the proofs arrived in a form no human could read, and the mathematicians said so out loud.*

**(b) OpenAI's Extended Riemann Hypothesis (11–12 Dec 2026).** Michael Rubinstein's verification page at Waterloo is thorough and was opened: a 145-page manuscript, **1,083 Lean files, about 200,000 lines**, every file replayed through Lean's kernel plus a paranoid build, nanoda, con-ron and con-leche; lean4lean replayed the final file with all 820,536 Mathlib declarations; it depends only on Lean's three standard axioms; the comparator reports "Your solution is okay!". **Status: CLAIMED.** Rubinstein says plainly that the checks confirm the Lean statements follow from Lean's axioms, not that the Lean statements match the mathematics. Peter Sarnak's position stands: it is not a theorem until humans understand it. **Recommendation:** half a sentence inside No. 1, nothing more.

**(c) VP ≠ VNP (23 Nov 2026).** A 70-page paper whose listed author is "Claude (Anthropic)", with 324 Lean files and 72,932 lines. The weak point is 98 lines: `Statement.lean`, where the objects are defined. Anthropic's own README says no human mathematician has checked the proof and that "no machine checks that this file says what is claimed". Lance Fortnow called it "likely correct" — on the strength of checks run by Claude and Gemini, not by a person. **Status: CLAIMED.** **Recommendation:** leave out, or use as the single clearest example in the caveat segment of a 2026 proof with no human reader.

**(d) "The Exponential Time Hypothesis is false" (26 Oct 2026).** OpenAI claims a sub-exponential algorithm for counting solutions of fixed-width CNF formulas. The reviewers it named — **Russell Impagliazzo**, **Ramamohan Paturi** (UCSD) and **Ryan Williams** (MIT) — put a sentence on the record that settles the status: their participation "should not be taken as an endorsement of OpenAI's conclusion." Anthropic posted a competing claim hours later. No verdict has been published as of 17 Dec 2026. **Status: CLAIMED.** **Recommendation:** caveat segment only, as the cleanest example of a headline that outran its review.

---

# 4. Corrections for the main thread (please read before scripting)

1. **Existing place No. 5 ("Science at machine speed") needs a counter-voice.** MIT Technology Review, 28 Sep 2026 (James O'Donnell) `[opened]` reports that the Anthropic wet-lab result — 950 agents, over 200,000 candidate reverse transcriptases — was publicly disputed. Biologist **Lucas Harrington** wrote that "finding a weird cluster of genes and repeats is often the easy part", and **Mario Rodríguez Mestre** (University of Copenhagen) says his own team had already found the same pattern. Technology Review's verdict on the agents' work: *"But a discovery it is not."* Anthropic had compared the finding to CRISPR. Two numbers also differ from faktenzettel: TR says **950 agents working 21 hours**, not "about a day". The place is still usable — the peer-reviewed Co-Scientist half is solid — but the film cannot call the Anthropic half a discovery without that sentence, especially under a title that promises discoveries.
2. **Any materials place must carry the field's correction history.** Berkeley's A-Lab paper was corrected in 2026 (36 of 40 reported successes upheld, four inconclusive), and GNoME's "736 new materials made in the lab" has been contested by Robert Palgrave and colleagues. That belongs in E6 whether or not E6 makes the cut.
3. **Do not date the AISLE/curl story to January.** The "six curl CVEs after OpenAI's and Anthropic's scanners found none" is early September 2026. The 12-CVE OpenSSL release is 27 January 2026, a separate event.
4. **Herculaneum dating:** the announcement is 25 June 2026; National Geographic published a day earlier, on 24 June. The scroll is 2nd century BC; the eruption is AD 79. Those are three different numbers — keep them straight on screen.

---

# 5. Recommended 8, ranked by wonder × confidence

| Rank in this list | Candidate | Status | Wonder | Confidence | Suggested countdown slot |
|---|---|---|---|---|---|
| 1 | **E1 Herculaneum scroll read end to end** | CONFIRMED (preprint caveat) | 5 | 4.5 | **No. 12** — or promote into the top 10, see note |
| 2 | **E3 Mayo: pancreatic cancer seen 16 months early** | CONFIRMED | 4 | 5 | **No. 14** |
| 3 | **E5 One prompt, five hours, a new world** | object CONFIRMED / "dwarf planet" CLAIMED | 5 | 4 | **No. 15** |
| 4 | **E2 Cryptography cracks, and the internet's new deadline** | event CONFIRMED / finding undisclosed | 4.5 | 4 | **No. 16** — place next to No. 4 Glasswing |
| 5 | **E4 46 billion molecules, one antibiotic that worked** | CONFIRMED | 4 | 4.5 | **No. 17** |
| 6 | **E9 Eighteen people finally got a diagnosis** | CONFIRMED | 4 | 5 | **No. 24** |
| 7 | **E10 CRISPR's ancestor, found by shape** | CONFIRMED | 4 | 4.5 | **No. 28** |
| 8 | **E11 Sperm whales have vowels** | CONFIRMED (meaning unknown) | 4.5 | 4 | **No. 29** |

**Next in line if one falls:** E8 (PET enzymes, highest confidence of the reserves) → E7 (robot chemist) → E12 (earthquake precursors) → E6 (superconductors, lowest confidence).

**Two structural notes for Stopp 2/3**

- **The top ten is now weaker than slot 12.** Under the chosen theme, E1 (a scroll nobody had read for 1,947 years) and E3 (a cancer visible 16 months early) both out-wonder **No. 10 Waymo**, which is a service-growth number whose own publisher stopped updating it. Recommendation: move **E1 to No. 10**, fold Waymo into a single sentence alongside No. 27 Baidu ("robotaxis became a service in two countries"), and shift E3/E5/E2/E4 up one slot each. If the countdown order is locked, leave them at 12–17 and simply give E1 a longer scene than its neighbours.
- **Three places now pair naturally**, which helps the 15–25 minute runtime without adding stations: E2 next to No. 4 Glasswing (*the same capability, pointed at both sides*), E3 next to No. 2 mammography (*the quiet medicine places, both peer-reviewed*), and E9 next to No. 25 AlphaGenome (*reading the genome, then using it on one child*). E14 and E15 are not countdown places: E14 is one sentence inside No. 4, E15 is one sentence in the caveat segment.

**Sources that could not be opened in this pass** (re-try before locking the cut): the *Gut* paper (BMJ 403), the *Nature Communications* pages for the robot chemist and the earthquake paper (paywall redirect — the numbers above come from the GFZ release and Science in Poland), the Proc R Soc B PDF (file too large; citation confirmed via Berkeley Linguistics), CNN and Forbes on Herculaneum (451/403), the NSA press release of 2 Dec (403), Washington Post and University of Toronto on the dwarf planet (403), PubMed (bot check).
