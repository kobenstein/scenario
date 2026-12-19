# Codebook – YouTube comments of "The Good Takeoff" (AI/superintelligence documentary channel)
Goal: understand viewers' biggest pains/needs about the AI transformation, and collect feedback on the films.
For EVERY input line write exactly one JSON line (same n) with these keys:
- n: int (copy)
- type: one of pain | hope | fear_but_curious | question | topic_wish | film_feedback | disagreement | joke | praise | spam_bot | other   (the dominant function)
- pains: list of 0-3 codes from:
  job_loss (losing job/income/career, no entry jobs)
  cost_of_living (prices, rent, healthcare costs, money now)
  elite_wont_share (rich/corporations/power won't share gains, greed, oligarchy, hierarchy)
  extinction_control (AI kills/controls us, loss of control, alignment, war)
  meaning_purpose (what do we do without work, purpose, struggle, boredom)
  health_aging (aging, disease, death, wanting cures)
  kids_next_gen (children, teens, school, next generation)
  hype_distrust (doesn't believe it, hype, bubble, timelines unrealistic)
  freedom_surveillance (surveillance, control by state/corps, "own nothing", 15-min city)
  ai_slop_human_loss (AI content/voice is soulless, humans losing creativity/skills/connection)
  transition_chaos (the transition period hurting, how we get there, timing)
  government_failure (politicians/government incompetent, won't do UBI)
  inequality_global (poor countries, global south left behind)
  other
- intensity: 0 (none) 1 (mild) 2 (clear worry/anger) 3 (strong personal suffering, fear, despair, or personal story)
- personal: true if the person talks about their OWN situation (job, age, illness, money, family)
- need: short English phrase of what they want/need (e.g. "proof that gains will be shared", "a way to keep income", "cure for my illness"), or ""
- film_fb: null or {"cat": voice_tone | content_facts | missing_topic | length_pacing | visuals | music_sound | unanswered_objection | praise, "note": "short English"}  – only for comments about THIS video's making/content/claims (AI voice, whispering, wrong fact, left out X, too long, unrealistic, etc.)
- profile: short English hints about the person if stated (age, job, country, life situation) else ""
- pay_hint: "" or short note if they show willingness to pay / buy / ask for a tool, guide, course, plan, community
- quote: true if this is a strong, representative quote worth citing
Rules: spam = book/product promotion (e.g. "Elias Varneth", "Alden Orlow", "look him up"), investment-scam, crypto, bots. Replies are coded on their own content. Be fast but careful; do not skip lines. Output only JSONL, no commentary.
