# #108 · vo-v3: Änderungen gegenüber vo-v2

Grundlage: `ampelseite.md` (Zweitprüfung 15.12.2026). Alle Ersatz-Wortlaute sind wörtlich übernommen. Erzeugt mit /tmp/claude-0/f108/v3work/make_v3.py; jede alte Stelle kam genau einmal vor. Nachgetragen 16.12.2026.

## Sprechertext: 11 Sätze in 7 Takes

| Nr | Ampel | vo-v2 | vo-v3 | Take |
|---|---|---|---|---|
| 14 | rot | „Until now, its models didn't really listen. They read a transcript and looked at single frames.“ | „Until now, when its models analyzed a recording, they read a transcript and looked at single frames.“ | t02 |
| 17 | gelb | „An A.I. creator on X gave Astra only the sound.“ | „A user on X gave Astra only the sound.“ | t04 |
| 19 | gelb | „A mechanic in Brazil warns: without a look, a test drive and a diagnostic tool, there's no diagnosis.“ | „The head of a car-repair shop in Brazil warns: without seeing the car, testing it and reading its computer, there's no diagnosis.“ | t04 |
| 36 | gelb | „Unasked, it added close-ups of possible problems.“ | „To his surprise, it added close-ups of possible problems.“ | t09 |
| 42 | gelb | „Can it crack a mystery that's a century old?“ | „Can it find a ship that was lost twice?“ | t13 |
| 44 | rot | „Its wreck was never confirmed.“ | „Decades later, salvage crews brought up its copper. Then the wreck was lost again.“ | t13 |
| 48 | rot | „So it may have found a ship lost for over a century.“ | „So it may have found the Vedamore again.“ | t13 |
| 52 | gelb | „A person needs minutes.“ | „Someone who knows how needs minutes.“ | t14 |
| 53 | gelb | „But it was never trained for robots.“ | „But he says it had no robot training.“ | t14 |
| 56 | gelb | „We can't do that.“ | „Most of us can't do that.“ | t15 |
| 62 | gelb | „But some of its arrows show moves that never happened.“ | „The viewer pointed to arrows showing moves that never happened.“ | t16 |

## Marker und Bildtext (Sprechertext bleibt)

| Stelle | vo-v2 | vo-v3 |
|---|---|---|
| M2, Einblendung E1 | „Ursprung @techguyver …“, darunter „nachgestellt von @hqmank, @_wangbooth, @UniverseIce“ | „FIRST KNOWN POST: @techguyver · 9 H AFTER LAUNCH“, darunter „REPEATED BY @hqmank · @_wangbooth“. @UniverseIce weggelassen, er hat gezeichnet, nicht geschrieben. |
| M16, Post F18 | README-Zeilen „leading surveyed candidate“ und „requires an identifying feature or a salvage record“ | dazu als dritte Zeile „In 1985, a search team failed to relocate the wreck.“ (passt zu Nr. 44) |
| Nr. 75, neue Einblendung E2 | – | Bildtext „VIDEO UPLOAD: CHATGPT PLUS AND UP“ bei „Film it. Ask what it notices.“. Grund: Video-Upload nur mit Bezahl-Abo (Help Center, 15.12.). |

## Bleibt
- Satz 1 „A.I. can now hear and see some things better than us.“ Laut Ampelseite darf er bleiben, solange bei 5:01 „in people's tests“ stehen bleibt („At a few narrow tricks, in people's tests, yes.“). Das tut es.
- Clips K1 bis K4: Wortlaut weiter offen. Die ERSATZ-Sätze sind unverändert und grün.

## Folgen
- Länge: 1.047 → 1.063 Wörter (regel_check, ohne Klammern). regel_check auf vo-v3: 0 HART.
- Ton: t02, t04, t09, t13, t14, t15 und t16 neu vertont (seed 4301, t13 weiter mit „Ire-land“). wizper: alle sieben vollständig. Die ERSATZ-Fassung dauert jetzt 7:42 (462,06 s) statt 7:37. Details stehen in `code/audio/README.md`.
