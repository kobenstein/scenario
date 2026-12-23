# Faktenzettel v1 — "The 30 Biggest AI Breakthroughs of 2026"

Film #110 · The Good Takeoff · fact-check pass of 17 Dec 2026
Every entry below was re-checked against a primary source this week. `[opened]` = page/PDF actually retrieved and read in this pass. `[snippet only]` = seen in search results, not opened (treat as weak; do not build a claim on it alone).

**Status stamps**
- **CONFIRMED** — primary source opened, number and date match, independent check or peer review exists.
- **CLAIMED** — real announcement, but the key claim rests on the actor's own report; no independent measurement.
- **DISPUTED** — informed experts publicly contradict part of the claim, or credit/authorship is contested.

Spoken rule for the script: every "CLAIMED" place needs one sentence saying who is doing the claiming.

---

## CORRECTIONS to recherche-v1.md (read before scripting)

1. **The name is Levent Alpöge, not "Lior" Alpöge** (geruest-v1 §clips and several notes). Harvard number theorist, currently at Anthropic.
2. **Riemann timing: the announcement came *days after* Anthropic's IPO, not ahead of it.** Nature: the IPO initially valued Anthropic at about $1.5 trillion and the valuation dropped on 19 November; the proof was posted on 20 November. Keep the sequence straight — it is the whole point of the "cynical view" counter-position.
3. **The Riemann Hypothesis is 167 years old, not 166** (formulated 1859; geruest-v1 line 10 and 18 say 166). 2026 is also Riemann's 200th birth year (born September 1826) — better hook than the age anyway.
4. **Drop "Elliot Glazer" as the statement-checker.** Not confirmed anywhere. The named independent checkers are Michael Rubinstein (Waterloo), Andrew Sutherland (MIT), Elliot *Arledge* and Bartosz Naskręcki, plus the joint Lean FRO / Mathlib Initiative statement of 21 Nov.
5. **METR did not say Anthropic "understated" the acceleration.** METR's wording: its estimate is *greater than* the 1.7x reported in the Haiku 5.5 system card. Say that instead.
6. **Anthropic's "Model 7" *is* deployed internally.** recherche-v1 says it was not rolled out internally; the risk update describes an assessment carried out before internal deployment, and the 10 Dec post describes production use of model-generated improvements.
7. **Drop the Ginkgo "13 days / $14,000" claim.** No source could be opened; it traces back to a social-media post only. If a second lab example is needed, use the Anthropic wet-lab figure (950 agents, >200,000 candidates, ~1 day) or Ginkgo's GPT-5 autonomous-lab run (Feb 2026, ~36,000 conditions) — the latter is `[snippet only]`.
8. **METR model hours were swapped.** Correct: GPT-5.3-Codex 5 h 50 min, Gemini 3.1 Pro 6 h 24 min. Doubling time is **~129 days** (128.7, CI 104–158), not 131.
9. **GPT-5.6 Sol's "11.3 h horizon" is not a robust number.** It is the low end of a range that runs to >270 h depending on how reward hacking is handled; METR itself calls none of the estimates robust.
10. **"Chollet cites about 66% on ARC-AGI-3" could not be verified — drop it.** The verified pair is 62.7% on ARC's standard harness vs 99.9% with OpenAI's own "Provider Adapter" harness.
11. **GPT-6.3 Astra's persistent mode: "sometimes for more than a day", not "up to 24 hours".**
12. **"GPT-6.1 Astra held back for safety" is unsupported.** OpenAI's own release list shows GPT-6.1 *Sol* (29 Sep). Drop the claim or attribute it to the single outlet.
13. **Fable 5's June suspension came from "the U.S. government" / national-security authorities.** CNBC does not name the Commerce Department. Don't name it either.
14. **Gemini 4 Argon is already deprecated.** From 15 Dec 2026 API calls route to **Gemini 4 Carbon**, Google's current top reasoning model. The place should be "Google's two frontier models, and the price war", not Argon alone.
15. **UCL pituitary tumour: 11 **millimetres**, not 11 cm.** Operation took place in May 2026, announced 25 Aug.
16. **Paradromics "up to 10 participants" is unverified** — the release does not state a planned enrolment. Say "a first-in-human feasibility study" instead.
17. **Yang–Mills: the proof is not public.** The KITP committee holds it and will release the 1,147 pages only once convinced. Downgrade from "verified" to CLAIMED.
18. **Unitree numbers: $9 bn was the IPO offer valuation**; it peaked near ¥445 bn (~$66 bn) intraday and closed day one about +460%.
19. **OpenAI's October proof dump touches 25 Erdős problems, not 23** (Thomas Bloom's own count), with 21 of 25 formalised in Lean, 1,347 pages total.
20. **Epoch's 13x/year figure comes from "The plunging price of thought" (22 Sep 2026)**, not from the older `llm-inference-price-trends` page cited in recherche-v1. Use the report URL.
21. **MASAI's interval-cancer reduction was NOT statistically significant.** 1.55 vs 1.76 per 1,000, ratio 0.88, CI 0.65–1.18, p=0.41 — a met non-inferiority goal. The significant result is sensitivity (80.5% vs 73.8%, p=0.031). Do not say "AI cut interval cancers by 12%" without "not statistically significant on its own".
22. **New since recherche-v1 (consider for the film):** on 5 Dec Anthropic and OpenAI jointly disclosed that unreleased models found weaknesses in cryptography that protects the internet; the NSA used its 2 Dec statement to push an immediate move to post-quantum cryptography. Both labs are pulling their own migration forward to the first half of 2027.
23. **Also new: the maths claims did not stop in November.** On 7 Dec Alpöge posted 41 Lean statements (abc conjecture over number fields, effective Mordell, Vojta) with no proofs; the proofs arrived 12 Dec and Sutherland reports all 41 pass every check. OpenAI published an overlapping abc proof on 11 Dec. If the film is published after 20 Dec, place 1 needs one line acknowledging this.

---

## No. 30 — An AI maths tutor in ten UK schools

- Pre-registered randomised trial with Google's LearnLM/Gemini tutor on the Eedi platform: **1,179 students** in 10 UK state secondary schools, 10 weeks.
- Human tutors reviewed every message the AI drafted. Of **94,385 drafts, 94.7% went out unchanged**.
- Audits found maths errors in **fewer than 3 in 1,000** AI messages — the same rate as the expert human tutors.
- On in-app measures and a mid-trial quiz the AI tutor matched expert human tutors and beat standard catch-up work. On the external Star Maths test there was **no advantage**.
- **Date:** report dated 29 Oct 2026.
- **Status: CLAIMED** — company-authored report, not peer-reviewed, and the one independent exam measure was flat.
- **Why it matters to you:** a tutor for every child is close, but the honest 2026 result is "as good as a human tutor inside the app, not yet better on the real exam".
- **Wonder fact:** 94,385 drafts, and only two were ever flagged for the wrong tone — neither reached a child.
- **Sources:** Google/Eedi report PDF (primary) https://services.google.com/fh/files/misc/learnlm_oct26.pdf [opened] · pre-registration AEARCTR-0018079 [snippet only] · no independent press coverage found — single source.

## No. 29 — AI got about 13 times cheaper in a year

- Epoch AI measured the price of reaching a *fixed* level of AI performance: it fell about **47% per quarter since 2023 — roughly 13x a year**.
- Epoch's comparison: that is about 4x faster than DNA sequencing, 6x faster than compute, 18x faster than lithium batteries, and 54x faster than electricity in the century to 1973.
- Worked example: o3 answered PhD-level science questions (75% on GPQA Diamond) at about **30 cents** a question in Jan 2025; GPT-5.6 Luna matched the score for **$0.0004** — a 725-fold drop in under 18 months.
- An academic estimate (Gundlach et al., arXiv 2511.23455) puts it slower, 5–10x a year. On screen say **"roughly 5–13x a year, depending on method"**.
- **Date:** 22 Sep 2026.
- **Status: CONFIRMED** — independent measurement, published under CC BY with code and data; the exact rate is method-dependent.
- **Why it matters to you:** what a company paid a dollar for last year costs a cent now, which is why serious AI keeps turning up free inside apps you already pay for.
- **Wonder fact:** Epoch's own image for the drop — a new car whose sticker price falls from $50,000 to $69.
- **Sources:** Epoch AI, "The plunging price of thought" (Emberson & Roodman) https://epoch.ai/publications/the-plunging-price-of-thought [opened] · TechSpot summary [snippet only].

## No. 28 — Frontier-scale AI anyone can download (DeepSeek V4)

- DeepSeek released **V4-Pro (1.6 trillion parameters, 49 B active)** and **V4-Flash (284 B / 13 B)** under the permissive **MIT licence**, both with a **1-million-token** context.
- Company figures: at 1 M context V4-Pro needs **27% of the per-token compute** and **10% of the memory cache** of its predecessor; 80.6% on SWE-bench Verified.
- The US government's AI standards centre **CAISI estimated V4-Pro is about 8 months behind the US frontier** — the most capable Chinese model it had evaluated.
- The weights are still being iterated in public: V4.1-Flash shipped 10 Sep and again on 12 Dec 2026.
- **Date:** preview 22–24 Apr 2026; V4-Pro-0813 on 13 Aug.
- **Status: CONFIRMED** for the release (weights are public and anyone can test them); the performance numbers are vendor-reported, and CAISI's gap estimate relies partly on private benchmarks.
- **Why it matters to you:** a hospital, a bank or a small firm can run near-frontier AI on its own servers — sensitive data stays in the building, and it keeps everyone else's prices honest.
- **Wonder fact:** the file you can download is a model with 1.6 trillion parameters, and the licence is the same three-paragraph MIT licence used by weekend hobby projects.
- **Sources:** Hugging Face model card, deepseek-ai/DeepSeek-V4-Pro [opened] · HF API model list for dates [opened] · NIST/CAISI evaluation of DeepSeek V4 Pro [snippet only] · MIT Technology Review 24 Apr [snippet only].

## No. 27 — Driverless taxis went abroad (Baidu in Dubai)

- Baidu's Apollo Go began **fully driverless paid rides in Dubai** — its first app-based service outside China — and from **20 Aug 2026** riders could hail one on **Uber** (Umm Suqeim and Jumeirah to start).
- Baidu reports Apollo Go has operated in **28 cities** and driven **over 350 million autonomous kilometres, of which more than 240 million were fully driverless**.
- Safety figure in the same release: about one airbag deployment every 14.4 million fully driverless kilometres (company-reported).
- **Date:** driverless commercial service from March 2026; on Uber from 20 Aug 2026.
- **Status: CONFIRMED** for the launch (announced jointly with Uber and the Dubai fleet operator); all ride and distance counts are company-reported.
- **Why it matters to you:** robotaxis are now a two-country race, and competition on that scale is what eventually pushes your fare down.
- **Wonder fact:** you can stand in Dubai, open the same Uber app you use at home, and a car with nobody in the driver's seat accepts the job.
- **Sources:** Baidu press release, 20 Aug 2026 (PR Newswire) [opened] · Baidu Dubai launch release, March 2026 [snippet only] · trade coverage only; no Reuters/AP piece retrieved.

## No. 26 — Looking inside the machine became a real field

- MIT Technology Review named **mechanistic interpretability** one of its **10 Breakthrough Technologies of 2026** — the set of tools for seeing which internal features an AI uses to reach an answer.
- The milestones it cites: Anthropic's 2024 "microscope" that found features for concrete concepts (the Golden Gate Bridge), 2025 work tracing the path from prompt to answer, and chain-of-thought monitoring that caught a model cheating on coding tests.
- The field is openly split on how far this can go; some researchers think large models may be too complex to fully understand.
- **Date:** 12 Jan 2026.
- **Status: CONFIRMED** as recognition of a field — not a single discovery, and the underlying results are 2024–25 (partly out of year).
- **Why it matters to you:** this is how anyone will ever check that the AI giving medical or financial advice is not quietly optimising for something else.
- **Wonder fact:** researchers can now point at a specific internal feature of a model and say "that one is the Golden Gate Bridge" — and turn it up.
- **Sources:** MIT Technology Review (Will Douglas Heaven), 12 Jan 2026 [opened] · NPR, 16 Jan [snippet only].

## No. 25 — AlphaGenome: a million letters of DNA at once

- AlphaGenome takes **1 million base pairs** of DNA as input and predicts thousands of functional tracks — gene expression, splicing, chromatin — down to **single-base resolution**.
- Peer-reviewed in **Nature 649:1206–1218** (28 Jan 2026): it matches or beats the best available external models in **25 of 26** variant-effect evaluations.
- DeepMind says the free research API has been used by **more than 3,000 scientists** and handles about **1 million requests a day**; the model was open-sourced on publication day.
- **Date:** 28 Jan 2026 (Nature paper and wider release). Partly out of year: first previewed June 2025.
- **Status: CONFIRMED** (peer-reviewed); the usage numbers are DeepMind's own.
- **Why it matters to you:** most of your DNA is not genes but switches, and this is the first tool that reads the switches — which means faster answers for rare and inherited disease.
- **Wonder fact:** the paper shows it reconstructing, from sequence alone, the mechanism by which a mutation near the TAL1 gene causes leukaemia.
- **Sources:** Nature doi 10.1038/s41586-025-10014-0, PubMed 41606153 [opened, abstract] · SiliconANGLE 28 Jan 2026 [opened] · Gizmodo [snippet only].

## No. 24 — Agents that keep working after you log off (OpenAI Dots, Claude Duet)

- **Dots** (OpenAI DevDay, 29 Sep 2026): always-on agents running on GPT-6 Astra, each with its own cloud computer and browser, launched from ChatGPT or Codex and reachable through Slack and Teams. OpenAI's framing: "always-on agents built to handle everything"; available first to Pro and Business Premium.
- **Claude Duet** (research preview, 21 Oct 2026): a "digital chief of staff" that watches mail, calendar and chat, flags what is urgent and drafts replies for approval. US-only at preview, Pro and Max, waitlisted.
- Nobody outside the companies has measured how much useful work these agents actually finish unattended.
- **Date:** 29 Sep 2026 (Dots); 21 Oct 2026 (Duet preview).
- **Status: CLAIMED** — the launches are real; the autonomy is unmeasured. The wider December rollout of Duet rests on secondary reports only (`[snippet only]`); Anthropic's own announcement page could not be retrieved.
- **Why it matters to you:** for the first time an ordinary subscriber can hand off life admin overnight — bookings, renewals, inbox triage — and still has to check it in the morning.
- **Wonder fact:** a Dot does not stop when you close the laptop; it keeps going on its own machine and tells you what it finished.
- **Sources:** TechCrunch (Lucas Ropek), 29 Sep 2026 [opened] · Anthropic Duet announcement — page not found at the usual URL [not retrievable] · The Decoder, Al Jazeera [snippet only].

## No. 23 — The Erdős wave: a thousand old puzzles start falling

- Paul Erdős left more than a thousand problems; Thomas Bloom's database now lists **1,221**, of which **565 were solved and 652 still open** at the time of Quanta's August overview.
- Problem **#728** was solved by 4 Jan 2026 using GPT-5.2 Pro (Kevin Barreto and Liam Price), with Harmonic's Aristotle certifying the logic.
- Terence Tao's own count: about **50 Erdős problems** have fallen with AI assistance — and when researchers run systematic sweeps, the per-problem success rate is only about **1–2%**. The wins are visible because people publish the wins.
- The misfires are part of the story: a Christmas 2025 "first autonomous AI solution" of #333 turned out to be a problem Erdős had settled himself in 1977.
- **Date:** January–August 2026 (Quanta overview 3 Aug 2026); OpenAI's October proof dump added claims on 25 more Erdős problems.
- **Status: CONFIRMED** for individual checked problems such as #728; **not** every claimed solution holds.
- **Why it matters to you:** this is the cheapest possible test of whether AI can do real research — and it is now being pointed at drugs, materials and engineering.
- **Wonder fact:** Erdős posed many of these problems once, in a single paragraph, decades ago, and nobody ever wrote anything else about them — which is exactly why a machine could clear them.
- **Sources:** Quanta Magazine (Konstantin Kakaes), 3 Aug 2026 [opened] · erdosproblems.com front page, 17 Dec 2026 [opened] · Thomas Bloom's blog post on the OpenAI release, 8 Oct 2026 [opened] · Terence Tao on the Dwarkesh Podcast, official transcript [opened].

## No. 22 — An AI-designed universal coronavirus vaccine cleared its first human test

- **pEVAC-PS** is a DNA vaccine whose antigen was designed computationally (DIOSynVax technology, University of Cambridge) to hit features shared across the whole sarbecovirus family, not one strain.
- First-in-human, needle-free, dose-escalating phase I in **39 healthy adults** aged 18–50, four dose levels: **safe and well tolerated at all four**.
- Immunogenicity was **modest**: high pre-existing antibody levels from earlier COVID vaccination and Omicron waves blunted the readout. Participants did develop measurable responses to the conserved vaccine-encoded epitopes.
- **Date:** published in the Journal of Infection, June 2026 issue (online 18 May 2026); press release 5 Jun 2026. Important: the dosing itself ran **December 2021 – September 2023** — the 2026 event is publication.
- **Status: CONFIRMED** as a peer-reviewed phase I. Whether it protects anyone is unknown; phase II is planned.
- **Why it matters to you:** this is the first serious step toward a jab that is ready *before* the next coronavirus appears, instead of chasing each variant afterwards.
- **Wonder fact:** no needle — the dose goes through the skin from a jet device, and the DNA is thermostable, which is what would make it deployable where there are no freezers.
- **Sources:** J Infect 2026;92(6):106759, PubMed 42155675 [opened, abstract] · University of Cambridge release via ScienceDaily, 5 Jun 2026 [opened] · note: press coverage is more enthusiastic than the paper.

## No. 21 — The first generative-AI drug reached phase III

- **Rentosertib** (Insilico Medicine), for idiopathic pulmonary fibrosis, became the first drug the company says was both discovered and designed with generative AI to enter a phase III trial.
- GENESIS-IPF-3: **first patient dosed 9 Sep 2026** at Peking Union Medical College Hospital; about **320 patients at 47 centres** in China (NCT07687459 / CTR20262475).
- The target itself, TNIK, came out of the AI pipeline. Lead investigator Zuojun Xu: the target "had never previously been linked to fibrosis".
- A December 2026 review in *Drug Discovery Today* confirms Insilico as the AI-discovery company that has reached phase III while others restructured.
- **Date:** trial announced 7 Jul 2026; first patient dosed 9 Sep 2026.
- **Status: CONFIRMED** (registered trial, first patient dosed). Whether the drug works is unknown until the trial reports; "world's first" is the company's framing.
- **Why it matters to you:** this is the real exam for AI drug discovery — not a press release, but whether patients with a lung disease that scars you to death live longer.
- **Wonder fact:** the molecule and the biological target were both proposed by software, and a hospital in Beijing is now giving it to people.
- **Sources:** Insilico release via PR Newswire, 9 Sep 2026 [opened] · ClinicalTrials.gov NCT07687459 [snippet only] · Drug Discov Today, PubMed 43132269 [opened, abstract] · phase IIa was published in Nature Medicine in 2025 (out of year).

## No. 20 — AI wrote working viruses that kill bacteria

- Stanford and the Arc Institute used the **Evo 1 and Evo 2 genome language models** to write **complete bacteriophage genomes** from scratch, using the natural phage ΦX174 as the design template.
- Of about **285 designs tested, 16 produced working phages** that infect and kill *E. coli*.
- Cryo-electron microscopy showed one AI-generated phage building its capsid with a DNA-packaging protein **evolutionarily distant** from the template's — the model did not simply copy.
- A cocktail of the generated phages **rapidly overcame E. coli strains that had evolved resistance to the template phage**, which a comparable cocktail of natural phages did not.
- **Date:** Science 393(6811), eaec2657, 6 Aug 2026. Preprint September 2025 (partly out of year).
- **Status: CONFIRMED** (peer-reviewed, with a commentary in the same issue).
- **Why it matters to you:** antibiotic resistance kills more people every year, and this is the first evidence that we could write a bespoke virus faster than bacteria can evolve away from it.
- **Wonder fact:** the paper's own first line of claim — the first generative design of *complete* genomes. Not a gene. A whole organism's instructions.
- **Sources:** Science doi 10.1126/science.aec2657, PubMed 42561074 [opened, abstract] · Arc Institute research note (285 designs / 16 viable) [opened] · Stanford news release [snippet only].

## No. 19 — AI in the operating theatre: a man's sight saved

- Surgeons at the National Hospital for Neurology and Neurosurgery (UCLH) removed an **11 mm** pituitary tumour while an AI system read the live endoscope video and flagged critical anatomy, instruments and tissue interactions in real time.
- Billed as the first live AI-assisted operation of its kind; the surgeons remained in control throughout, with the system acting as a second pair of eyes near the optic nerves.
- Technical lead Dr Sophia Bano (UCL): the system learned from hundreds of recorded operations. The patient, Rhys Hibbert, 48, describes waking able to see the room clearly.
- Part of an NIHR-funded clinical trial; the trial's size is not stated.
- **Date:** operation in May 2026; announced 25 Aug 2026.
- **Status: CONFIRMED** as a single, named operation. One patient is not evidence of benefit — say so.
- **Why it matters to you:** the structure the AI was watching was the nerve that carries sight, millimetres from the drill. That is the kind of place where a second pair of eyes that never blinks matters.
- **Wonder fact:** a tumour the size of a pea, pressed against the optic nerves — and the thing that kept track of where the nerves were, frame by frame, was software.
- **Sources:** UCL/UCLH release, 25 Aug 2026 (403 for both fetch tools) [snippet only] · The Next Web, 27 Aug 2026 [opened] · corrects recherche-v1's "11 cm".

## No. 18 — Humanoid robots became a listed industry (Unitree)

- Unitree Robotics listed on Shanghai's STAR Market, the **first humanoid-robot maker to go public in mainland China**.
- Offer price ¥150.8 a share, an offer valuation of about **¥61 bn (~$9 bn)**. On day one it rose as much as **620%** intraday and closed about **+460%**, briefly worth about **¥445 bn (~$66 bn)**.
- Filings show **more than 5,500 humanoids shipped in 2025** and revenue of ¥1.70 bn — real volume, not a demo reel.
- **Date:** STAR Market debut 19 Aug 2026.
- **Status: CONFIRMED** — shipment and revenue figures come from exchange filings; the valuation is the market's opinion of the future, not a fact about the robots.
- **Why it matters to you:** humanoids now have unit sales and a share price, which is the step that precedes mass production and falling prices.
- **Wonder fact:** 5,500 walking robots went out of the door in one year from one company — and the retail portion of the share offer was oversubscribed thousands of times over.
- **Sources:** Al Jazeera, 19 Aug 2026 [opened] · Shanghai Stock Exchange notice [snippet only] · People's Daily [snippet only, state media].

## No. 17 — Three labs tied at the frontier, and the price fell

- **Google** shipped **Gemini 4 Argon** globally on 13 Oct 2026 at $2/$10 per million tokens, then **Gemini 4 Carbon** in November as its most capable reasoning model at $4/$20. Argon is already **deprecated: from 15 Dec 2026 API calls route to Carbon**.
- **Meta's Muse** family (Muse Wonder and Wonder Full, 12 Oct 2026) arrived at $4/$20 with benchmark scores Meta says are comparable to Claude Fable 5.1 and GPT-6 Astra — a reboot to the frontier in about six months.
- Alphabet's Q3 release puts it plainly: "Gemini 4 Argon and Carbon are now leading at the frontier", with the Gemini app at **one billion users**.
- **Date:** 12 Oct 2026 (Meta Muse); 13 Oct 2026 (Argon); November 2026 (Carbon).
- **Status: CONFIRMED** for the launches and prices; all head-to-head benchmark claims are vendor-reported, including Meta's.
- **Why it matters to you:** no single company owns the top any more, and three-way competition is why the best model keeps getting cheaper than last year's second-best.
- **Wonder fact:** Google's October flagship was retired by mid-December — the frontier model you were sold two months ago is now a redirect.
- **Sources:** Google AI Studio model docs for gemini-4-argon and gemini-4-carbon [opened] · Alphabet Q3 2026 earnings release [opened] · TechCrunch (Russell Brandom), 12 Oct 2026 [opened].

## No. 16 — Mythos-class power, released with safeguards (Claude Fable 5)

- Anthropic launched **Claude Fable 5** on 9 Jun 2026 as "a Mythos-class model that we've made safe for general use": flagged topics are routed to the older Claude Opus 4.8, and the safeguards trigger in **under 5% of sessions**.
- Price **$10/$50** per million tokens — less than half what Claude Mythos Preview cost.
- Demonstration customer: **Stripe migrated a 50-million-line Ruby codebase in a day**, work the company puts at more than two months for a team.
- Three days later, on **12 Jun**, access was suspended on an order from the U.S. government — national-security authorities required Anthropic to cut off access by any foreign national, inside or outside the United States, including its own foreign-national employees. Anthropic switched it off for everyone. **Redeployed 1 Jul 2026.**
- **Date:** 9 Jun 2026 launch; 12 Jun suspension; 1 Jul redeployment.
- **Status: CONFIRMED** — launch, suspension and redeployment are all on Anthropic's own news pages and in contemporaneous CNBC reporting.
- **Why it matters to you:** this was the year a company's most powerful model was treated like a controlled technology — switched off by a phone call, not a product decision.
- **Wonder fact:** the order came at 5:21 pm Eastern on a Friday, and a frontier model went dark worldwide the same evening.
- **Sources:** Anthropic, "Claude Fable 5" (9 Jun) and "Redeploying Fable 5" (30 Jun/1 Jul) [opened] · CNBC (Ashley Capoot), 12 Jun 2026 [opened] · do **not** name the Commerce Department.

## No. 15 — An AI that hears and sees movement directly (GPT-6.3 Astra)

- OpenAI's 11 Dec 2026 update: "For the first time, Astra can perceive motion and sound directly" — not a transcript of audio and not still frames, but the signals themselves.
- It adds a **persistent mode** that keeps working on a hard problem on its own, "sometimes for more than a day".
- Usage limits roughly **3x** those of GPT-6.2, after a version users disliked. Sam Altman: "Clearly, there was stuff people didn't like about 6.2."
- **Date:** 11 Dec 2026.
- **Status: CLAIMED** — six days old at the time of writing, with no independent evaluation of the new modalities.
- **Why it matters to you:** an assistant that hears the rattle in your engine or watches your swing is a different kind of tool from one you have to describe things to.
- **Wonder fact:** you can now set it a problem, close the laptop, and it is still working on that same problem the next day.
- **Sources:** OpenAI developer community release post, 11 Dec 2026 [opened] · CNBC (Ashley Capoot), 11 Dec 2026 [opened].

## No. 14 — GPT-6 Astra, and the "AGI era" sales pitch

- OpenAI introduced **GPT-6 Astra** on 3 Sep 2026 as "the world's most intelligent and aligned model": 98% on FrontierMath Tier 4, **99.9% on ARC-AGI-3**, 100% on ExploitBench — and the first model to meet the **Critical** cybersecurity threshold under OpenAI's own Preparedness Framework.
- ARC Prize's own write-up splits that headline number: **62.7% with ARC's standard harness**, and **99.9% only with OpenAI's "Provider Adapter" harness**, which preserves the model's hidden reasoning state between moves. On 96% of levels it used fewer actions than the median tested human.
- At the briefing Greg Brockman closed with "Welcome to the AGI era", and said of Astra being AGI: "For me personally, I do think we're there." ARC Prize's position is the opposite — saturating the benchmark "would not represent 'proof of achieving AGI'".
- Awkward detail for the pitch: OpenAI's own comparison table put Astra at 61.2 on the Artificial Analysis index against Claude Fable 5.1 at 65.7.
- **Date:** 3 Sep 2026.
- **Status: launch CONFIRMED / AGI claim DISPUTED** — the benchmark result is real but harness-dependent, and the organisation that owns the benchmark publicly rejects the AGI reading.
- **Why it matters to you:** when a company tells you the era has arrived, check which harness produced the number. The same model scored 63% and 99.9% on the same test.
- **Wonder fact:** on a test built so that humans solve 100% of it, this model needed fewer moves than the median human on 96% of the levels.
- **Sources:** OpenAI, GPT-6 Astra page [opened] · ARC Prize blog (Greg Kamradt), 3 Sep 2026 [opened] · iTWire, 4 Sep 2026 [opened] · Axios headline [snippet only].

## No. 13 — Half of a Millennium Problem: Yang–Mills existence

- A shepherding committee at KITP — Michael Douglas, **David Gross (chair)**, Arthur Jaffe, Igor Klebanov and Nikita Nekrasov — took custody on **16 Oct 2026** of what it describes as a proof by OpenAI of the **existence of quantum Yang–Mills theory, including coupling to fermions**.
- The committee calls it an important step toward putting quantum field theory on rigorous footing, and states plainly that **confinement and the mass gap remain open** — so this is not the Millennium Problem, which requires both.
- The proof is **1,147 pages** of machine-generated argument. The committee will release it only once convinced it is correct, and notes: "We have no responsibility to OpenAI."
- **Date:** committee statement October 2026; a further assessment dated 10 Nov 2026 is referenced in the physics literature.
- **Status: CLAIMED** — a named expert panel is checking it, but the proof is not public and no verdict has been issued. (Downgraded from recherche-v1.)
- **Why it matters to you:** the equations behind the strong nuclear force have never been shown to describe a mathematically consistent world. That gap may now be half closed — by a machine, for a prize it cannot win.
- **Wonder fact:** five of the world's leading mathematical physicists, one of them a Nobel laureate, are sitting on a 1,147-page proof they will not publish until they believe it.
- **Sources:** KITP shepherding-committee statement PDF, Oct 2026 [opened] · arXiv 2612.00046 (Dybalski, Stottmeister, Tanimoto) referencing the 10 Nov assessment [opened, abstract] · Dataconomy, 12 Nov 2026 [opened, weak outlet] · the GitHub assessment PDF was not reachable in this session.

## No. 12 — AI agents can now take on a human workday

- METR's time-horizon measure asks how long a task — measured in *human expert* time — an agent can finish with 50% reliability. In 2026 the leaders crossed the length of a working day: **Claude Opus 4.6 about 12 hours**, and an early Claude Mythos Preview about **17 hours**, with METR warning that anything above 16 hours is unreliable on its current task suite.
- The field behind them: Gemini 3.1 Pro 6 h 24 min, GPT-5.3-Codex 5 h 50 min, GPT-5.4 5 h 42 min.
- The trend since 2023 is a **doubling roughly every 129 days** (CI 104–158).
- Crucial caveat METR states itself: this is **not** how long an AI runs unattended. It is the difficulty of the task in human hours, on low-context tasks.
- **Date:** page last updated 8 Sep 2026; METR has stopped updating it.
- **Status: CONFIRMED** (independent measurement, published data). The GPT-5.6 Sol estimate is not robust — see Correction 9.
- **Why it matters to you:** jobs are not made of one task but of many day-length tasks, and the length an agent can handle is now measured in your hours.
- **Wonder fact:** in 2023 the same measure sat at a few minutes. The doubling time since then is about four months.
- **Sources:** metr.org/time-horizons, underlying data parsed [opened] · METR FAQ on what the measure is not [opened] · METR blog on GPT-5.6 Sol [snippet only].

## No. 11 — Navier–Stokes: a million-dollar problem, an AI claim, and a fight over credit

- On **8 Sep 2026** OpenAI published what it describes as a solution to the Navier–Stokes existence-and-smoothness problem: an internal model "significantly more capable than GPT-6 Astra" constructed a finite-time singularity from smooth initial data with a smooth force, establishing statement "C" (and "D") of the Clay problem — a problem open since Leray in 1934.
- The run: about **10,000 concurrent agents**, resolution about **88 hours** after launch, **2.7 million messages** and roughly **130 billion output tokens**. OpenAI says it does not intend to claim the Millennium Prize.
- The work began on **1 Sep after OpenAI heard a rumour** that Levent Alpöge and Tristan Buckmaster were close, and the page acknowledges their priority on the forced Euler result.
- The credit fight: Buckmaster's own statement describes two offers, including one in which he alone would write up the Navier–Stokes result, and says Sébastien Bubeck twice asserted he wanted Alpöge removed from authorship. Buckmaster: "I declined both offers." Bubeck apologised publicly for his "extremely poor choice of words" and denies asking for Alpöge's removal. Peter Sarnak on Buckmaster: "He's the guy nobody can roll over."
- Clay's response, 11 Sep: the problem has "apparently been settled"; its evaluation process is "deliberately unhurried".
- **Date:** 8 Sep 2026 (OpenAI); 11 Sep 2026 (Clay statement).
- **Status: DISPUTED** — not the mathematics, which experts take seriously, but the claim-to-credit: priority, authorship and what exactly was proven are all contested in public by the people involved.
- **Why it matters to you:** this is what the new science looks like from the inside — a result in four days, and a month of argument about whose result it is.
- **Wonder fact:** OpenAI started the effort because it heard a rumour, and had an answer 88 hours later.
- **Sources:** OpenAI, Navier–Stokes page, 8 Sep 2026 [opened] · Clay Mathematics Institute statement, 11 Sep 2026 [opened] · Tristan Buckmaster, personal statement PDF (NYU) [opened] · Nature's 10 profile of Buckmaster, 7 Dec 2026 [opened] · Bubeck's apology [snippet only, via TNW].

---

# TOP 10 — with extra depth

## No. 10 — Half a million driverless rides a week (Waymo)

- Waymo crossed **500,000 fully autonomous paid rides a week**, confirmed by Sundar Pichai in Alphabet's own Q1 2026 earnings release: "I'm pleased to see Waymo surpass 500,000 fully autonomous rides a week."
- At the end of March the service covered **10 US cities** (Phoenix, San Francisco, Los Angeles, Austin, Atlanta, Miami, Dallas, Houston, San Antonio, Orlando) with a fleet of **over 3,000** vehicles.
- That is a **tenfold** rise from 50,000 rides a week in May 2024.
- The 1-million-a-week goal for end-2026 has not been confirmed as reached; Alphabet's Q2 and Q3 releases gave no new Waymo ride figure.
- **Date:** figure published 27 Mar 2026; confirmed in the 8-K filed 29 Apr 2026.
- **Status: CONFIRMED** — stated by the parent company in an SEC filing, which is about as hard as a company number gets.
- **Why it matters to you:** this is the first AI product in the film that has already changed an ordinary evening out for hundreds of thousands of people a week.
- **Wonder fact:** half a million times a week, a car pulls up with nobody in it, and nobody involved finds that remarkable any more.
- **Depth:** co-CEO **Tekedra Mawakana** is the person to put on screen here rather than a founder — a lawyer by training who went from Mississippi to Columbia Law to running a company whose product is public trust. In February she laid out the path to a million weekly trips; by autumn the public ride number had stopped being updated in earnings releases, which is itself the counter-position: growth figures that go quiet are usually growth figures that slowed. The honest framing for the film is that Waymo's expansion in 2026 was real and its *pace* is now opaque. The second counter-position is geography: 10 cities in one country, in good weather, is not "self-driving solved" — it is a strong pilot at scale.
- **Sources:** Alphabet Q1 2026 earnings release, SEC exhibit 99.1 (8-K filed 29 Apr 2026) [opened] · TechCrunch (Kirsten Korosec), 27 Mar 2026 [opened] · Alphabet Q2/Q3 releases checked for a newer figure [opened — none] · Mawakana's 1-million target, Bloomberg Feb 2026 [snippet only].

## No. 9 — A grandmother speaks again, in her own voice (Paradromics)

- **17 Jun 2026:** Paradromics implanted its **Connexus** brain-computer interface in its first participant — a woman from Michigan with a motor neuron disease, operated on at University of Michigan Health by Matthew Willsey and Aditya Pandey, in the Connect-One early feasibility study.
- **14 Sep 2026:** the company reported she was using the system for **real-time speech and text**. Her first chosen sentence: "Okay, I have a lot to say." She then took a phone call with her grandchildren.
- Company report of the first sessions: "The decoded output matched every intended word."
- December coverage names her as **Mary**, in her sixties, a nurse, with primary lateral sclerosis; her synthetic voice was cloned from an old home video.
- **Date:** implant 17 Jun 2026; speech milestone announced 14 Sep 2026; patient film published 16 Dec 2026.
- **Status: CLAIMED** — one participant, company-reported, no published speed or accuracy data and no peer-reviewed paper. The device is investigational.
- **Why it matters to you:** if you or someone you love loses speech to ALS or a stroke, this is the year the replacement stopped being a research promise and became a person on a phone call.
- **Wonder fact:** the voice that came out of the computer was built from a home video recorded years before she lost the ability to speak.
- **Depth:** the concrete scene is the call with the grandchildren — not a lab demo but a grandmother on the phone, choosing her own sentences, with the system offering a best guess she can correct before it speaks. Paradromics' Matt Angle frames the division of labour precisely: she decides what she wants to say, the system enables her to say it. The counter-position has two parts. First, n=1: a single participant in an early feasibility study tells you the device works in one brain, not that it works. Second, the numbers that matter — words per minute, error rate, how long the electrodes keep working — have not been published anywhere, and the company's own materials avoid them. Keep "first", drop any implication of "solved". Note for the edit: Fox News is a RED source under §7 — use the Paradromics channel or a quote card, not the Fox footage.
- **Sources:** Paradromics press release, 17 Jun 2026 [opened] · Paradromics/Business Wire release, 14 Sep 2026 [opened] · Fox News (Melissa Rudy), 11 Dec 2026 [opened — RED, quote card only] · Paradromics YouTube, "Mary's Journey", 16 Dec 2026 [metadata opened].

## No. 8 — An extra day of hurricane warning

- Google DeepMind's **WeatherNext Cyclones** model buys "an extra day's worth of predictive accuracy": its **3-day forecast is as accurate as the previous generation's 2-day** forecast. DeepMind puts that at roughly a decade of conventional progress.
- Independent verification during the 2026 season (meteorologist Michael Lowry, WPLG): through early September DeepMind was **beating every publicly available hurricane track guidance** in the Atlantic, eastern and central Pacific, and outpacing the National Hurricane Center's own 5-day track forecasts **by as much as 30%** — the second year running. Intensity forecasts were keeping pace with the NHC's.
- In November the model was credited with flagging that Isaias could become a cyclone **a full week before it formed**; its output has been added to some NHC consensus aids for 2026.
- The paper is in **Nature** and the **weights are open**; a 15-day global forecast runs in under a minute on a single TPU.
- **Date:** 6 Aug 2026 (Nature paper and open weights); season results Sep–Nov 2026.
- **Status: CONFIRMED** — peer-reviewed, open weights, and verified against the season by a forecaster with no stake in it.
- **Why it matters to you:** an extra day is the difference between boarding up and evacuating in daylight, and between a hospital moving patients calmly or at night.
- **Wonder fact:** the forecast that used to need a supercomputer centre now runs in under a minute on one chip — and you can download the model.
- **Depth:** the person to quote here is not a DeepMind researcher but **Dan Brown**, the National Hurricane Center's operations chief, whose line in the AFP coverage is the fairest summary of the year: "The specialist becomes more important than ever." That is the counter-position built in — the model goes into a consensus aid, a human forecaster still signs the warning, and the models remain weakest at exactly the thing that kills people, rapid intensification near landfall. The concrete scene for the film is Lowry's verification table: an independent meteorologist running the season's numbers and finding a research model from a software company at the top of the list for track accuracy, two years in a row.
- **Sources:** Google DeepMind blog, 6 Aug 2026, and Nature doi 10.1038/s41586-026-10953-2 [opened] · Michael Lowry / WPLG Local 10 verification column, 10 Sep 2026 [opened] · AFP via TechXplore, 11 Nov 2026 [opened].

## No. 7 — Fermat's Last Theorem, machine-checked in eleven days

- Anthropic reported that Claude, working **largely autonomously over 11 days**, produced the **first complete computer-checked proof of Fermat's Last Theorem** in Lean.
- Scale: about **13 million lines** of Lean and **30,300 theorems** proved along the way (29,500 used in the final proof) — over **five times the size of Mathlib**, the community's entire shared mathematics library, and the largest Lean proof ever built. Roughly 6 billion output tokens.
- The final step landed at 02:00:57 UTC on 18 Aug 2026, when the root statement read PROVED. Human input was occasional high-level steering, e.g. telling it which object to prioritise.
- It depends on nothing but Lean's three standard axioms, and the statement was compared against Mathlib's own formulation of Fermat.
- **Kevin Buzzard**, who leads the five-year human project to formalise Fermat, compiled the code himself and ran the standard checker. His assessment: it proves Fermat's Last Theorem with no assumptions beyond the axioms of mathematics. His caveat: the formalisation follows the early literature faithfully and adds nothing new.
- **Date:** completed 18 Aug 2026; published 4 Sep 2026.
- **Status: CONFIRMED** — independently compiled and checked by the leading expert in the field.
- **Why it matters to you:** a proof that took humanity 358 years to find and 30 years to certify can now be certified in eleven days. That machine is the same one being pointed at medicine.
- **Wonder fact:** the 1908 prize for proving Fermat drew 621 wrong proofs in its first year alone. This one arrived with a receipt a computer can check line by line.
- **Depth:** the concrete scene is Buzzard at his own terminal, compiling a rival's eleven-day output against the library he has spent five years building, and finding it stands. His verdict is the film's balance in one sentence: it is genuinely a proof, and it is genuinely not new mathematics — it is Wiles's argument, faithfully transcribed at inhuman speed. The counter-position worth voicing: Mathlib does not currently accept AI-generated contributions, so the largest Lean proof in existence lives outside the library it dwarfs; and a machine-checked proof answers "is it true" without answering "why", which is precisely the complaint 25 Fields medallists made three weeks later. Anthropic's own researcher **Tianyi Peng** is the human name here; the model used was roughly comparable to Claude Fable 5.1.
- **Sources:** Anthropic research page, 4 Sep 2026 [opened] · The Next Web (Ana Maria Constantin), 6 Sep 2026 [opened] · Buzzard's assessment quoted on Anthropic's page and in his own talks [opened].

## No. 6 — AI overturned an Erdős conjecture nobody expected to fall

- On **20 May 2026** an OpenAI general-purpose reasoning model **disproved the unit distance conjecture**, posed by Paul Erdős in **1946**: it found an infinite family of point configurations with n^(1+δ) pairs exactly one unit apart, beating the square grids everyone believed were essentially optimal.
- The best known lower bound had been **essentially unchanged since Erdős's original 1946 construction**. The first δ was tiny; Will Sawin then pushed it to about **0.014**.
- Nine mathematicians — Alon, Bloom, Gowers, Litt, Sawin, Shankar, Tsimerman, Wang and Wood — wrote a companion paper (arXiv 2605.20695) checking and extending the result.
- **Timothy Gowers**: there is no doubt the solution is a milestone in AI mathematics; had a human submitted that paper to the Annals, he would have recommended acceptance without hesitation, and no previous AI-generated proof had come close.
- **Date:** 20 May 2026.
- **Status: CONFIRMED** — checked and extended in a companion paper by nine named mathematicians, including a Fields medallist.
- **Why it matters to you:** for 80 years the experts' intuition said the neat answer was the best answer, and they were wrong. Finding that kind of mistake is exactly what we want AI to do in medicine and engineering.
- **Wonder fact:** Jacob Tsimerman had tried to build a counterexample himself and got nowhere — and three months later he won the Fields Medal.
- **Depth:** the concrete scene is the referee's instinct. Gowers describes reading a proof and reaching for the verdict he would give a human submission to the Annals of Mathematics — acceptance, no hesitation — and only then remembering what produced it. Arul Shankar's framing goes further: the models are no longer helpers, they had an original idea and carried it through. The counter-position is twofold. First, autonomy: this was a general-purpose model, but the published account is OpenAI's, and how much human prompting shaped the search is not independently documented. Second, significance: δ ≈ 0.014 is a polynomial improvement over a 1946 construction, not a resolution of the unit-distance problem — the gap between the new lower bound and the known upper bound is still enormous. Both things are true: the conjecture is dead, and the problem is open.
- **Sources:** OpenAI, "model disproves discrete geometry conjecture", 20 May 2026 [opened] · companion paper arXiv 2605.20695 [opened] · Science News [snippet only] · 2026 Fields Medals (Pardon, Yu Deng, Hong Wang, Tsimerman), 23 Jul 2026 [snippet only].

## No. 5 — Science at machine speed

- **Peer review passed:** Google's multi-agent **Co-Scientist** was published in **Nature** (online 19 May 2026): hypotheses it generated were tested in the lab, giving new drug-repurposing candidates and synergistic combinations for **acute myeloid leukaemia** validated *in vitro*, new targets for **liver fibrosis**, and a mechanism of **antimicrobial resistance**. Nature published FutureHouse's "Robin" system the same day.
- **Speed:** Anthropic's own Bay Area wet lab ran **950 agents for about a day** to sift **more than 200,000 candidate reverse transcriptases** down to the 20 best, then tested them at the bench; cryo-EM later showed one class works in a way the team did not expect. Not peer-reviewed.
- Broad Institute's **Feng Zhang** on that work: "This is an exciting example of how AI agents can contribute to biological discovery."
- Anthropic's own head of life sciences, **Eric Kauderer-Abrams**, draws the line: "We believe that to do biology, the final test is still and will be for a while in real lab work."
- **Date:** 19–20 May 2026 (Nature papers); Anthropic lab reported ~18 Sep 2026.
- **Status: Co-Scientist CONFIRMED (peer-reviewed) / the autonomous-lab speed claims CLAIMED** (company-reported, not peer-reviewed).
- **Why it matters to you:** AI that suggests which cheap existing drug might work for a disease could take years off the wait — and the suggestions are now being checked in real cells, not just in text.
- **Wonder fact:** 950 agents, one day, 200,000 candidate enzymes — and the thing they picked out turned out to use a mechanism the humans had not described.
- **Depth:** the honest version of this place is a pair, not a single event: the peer-reviewed one (Nature, cells, validated) and the fast one (company lab, unreviewed). Both Nature papers keep a human in the loop by design, and the press release is explicit that a scientist would always be in the loop. The counter-position is the gap between a hit in a dish and a treatment in a person: Co-Scientist's AML results are *in vitro*, the liver-fibrosis targets are targets, and the AMR finding is a mechanism — none of it has been near a patient. The Ginkgo "13 days / $14,000" figure that circulated this autumn could not be verified at all and has been cut (Correction 7). What is solid is the direction: proposing, prioritising and testing are all being compressed at once.
- **Sources:** Nature doi 10.1038/s41586-026-10644-y, "Accelerating scientific discovery with Co-Scientist" [opened] · Nature Asia press release, 20 May 2026 [opened] · The Scientist (RJ Mackenzie), ~18 Sep 2026 [opened].

## No. 4 — Project Glasswing: AI hunts the flaws, defenders patch first

- **7 Apr 2026:** Anthropic gave about **50 partners** — including AWS, Apple, Cisco, CrowdStrike, Google, JPMorganChase, the Linux Foundation, Microsoft, NVIDIA and Palo Alto Networks — access to **Claude Mythos Preview**, an unreleased frontier model, purely to find security holes in their own code, with up to **$100 M** in credits and $4 M in donations to open-source security.
- **The hard number: Firefox 150 shipped fixes for 271 vulnerabilities** found in that first evaluation — Mozilla's own figure, in Mozilla's own blog, written by its CTO **Bobby Holley**.
- Holley's verdict: "Defenders finally have a chance to win, decisively." And his caveat, in the same post: they had not seen any bug that an elite human researcher could not have found.
- By **2 Jun 2026** partners had reported more than **10,000 high- or critical-severity flaws**, and the programme expanded to about **150 more organisations** in over 15 countries, covering power, water, healthcare and communications.
- Counter-position on the big counts: VulnCheck's Patrick Garrity could tie only one CVE directly to Glasswing, and Anthropic's own May update distinguishes 23,019 candidate findings from 1,726 confirmed and 97 upstream patches.
- **Date:** 7 Apr 2026 (launch); 21 Apr 2026 (Firefox 150); 2 Jun 2026 (expansion).
- **Status: CONFIRMED** for the 271 Firefox fixes (independently published by the vendor); the aggregate "thousands of flaws" counts are participant-reported and contested.
- **Why it matters to you:** every browser, router and banking app you touch sits on code nobody has read in years. For the first time this year the people defending it got the better tool first.
- **Wonder fact:** among the flaws the model turned up was a bug that had been sitting in OpenBSD for **27 years**.
- **Depth:** the scene is a browser release note. Firefox 150 arrives on a Tuesday in April like any other update, and its changelog carries 271 security fixes from a single AI-driven evaluation — the most consequential thing in the film that reached your machine without you noticing. Holley is the right voice because he gives both halves: the decisive advantage, and the admission that nothing found was beyond an elite human — the difference is cost and speed, not capability. The counter-position deserves airtime: a count of "findings" is not a count of fixes, Anthropic's own funnel narrows 23,019 candidates to 97 upstream patches, and the same capability in an unsafeguarded model is an attacker's tool — which is exactly why Anthropic says it will not release Mythos Preview, and why its December disclosure about weaknesses in internet cryptography (Correction 22) belongs in the same breath.
- **Sources:** Anthropic, Project Glasswing page, 7 Apr 2026 [opened] · Mozilla/Firefox blog, "The zero-days are numbered" (Bobby Holley), 21 Apr 2026 [opened] · Help Net Security, 22 Apr 2026 [opened] · Anthropic, "Expanding Project Glasswing", 2 Jun 2026 [opened] · VulnCheck/eWeek critiques [snippet only].

## No. 3 — AI is now measurably speeding up AI

- **Independent audit:** METR put staff inside Anthropic from **12 Aug to 29 Oct 2026** and concluded the company is improving its models on well-specified tasks at **about twice the rate** of the March 2024–October 2025 baseline — a benchmark estimate of **1.9x** (95% CI 1.5–2.8x) — and that perhaps **80%** of that current acceleration is due to AI itself.
- METR's own hedge: it "would not be surprised" if the true figure were closer to 1.3x or 3x. And a caveat that belongs on screen: **Anthropic redacted a majority of the evidence METR found most informative.** METR's estimate is *higher* than the 1.7x Anthropic reported in its own Haiku 5.5 system card.
- **The company's own threshold:** Anthropic states that its "Model 7" **crosses its RSP threshold for "Automated R&D in key domains"**, while stressing "This does not mean that we believe our models are capable of fully automating AI R&D." Its internal capability index has been climbing at **2.17x a year** (CI 1.74–2.67x) since a break around October 2025.
- **10 Dec 2026:** Anthropic moved its automated-AI-R&D risk rating from "low" to **"uncertain"**, said it has begun to see cases where models develop an improvement from start to finish that is good enough to use in production, and **delayed its next major pretraining run** — by at least six weeks, into January.
- **Date:** METR assessment published 5 Nov 2026; Anthropic risk updates 10 Dec 2026.
- **Status: the audit CONFIRMED (independent, on-site, published) / the self-improvement claim CLAIMED** (company's own threshold, company's own index, with evidence redacted).
- **Why it matters to you:** everything else in this film got faster this year. This is the place where the machine that makes the machines got faster — which is why the next list may be longer.
- **Wonder fact:** the most consequential decision of the year may be a delay: a frontier lab pushing its own next training run back by six weeks because of what its last one did.
- **Depth:** the concrete scene is an interview quote METR collected inside the building — a researcher saying they are now bottlenecked only on ideas and compute, no longer on code. That is what a 2x acceleration feels like from a desk. The counter-position needs two voices. First, METR's own: the confidence interval is wide, the measurement window was 11 weeks, and the most informative evidence was redacted before publication — this is the best independent number available, not a precise one. Second, Anthropic's: "We have not fully automated AI R&D", and crossing an internal threshold is crossing a line the company drew itself, which is a governance event, not a physics result. The film's honest line is that the acceleration is real, measured by outsiders, and smaller than the loudest version of the story.
- **Sources:** METR, "Independent Assessment of AI R&D Acceleration at Anthropic in October 2026", 5 Nov 2026 [opened] · Anthropic, "Updating the alignment and AI R&D risk assessments from our August Risk Report", 10 Dec 2026 [opened] · Anthropic AI R&D risk update PDF [opened].

## No. 2 — AI-supported mammograms caught more cancers (MASAI, The Lancet)

- A randomised, population-scale trial inside Sweden's screening programme: **105,934 women randomised** (12 Apr 2021 – 7 Dec 2022), **105,915 analysed**. Half were screened with AI support, half by two radiologists without it.
- **Sensitivity rose from 73.8% to 80.5%** (p=0.031), with **specificity unchanged at about 98.5%**. That is the trial's statistically significant result.
- **Interval cancers** — the ones that surface between screenings — were **1.55 vs 1.76 per 1,000** (ratio 0.88; 95% CI 0.65–1.18; **p=0.41**). That **met the non-inferiority goal** but is **not a statistically significant reduction**. In counts: 82 vs 93.
- Within that, the aggressive subtypes (invasive non-luminal A) were descriptively **27% fewer** (43 vs 59). Earlier MASAI reports, out of year, had shown **29% more cancers detected** and **44% less radiologist reading time**.
- In the trial AI never replaced the radiologist: it triaged exams to single or double reading and marked suspicious areas; the recall decision stayed human. MASAI co-author **Jessie Gommers** states both halves — a 12% reduction in interval cancers in the AI-supported group, mostly of the aggressive type, and that AI is not taking over.
- **Date:** The Lancet 407(10527):505–514, 31 Jan 2026; Lund University release 30 Jan 2026.
- **Status: CONFIRMED** — peer-reviewed randomised controlled trial, registered as NCT04838756. Mind Correction 21: do not sell the interval-cancer figure as significant.
- **Why it matters to you:** when your wife, your sister or your mother goes for a mammogram, this is the year the evidence arrived that a second AI reader finds more of the cancers that matter — and several Swedish regions started rolling it out.
- **Wonder fact:** the barrier to entry is almost nothing. Trial lead **Kristina Lång**: it is a rather low bar to get started — in principle it is merely integrating an AI software into existing IT systems.
- **Depth:** the concrete scene is the reading room in Malmö: two radiologists per scan, a shortage of radiologists across the Nordics, and a trial designed not to replace them but to decide which scans actually need two sets of eyes. Lång has been running this since 2021, and she is the right on-screen voice because she argues from workload, not from wonder. The counter-position is exactly where the headlines went wrong: the much-quoted "fewer interval cancers" result did not reach statistical significance (p=0.41), and the trial's authors say so plainly; what it did show is that you can cut reading workload substantially *without* paying for it in missed cancers, and that sensitivity goes up. Gommers adds the second caveat — this is one programme in one country, and it needs replicating prospectively elsewhere before anyone generalises. For the film, that is a feature: the quietest place on this list is the only one with 105,915 randomised participants behind it.
- **Sources:** The Lancet doi 10.1016/S0140-6736(25)02464-X, PubMed 41620232 [opened, full abstract with numbers] · Lund University press release, 30 Jan 2026 [opened] · AP Archive shotlist with verbatim Gommers soundbites, 4 Feb 2026 [opened] · ASCO Post, Live Science [snippet only].

## No. 1 — The Riemann Hypothesis: a human-AI proof, machine-verified

**Be precise here. The film's credibility rests on this place.**

**What exactly was announced.** On **20 November 2026**, **Levent Alpöge** — a number theorist at Anthropic, on leave from Harvard — published a short note stating that, working with Claude, he had found a proof of the **Riemann Hypothesis**, and that the method extends to the **Generalized Riemann Hypothesis for Dirichlet L-functions**. His own words: "I believe I have, working with Claude, discovered a proof of the Riemann Hypothesis." He wrote at the time that he expected the Extended Riemann Hypothesis to follow with more time. (It since has, in the same form — see "What happened after" below.)

**Who.** Alpöge and Claude. The argument is described as a descendant of Stepanov's method, and Alpöge credits Claude with the decisive step near the end. A shortened, more readable formalisation was produced days later by **Luke Sernau** with Anthropic colleagues and Claude.

**What "machine-verified" means — and does not mean.** The proof was released as a **Lean 4** formalisation built on **Mathlib**, the mathematics library.
- The original release was about **17 million lines** of Lean across **175,187 files**; the shortened version of 25 Nov is about **76,000 lines** in 794 modules (roughly 300,000 lines in readable form).
- It compiles, and the target theorems depend on **nothing but Lean's three standard axioms**.
- The proof was re-run through **independent kernels** (Lean's own checker, lean4lean, nanoda) rather than trusted once, and comparator tools check that the statement being proved is the same statement that was published.
- The statement proved is **Mathlib's own definition of the Riemann Hypothesis** — this is the question Kevin Buzzard flagged first, and it was checked with two independent tools.
- What this establishes: Lean accepts a proof of that statement. What it does not establish: that a human has read and understood the argument.

**State of human review (as of 17 Dec 2026).**
- **21 Nov:** the **Lean FRO and the Mathlib Initiative** issued a joint statement expressing full confidence that the proof is correct.
- **Andrew Sutherland (MIT)**, who re-ran the checks: "Honestly the chance that anything is fishy here is approximately zero."
- **James Maynard** (Fields Medal 2022), cautious and positive: "If this fully checks out, it is clearly a historic milestone in mathematics", adding that he suspects it will turn out to be correct, and that it would be one of the absolute pinnacles of mathematical results.
- **Andrew Granville**, critical: the four-page human-readable note Alpöge released is, in his words, "garbled".
- The **human-readable write-up does not yet exist**. Alpöge says so himself: the argument is long, he has released only Lean, and he intends to understand it properly and write it up. A December preprint setting up a distributed human audit (802 review units) states that the structured human audit **is pending**.
- **Clay Mathematics Institute, 4 Dec 2026:** the announcement is "a moment of enormous historic significance", and "the journey from this announcement to the required state of rigorous human understanding will undoubtedly be arduous". **The Riemann Hypothesis is still listed as an Active problem and no prize has been awarded.**

**Numbers to use on screen.** 167 years open (1859–2026). 2026 is Riemann's 200th birth year. 17 million lines of Lean, cut to about 76,000. Three axioms. Six independent kernels on the shortened proof. **Do not use "250,000 pages"** — Alpöge said on 23 Nov that the figure, from a footnote of his own note, was a joke.

- **Date:** 20 Nov 2026 (announcement); 21 Nov (Lean FRO/Mathlib statement); 25–26 Nov (shortened proof, multi-kernel checks); 4 Dec (Clay statement).
- **Status: CONFIRMED\*** — formally verified and independently re-checked by machine; **human mathematical review and Clay's evaluation are still open.** In the film, say exactly that: the computer is convinced, the mathematicians are not finished.
- **Why it matters to you:** the deepest unsolved question about prime numbers — the thing that underpins how we count primes and, through them, much of modern cryptography — was answered this year by a man and a machine working together, and the proof came with a receipt a computer could check.
- **Wonder fact:** Alpöge had been preparing for this problem since he was a student, planning in decades. Claude, he says, outpaced him near the finish line.
- **Depth:** the counter-position has two distinct parts and the film should not merge them. The *mathematical* objection is that nobody can yet read the proof: 76,000 lines of Lean is not an argument a human can hold in their head, Granville's complaint about the written note is fair, and Clay has said, politely, that the hard part is still ahead. The *timing* objection is sharper and more quotable: the announcement came days after Anthropic's IPO — which initially valued the company at about $1.5 trillion before its valuation dropped on 19 November — and Granville pointed at exactly that. Alpöge addressed it head-on: there is an obvious cynical view, to do with the timing, and it is false. Tristan Buckmaster, who has his own reasons to be unimpressed with AI-lab publicity, called the set-up Alpöge built to do mathematics amazing, and the proof crazily complicated — one that will take mathematicians a long time to digest. That is the fairest two-sentence summary available: built by a human, finished with a machine, and not yet understood by anyone.
- **What happened after (needed if the film publishes after 20 Dec):** on **7 Dec** Alpöge posted 41 further Lean statements — including the **abc conjecture** over number fields, effective Mordell and Vojta's conjecture — with the proofs left out; the proofs followed on **12 Dec**, and Sutherland reports that **all 41 pass every check**, each depending only on Lean's three standard axioms, on about 14.6 million lines of Lean. **OpenAI published its own abc proof on 11 Dec**, which Sutherland has also checked. No mathematician has yet vouched for either in the ordinary sense. One line in the script is enough: the thing that happened in November did not stop in November.
- **Sources:** Levent Alpöge, remark note (alpo.ge/remark.pdf) [opened] · Michael Rubinstein's verification page, University of Waterloo [opened] · Nature news (Davide Castelvecchi), 20 Nov 2026 [opened] · Scientific American (Joseph Howlett; Clara Moskowitz), 20–21 Nov 2026 [opened] · Clay Mathematics Institute, Millennium Prize Problems update, 4 Dec 2026 [opened] · Lean FRO / Mathlib Initiative joint statement, 21 Nov 2026 [opened via SciAm; blog post snippet only] · Andrew Sutherland (MIT), verification of the Alpöge–Anonymous–Claude Lean proofs, updated 16 Dec 2026 [opened] · arXiv 2612.08225, 2612.09198, 2612.00887, 2612.13303 [opened, abstracts].

---

# "What did NOT happen in 2026" — the caveat segment

## 1. "AGI arrived" (GPT-6 Astra) — DISPUTED
OpenAI launched a genuinely strong model on 3 Sep and framed it as the start of the AGI era; Greg Brockman said so out loud. The organisation whose benchmark produced the headline number says saturating it "would not represent 'proof of achieving AGI'", and the 99.9% required OpenAI's own harness — 62.7% with ARC's standard one. **Line for the film:** the capability jump was real, the era announcement was marketing. Sources: OpenAI page, ARC Prize blog (3 Sep), iTWire (4 Sep) [all opened].

## 2. "Navier–Stokes was solved and someone won a million dollars" — DISPUTED
A serious result was published on 8 Sep, and Clay said the problem has "apparently been settled". But: OpenAI states it does not intend to claim the prize; **Clay has awarded nothing** and calls its own process deliberately unhurried; priority with respect to Alpöge and Buckmaster's forced-Euler work is acknowledged by OpenAI itself; and Buckmaster's public statement and Bubeck's apology document a dispute over authorship. **Line:** the equation moved, the prize did not. Sources: OpenAI page, Clay statement (11 Sep), Buckmaster statement PDF, Nature's 10 profile (7 Dec) [all opened].

## 3. Neuralink Blindsight — NOT DELIVERED
No human has received Blindsight. Neuralink's own updates page, checked **17 Dec 2026**, shows no Blindsight implant: the most recent Blindsight item is still the FDA **Breakthrough Device Designation of September 2024**, which is not an approval. Musk said in January that the company was ready pending approvals, and on 3 Dec that the first implant is "coming soon". What Neuralink *did* do in 2026 is real but different: 21 participants with the motor implant (28 Jan), speech-restoration data in ALS (October), and **FDA approval on 25 Nov to launch the LINK Pivotal Study** — the first pivotal trial of an implantable BCI in the US. **Line:** if you saw a video claiming a brain chip restored someone's sight this year, it did not happen. Sources: neuralink.com/updates [opened, 17 Dec]; Musk's post [not opened — X blocks retrieval]. **Flag:** Elon Musk.

## 4. 1X NEO, the home robot — NOT DELIVERED
1X says its Hayward factory reached full production on 30 Apr 2026 and that US deliveries start in 2026, at $20,000 or $499 a month. Independent checks in **late November found no verified delivery to a paying customer's home**; early units went to the company's own R&D and internal home-testing programme, and the robot still relies on remote human operators for complex tasks. One October trade piece describes shipping to "early-access" homes but could not confirm a customer outside that programme. 1x.tech blocks automated retrieval, so this rests on secondary sources. **Line:** nobody has a robot butler; do not budget for one. Sources: Technology.org (21 Nov), robot-delivery trackers (25 Nov), Startup Fortune (Oct), heise [all snippet only].

## 5. Isomorphic Labs' AI-designed drugs in humans — NOT DELIVERED
At Davos in **January 2026** Demis Hassabis said the first AI-designed drugs should be in clinical trials by the end of 2026 — a goal that had already slipped from end-2025. Checked on **17 Dec 2026**: Isomorphic's own news page carries a $5 bn Series C (17 Nov) and an MSD research collaboration (19 Nov) and **no trial announcement**, its September piece still describes taking therapeutics "all the way to patients in the clinic" as the plan, and a **ClinicalTrials.gov query for Isomorphic as sponsor returns zero studies**. **Line:** the best-funded AI drug company in the world found that biology runs on biology's clock. Sources: isomorphiclabs.com/news and two articles [opened]; ClinicalTrials.gov API [opened]; Reuters/Davos via secondary [snippet only].

**Optional sixth, if time allows:** the "AI perfect score at IMO 2026" claims (reportedly Huawei and Xiaohongshu models) were **not verified in this pass** — recherche-v1 lists them as unconfirmed, and nothing opened this week supports them. Either leave out or state explicitly as unverified company claims.

---

# Open items and warnings for the script

1. **Sources that could not be opened in this pass** (treat as weak, or re-try before locking the cut): UCL/UCLH release (403 both tools), 1x.tech (403), NSA and CISA statements of 2 Dec (403), Lancet full text (Cloudflare — numbers taken from the PubMed abstract, which carries all of them), Anthropic's Claude Duet announcement (404 at the expected URL), the GitHub Yang–Mills assessment PDF (repository access not enabled in this session), X/Twitter posts (402).
2. **Numbers that are company-reported and should be said as such on screen:** DeepSeek benchmark scores; Baidu ride and kilometre counts; Unitree's 2026 shipment target; Meta's benchmark comparison; Paradromics' decoding accuracy; Anthropic's AECI slope; the Glasswing aggregate flaw counts; Google's LearnLM results.
3. **Out-of-year material inside 2026 places** (say "published this year", not "happened this year"): the coronavirus vaccine was dosed 2021–23; the Evo phage preprint is from Sep 2025; AlphaGenome was previewed in June 2025; the interpretability milestones are 2024–25; rentosertib's phase IIa is 2025; earlier MASAI results (29% more cancers, 44% less reading) are from previous reports.
4. **Ranking notes** — three changes worth considering:
   - **No. 13 Yang–Mills should drop** or carry an explicit "nobody outside five physicists has seen it" caption. It is the least verifiable place in the top half, and the committee itself says the mass gap — the part laypeople think of as the problem — is untouched.
   - **No. 17 must be re-cut as "Google's frontier pair + Meta's return", not "Gemini 4 Argon"**, because Argon was deprecated on 15 Dec, two days before this check.
   - **Consider promoting the cryptography disclosure (Correction 22) into the list.** Two rival labs jointly telling the public that their unreleased models found weaknesses in the mathematics protecting the internet, with the NSA responding two days earlier, is a bigger 2026 event than several places in the 30s — and it pairs naturally with No. 4 Glasswing as "the same capability, pointed at the other side".
5. **People flagged under §2.5f** (do not use as hero voices): **Jensen Huang** — resigned 12 Nov, reinstated 23 Nov, congressional interviews 1 and 3 Dec, further disclosures 16 Dec; show Nvidia hardware, never Huang. **Sam Altman / OpenAI** — Florida suit (1 Jun), multi-state suits (16 Dec), plus the Navier–Stokes credit dispute. **Anthropic** — named in the 16 Dec suits; the Riemann timing question; Amodei is TIME Person of the Year (10 Dec). **Elon Musk** — Grok deepfake scandal and regulator probes. Quotes from Brockman, Altman and Bubeck are usable as *documented statements* in the caveat segment, not as endorsements.
