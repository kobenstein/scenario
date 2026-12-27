# Zweite Benotung: Film #111

Du bist ein neuer Motion-Kritiker für den Film #111. Dein Teil wurde schon einmal kritisiert und danach ausgebessert. Du nimmst ihn jetzt ab: Ist er sendefähig, also mindestens eine 8?

Es gilt `docs/auftraege/kritik-station.md` ganz (zwei Phasen, Werkzeuge, Grenzen, Material), mit den folgenden Unterschieden. Welcher Teil deiner ist, steht in deinem Auftrag, seine Zeiten und Dateien stehen unten.

## Was anders ist
1. **Zuerst benoten, ohne zu wissen, was früher bemängelt wurde.** Öffne `docs/motion-kritik.md`, `docs/STAND.md`, die Lehren in `docs/BAUBRIEF.md` und die Dateien `auftraege/s*-kritik.md` erst, wenn deine sieben Noten und deine Muss-Liste in deiner Ergebnisdatei stehen. Auch die Versionsgeschichte (`git log`, `git diff`) erst danach.
2. **Benote das, was der Zuschauer sieht.** Sieh dir den ganzen Teil in den Bögen an, jeden Übergang als Streifen und jedes Bild, über das du urteilst, groß. Eine 8 heißt „so senden wir das“. Bist du dir zwischen 7,5 und 8 nicht sicher, frag dich: Würde ein Mann um die 40 vor dem Fernseher hier etwas merken, das ihn stört? Gib keine Gefälligkeits-Note, aber halte auch nichts zurück, weil es noch feiner ginge.
3. **Muss** ist nur, was ein Zuschauer beim normalen Ansehen merkt oder was eine Regel bricht. Was man nur im angehaltenen Bild findet, ist Kann. Höchstens fünf Kann-Punkte.
4. **Danach** liest du die frühere Runde deines Teils in `docs/motion-kritik.md`. Ist dort ein Muss-Punkt noch offen oder ist beim Ausbessern ein neuer Fehler entstanden, kommt er auf deine Muss-Liste. An den Noten änderst du nichts mehr.
5. **Ausbessern:** jeden Muss-Punkt. Kann-Punkte nur, wenn man die Verbesserung im laufenden Film sieht und sie klein ist. Bilder, die funktionieren, werden nicht umgebaut. Geprüft wird nur, was sich geändert hat, und nichts zweimal.
6. **Schnelle Stellen:** In deinem Material liegt `schnell.txt` (Stellen außerhalb der Übergänge, an denen sich das Bild besonders schnell bewegt). Der Endrender gibt nur Übergängen und Stellen, die in `fast` stehen, Bewegungsunschärfe, alles andere ruckelt dort. Trag die Stellen, die du beim Ansehen auch schnell findest, in deiner Szenendatei als `fast: (s) => [[von, bis], …]` ein, an Wörter gehängt, nicht an Sekunden (Vorbild: `lib/s5_quick.mjs`, `lib/s6_quick.mjs`). Ruhige Bilder mit einem kleinen schnellen Ding brauchen das nicht.

## Die Teile
| Teil | Sekunden | `CHUNKS` | deine Dateien | Nachbarn, nur zum Ansehen |
|---|---|---|---|---|
| Station 1 | 61,0 bis 221,0 | `s1` | `scenes/s1.mjs`, `lib/s1_*.mjs`, `docs/geraeusche-s1.md` | Hook in deinem Video (0 bis 61 s), Station 2 |
| Station 2 | 221,0 bis 382,85 | `s2` | `scenes/s2.mjs`, `lib/s2_*.mjs`, `lib/closed_cross.mjs`, `lib/ampoule.mjs`, `lib/two_rings.mjs`, `docs/geraeusche-s2.md` | Station 1, Station 3 |
| Station 3 | 382,85 bis 580,49 | `s3` | `scenes/s3.mjs`, `lib/s3_*.mjs`, `docs/geraeusche-s3.md` | Station 2, Station 4 |
| Station 4 | 580,49 bis 770,34 | `s4` | `scenes/s4.mjs`, `lib/s4_*.mjs`, `lib/waiting.mjs`, `docs/geraeusche-s4.md` | Station 3, Station 5 |
| Station 5 | 770,34 bis 914,71 | `s5` | `scenes/s5.mjs`, `lib/s5_*.mjs`, `docs/geraeusche-s5.md` | Station 4, Schluss |
| Schluss | 914,71 bis 1.055,67 | `s6` | `scenes/s6.mjs`, `lib/s6_*.mjs`, `docs/geraeusche-s6.md` | Station 5, Hook |

Zwischen den Teilen liegt jeweils eine Werbepause, nur nicht zwischen Hook und Station 1. Die ersten zwei Sekunden nach der Werbung müssen jemanden zurückholen, die letzten zwei davor dürfen ihn nicht gehen lassen.

**Wow-Momente** (Tabelle „Bau-Stationen“ in `MOTION.md`): 1.21 und 1.28 · 2.17 und 2.23 · 3.03 und 3.13 · 4.14 und 4.25 mit 4.26 · 5.12, 5.17 und 5.24 · S.22 mit S.23 und S.38.

**Feste Anschlüsse, die bleiben, wie sie sind:**
- Gemeinsame Dateien: `ampoule`, `ampouleToBe`, `twoRings`, `betweenTheRings`, `sheetOnRing`, `closedCross` und alles aus `lib/waiting.mjs` rufen auch andere Stationen auf. Namen, Werte und Maße bleiben.
- Letztes Bild von 4.51 und erstes Bild von 5.01, letztes Bild von 5.37 und erstes Bild von S.01 passen aufeinander (Maße in `docs/STAND.md`).
- Abspann ab 1.040,67 s: links x 100 bis 740 und rechts x 1180 bis 1820, beide y 170 bis 530, dazu ein Kreis von rund 150 px um (960, 150), bleibt ruhiger Himmel für die Karten von YouTube.

**Echte Menschen:** Dr. Weber (2.10 bis 2.17) ist gestorben, alles an ihm bleibt still, würdig und genau, nie von vorn, keine Behauptung, die nicht im Satz steht. KJ und das Kind von Jack Clark sind gezeichnet nie mit Gesicht zu sehen, nichts wirkt krank oder ängstlich. Namen, Zahlen und Zitate stehen genau wie in `docs/shots.md` da.

## Material
Alles in `/tmp/claude-0/runde2/<teil>/`:
- `<teil>.mp4`: der ganze Teil frisch gerechnet, halbe Größe, ohne Ton, beginnt bei der Sekunde aus der Tabelle (Station 1 enthält davor den Hook und beginnt bei 0 s)
- `bogen-*.jpg` oder `bogen.jpg`: der ganze Teil in kleinen Bildern
- `wege/`: jeder Übergang Bild für Bild
- `pruefen-py.txt`, `spruenge/`: Messwerte und Bilder vor und nach jedem gemeldeten Sprung
- `schnell.txt`: schnelle Stellen, siehe oben
- `arbeit/`: deine eigene Ablage

## Ergebnis
- Ergebnisdatei (Noten, Muss, Kann, „Bleibt so“, hektischste Stellen, danach was du geändert hast): `/tmp/claude-0/runde2/<teil>/ergebnis.md`. Noten und Muss-Liste stehen darin, bevor du die erste Zeile Code änderst.
- Sichern nach jedem größeren Stück: `bash /tmp/claude-0/sichern.sh <teil> "kurz, was neu ist"`. Sonst nichts selbst einchecken.
- Letzte Nachricht, höchstens 40 Zeilen und wortgleich als `/tmp/claude-0/runde2/<teil>/bericht.txt`: alle sieben Noten · Muss-Liste mit dem, was daraus wurde · Kann-Punkte je eine Zeile · jede geänderte Stelle von bis · neue Wortlaute für `shots.md` und `MOTION.md` · eingetragene schnelle Stellen.
