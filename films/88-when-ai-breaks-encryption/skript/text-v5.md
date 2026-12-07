# #88 When AI Breaks Encryption, No One's Safe · Text v5 (Endfassung für die Stimme)

Stand Do 3.12.2026 spät abends · Veröffentlichung Fr 4.12.2026, 17:00 Wien · Kritiker und Texter: Fable 5.2 · Grundlage: text-v4.md / vo-v4.txt · reiner Sprechtext: **vo-v5.txt** (gleiches Format wie vo-v4.txt). Szenen-Notizen, Bildideen und Zeitmarken aus text-v4.md gelten weiter, außer an den unten genannten Stellen.

**Sprechtext: 1.588 Wörter (≈ 10:35 min bei 150 W/min, ≈ 10:57 bei 145) · Clips C1, C2, C4 unverändert · „subscribe“ 2× · „pinned comment“ 1× (letzter Satz) · kein Erzähler-Ich · Titelworte bei 0:00 · Leitgedanke im Hook („No broken key. And still, Washington and the tech giants say: change the locks, and do not wait.“)**

**Werbe-Haken `[MID-ROLL]` (3, nur hier markiert, nicht in vo-v5.txt), unverändert an denselben Sätzen:** (1) nach „So how close has anyone come, in public, to breaking one?“ · (2) nach „That is the discovery you can read. It is not the only one.“ · (3) nach „And what do you do, if the lock-picker learns faster than the locksmith?“

**Regel-Check (regel_check.py auf vo-v5.txt):** nur „ICH-SATZ?“-Hinweise auf die Schreibweise „A.I.“ (bekannter Fehlalarm, identisch zu v4). Gegentest mit „AI“: 0 Hinweise. Bann-Liste 0. Minute 1: ein Fragezeichen (bei Wort 99, wie v4).

**Zeitworte (Release Fr 4.12.):** „Last weekend“ = 28./29.11. · „this Wednesday“ = 2.12. · „On Monday“ / „Monday's attack“ = 30.11. · „a day later“ = Do 3.12. · „this week“. Alle stimmen bis So 6.12.

**Neue Lage 3./4.12. geprüft (Websuche 3.12. spät):** kein benanntes Labor, kein gezeigter Bruch, kein zweites CIRG-Statement (eine Seite „cirgrgrgrgrgrg.org“ mit „Statement #2: RSA-2048 is broken“ ist Satire), keine NIST-Erklärung, keine Korrektur der Behörden. Die Geschichte von v4 hält.

## Änderungen v4→v5

| # | Stelle | v4 | v5 | Grund |
|---|---|---|---|---|
| 1 | Hook, Ende (~1:00) | „Washington and the tech giants, with one message: change the locks, and do not wait.“ | „No broken key. And still, Washington and the tech giants say: change the locks, and do not wait. And one discovery is still being kept secret.“ | Watchtime: Leitgedanke in einem Schlag; der geheime Fund als stärkster Grund zu bleiben wird schon im Hook gepflanzt (Einlösung bei „It is not the only one“). Belegt: NCSC/The Record/The Register. |
| 2 | Station 1 | „according to a study from this August, more than half …“ | „more than half of the big websites still rely on it“ | Bericht-Ton raus (§1.2), Quelle ins Bild: ecdsa.com-Scan 20.8.2026 (61,6 % RSA, Top 500) und arXiv 2606.16473 (56,9 %). |
| 3 | Übergang Station 2→3 | Frage „what is Washington warning about?“ → Antwort „Because force was never …“ | „Not about force. Force was never the real danger.“ | „Because“ beantwortete die „what“-Frage nicht; Stolperstelle fürs Ohr. |
| 4 | Station 3, HAWK | „working largely on its own“ · „The attack made it many millions of times easier to break.“ | „with only occasional human guidance“ · „Its smallest version became many millions of times easier to break.“ | Richtigkeit: Anthropic schreibt „semi-autonomously … with occasional human guidance“; 2^64→2^38 gilt nur für „the small HAWK-256 size“ (Primärquelle gelesen). |
| 5 | Station 3, vor C2 | „A computer scientist had said it days before:“ | „Days earlier, a leading computer scientist had already said what such talk is worth:“ | Unklar, was „it“ war; jetzt passt der Satz zum Clip-Inhalt („A rumor is a rumor is a rumor“). |
| 6 | Station 3, Whitehouse | endete mit „There is no immediate threat.“ | zusätzlich: „Ordinary people, he reportedly said, should not worry about their bank accounts.“ | Neu belegt (The Record, MLQ, kwsn.com): direkte Antwort auf die Klickfrage aus berufenem Mund, als „reportedly“ gerahmt. |
| 7 | Station 4 nach Abo 1 | „But the job is far from finished.“ | „But the job is only half done. The new locks already keep your secrets. The proof that your bank is really your bank still hangs on the old ones, almost everywhere.“ | Richtigkeit + Payoff: Die ~70 % betreffen nur den Schlüsseltausch; Zertifikate (Echtheit) laufen weiter klassisch (Cloudflare-Berichte 3.12.; Messstudien finden keine PQ-Zertifikate). Löst die „two jobs“ aus Station 1 ein und macht „far from finished“ konkret. |
| 8 | Station 4 | „By now, about seventy percent“ | „About seventy percent“ | Kürzung (Cloudflare nennt aktuell ~73 %; „about seventy“ bleibt richtig). |
| 9 | Station 5, Vaikuntanathan | wörtlich: has „the strongest evidence to date“ of its security | sinngemäß: „he argues, has earned more trust than any lock before it“ | Wortlaut nicht in zwei Quellen wiederfindbar → Paraphrase statt Zitat. |
| 10 | Station 5, CIRG | „Their first statement does not say stop. It says: keep changing the locks.“ | „Their first statement says: keep changing the locks.“ | Kürzung. |

Alles andere wortgleich zu v4.

## Zitate und Kernaussagen: Prüfstatus

Primärseiten nsa.gov, cisa.gov, ncsc.gov.uk, cirg.org, therecord.media, theregister.com, breakingdefense.com, securityweek.com waren aus der Cloud-Sitzung nicht ladbar (Netz-Sperre). Geprüft über mehrere übereinstimmende Berichte (Websuche 3.12.); anthropic.com und GitHub direkt gelesen.

| # | Aussage im Sprechtext | Status | Quellen |
|---|---|---|---|
| 1 | US-Regierung: KI-Firmen meldeten Entdeckungen zu heute benutzter Verschlüsselung (sinngemäß, kein Zitat) | belegt (Wortlaut „American SI companies have disclosed discoveries that impact the security of some cryptography currently in use“) | breakingdefense.com/2026/12/nsa-urges-immediate-shift-to-post-quantum-encryption-for-national-security-systems/ · cybersecuritydive.com/news/ai-encryption-quantum-nsa-cisa-oncd-cryptography-warnings/876273/ |
| 2 | „no immediate and widespread threat“ | belegt („do not present an immediate and widespread threat to that cryptography“) | wie Nr. 1 · cnbc.com/2026/12/03/tech-microsoft-anthropic-quantum-crypto-nsa-warning.html |
| 3 | acht Firmen, „as soon as possible“, „the same day“ (2.12.) | belegt, Primärquelle gelesen | anthropic.com/news/joint-statement-post-quantum-cryptography |
| 4 | Whitehouse: „There has been a discovery, and that discovery is new, and that discovery is valid.“ | belegt (mehrere Berichte, Wortlaut identisch) | therecord.media/uk-cryptography-cyber-encryption · theregister.com/security/2026/12/03/cto-at-uk-cyber-agency-there-is-an-undisclosed-issue-with-current-cryptography-but-no-immediate-threat/5314346 |
| 5 | nicht das veröffentlichte Paper; „There is no immediate threat.“; neu: Bankkonten | belegt; Bankkonto-Satz als „reportedly“ | wie Nr. 4 · mlq.ai/news/uk-cyber-agency-confirms-new-classified-encryption-threat-separate-from-anthropic-papers/ |
| 6 | Prince „says he was briefed“; „Assume anything that uses R.S.A. or elliptic curve cryptography.“ | belegt (mehrere Berichte), bleibt mit „reportedly“ | cnbc.com (s. o.) · gizmodo.com/cloudflare-ceo-sparks-massive-crypto-sell-off-with-encryption-warning-2000848670 · foxbusiness.com/technology/major-tech-companies-urge-immediate-action-following-alarming-nsa-advisory |
| 7 | „We're not doomed.“ / „This is no longer a drill.“ | belegt (ein Satz, zwei Stücke) | wie Nr. 6 |
| 8 | N.S.A.: „immediately“ (National Security Systems) | belegt („immediately accelerate“) | gizmodo.com/nsa-urges-immediate-encryption-upgrades-following-discoveries-by-ai-companies-2000848325 · networkworld.com/article/4256431/ |
| 9 | Cloudflare: zwei Jahre früher, 2027 | belegt (Ende 2027 statt 2029) | macobserver.com/news/cloudflare-will-go-fully-post-quantum-in-2027-two-years-ahead-of-schedule/ · cryptobriefing.com/cloudflare-post-quantum-deadline-2027-stock/ |
| 10 | „According to the N.S.A., the companies brought it to the government themselves.“ | belegt („engaged with the U.S. government to responsibly disclose“) | wie Nr. 8 |
| 11 | 21 Kryptografen, „galactic“, Angriff dürfte besser werden, drei Empfehlungen, Bitte an die Labs | belegt (Statement Nr. 1 am 1.12. am iMac im Original gelesen; Berichte decken „galactic“, Verbesserung, „what they tried“) ; kein zweites Statement | therecord.media/anthropic-quantum-cryptographic-attack-not-a-threat · nature.com/articles/d41586-026-03913-3 |
| 12 | „This week's warning names a second source … it may be the faster one“ | belegt als Quelle; „may be the faster one“ ist als Möglichkeit formuliert | wie Nr. 1 und 8 |
| 13 | „The same new locks that Monday's attack cannot open.“ | belegt (Repo: „not practical for the parameter sets of ML-KEM and ML-DSA“, direkt gelesen; CIRG „falls far short“) | raw.githubusercontent.com/anthropics/formal-math/main/lattices/README.md |
| 14 | Nachrichtenlage 3./4.12. | geprüft, nichts Neues, das die Geschichte ändert | siehe oben |
| + | HAWK (Juli) | abgeschwächt und präzisiert (Änderung 4) | anthropic.com/news/discovering-cryptographic-weaknesses |
| + | Vaikuntanathan „strongest evidence to date“ | abgeschwächt zur Paraphrase (Änderung 9); „Cryptanalysis by A.I. models is a must.“ belegt | x.com/Vinod_MIT/status/2127039884200468856 · tokenpost.com/news/technology/64560 |
| + | Rekord-Leiter (Feb 2020 → 3.9. → 19.9., 16 Tage, Devin, Claude, Leerlauf-Grafikkarten) | belegt | en.wikipedia.org/wiki/Integer_factorization_records · startupfortune.com/ai-agents-just-broke-two-rsa-factoring-records-in-sixteen-days/ |
| + | Musk: „I've heard this from a few people.“ | belegt | ibtimes.co.uk/elon-musk-ai-lab-rsa-2048-encryption-rumours-1835610 |
| + | Apple schaltet standardmäßig ein | belegt (Apple Platform Security, iOS 26/macOS 26) | support.apple.com/guide/security/secc7c82e533/web |
| + | Anthropic zeigte die Papers zwei Wochen vorher (16.11.) | belegt | nature.com (s. o.) |

Gestrichen: nichts. Nirgends steht, RSA-2048 oder eine Kurve sei gebrochen.

## Restrisiken

1. Die Behörden- und Prince-Zitate sind nur über Berichte geprüft, nicht an der Primärseite. Wer am iMac zwei Minuten hat: Whitehouse-Satz bei The Record und Prince' Post (eastdakota) ansehen.
2. Whitehouse-Bankkonto-Satz: Wortlaut variiert je Medium, darum „reportedly“ und kein Zitat. Notfalls ersatzlos streichbar.
3. Clips C1, C2, C4: Ob es echte Videoaufnahmen dieser Sätze gibt, ist ungeklärt (Zeitmarken fehlen laut Recherche); sonst als Zitatkarte bzw. Post-Screenshot bauen. Der Satz vor C2 passt auch zu einer Karte.
4. Am Freitagvormittag einmal Schlagzeilen prüfen (benanntes Labor, gezeigter Bruch). Dann müssten „Which lab found it: unknown. And nobody has shown a single broken key.“ und die Hook-Antwort angepasst werden.
5. Länge 1.588 Wörter liegt am oberen Rand. Kürzungsreserve wie in text-v4.md (Prince-Nachsatz „And he added …“, 11 Wörter).
