# Vom zweiten Konto aus weiterarbeiten

Stand 26.12.2026. Konto A ist das Projekt, in dem der Kanal bisher entstanden ist. Konto B ist das zweite Claude-Konto von Jakob.

## Wo was liegt

| Was | Wo |
|---|---|
| Regeln, Skills, Bausatz, Werkzeuge, Texte, Film-Code | dieses Repo, `main` |
| Film im Bau | Branch laut `films/belegung/<Nr>.json` |
| Projektgedächtnis, Projektanweisungen, geplante Aufgaben, Recherchen, Sponsoren, Adressen von Ton und Clips | privates Repo `kobenstein/good-takeoff-intern` |
| Fertige Filme, Rohmaterial, alles Große | Google Drive „The Good Takeoff“, Liste im privaten Repo |

## Einmal einrichten (Jakob)

1. In Konto B ein Projekt anlegen und beide Repos verbinden: `kobenstein/scenario` und `kobenstein/good-takeoff-intern`. Konto B muss mit demselben GitHub-Konto verbunden sein.
2. In die Projektanweisungen von Konto B den Text aus `good-takeoff-intern/projekt/projektanweisungen.md` kopieren. Darin steht auch der Satz „Du bist Konto B“.
3. Zugänge in der Cloud-Umgebung von Konto B eintragen, Liste in `good-takeoff-intern/projekt/zugaenge.md`. Die Werte trägt Jakob selbst ein, sie stehen in keinem Repo.
4. In den Netzwerk-Einstellungen derselben Umgebung (Projekteinstellungen, Cloud environment, Zahnrad, „Allowed domains“) `productionresultssa0.blob.core.windows.net` erlauben. Dort holt der Endrender die fertigen Teile von GitHub ab. In Konto B seit 27.12.2026 freigegeben. GitHub kann auch eine andere Nummer nehmen (sa0 bis sa19): Dann meldet `cloud_render.mjs` „does not come through from …“, und Claude lässt sich genau diese Adresse mit `update_environment` freigeben. Ohne Freigabe rendert der eigene Rechner alles noch einmal, bei #111 wären das über drei Stunden statt 25 Minuten gewesen.

## So fängt jede Sitzung an (Claude)

1. Beide Repos holen. `good-takeoff-intern/START.md` und `gedaechtnis/MEMORY.md` lesen.
2. `films/belegung/` ansehen. Nur Filme anfassen, bei denen das eigene Konto steht.
3. Modell und Denkstufe prüfen ([regeln/modell.json](../regeln/modell.json), REGELN §10).
4. Skills immer aus `regeln/skills/` lesen, installierte Kopien können fehlen oder älter sein.

Pfade unter `/mnt/project-files/` gibt es nur in Konto A. Kleine Textdateien von dort liegen unter gleichem Pfad im privaten Repo in `projektordner/`. `tools/sync_projektordner.py` in Konto B nicht benutzen.

Die geplanten Aufgaben laufen nur in Konto A. In Konto B nicht noch einmal anlegen, sonst gehen Mails und Kommentare doppelt raus. Einzige Ausnahme ist der Kurs-Kommentar: Bei eigenen Filmen setzt und pinnt ihn Konto B selbst, mit einem einmaligen Termin kurz nach der Sendezeit (Skill `good-takeoff-upload` §4, Lino 27.12.).

## Übergabe Film #111 „AI Insiders: 2027 Will Feel Like 10 Years“

**Stand:** Text, Stimme, Clips, Musik, Untertitel fertig (17:36). Vom Bild stehen Hook und Station 1 bis 4 (12:50). Es fehlen Kritik an Station 2 und 4, Station 5, der Schluss, die zweite Benotung, Geräusche, Render und Upload.

**Modell-Nachweis:** Seit 26.12. deckt er auf dem Branch den ganzen Bildcode ab (207 Dateien) und den Bausatz (21 Dateien). Unveränderter Code gilt damit auch in Konto B als frei. Was Konto B neu schreibt oder ändert, belegt dessen eigene Sitzung. `films/belegung/111.json` steht auf `frei`.

**In Konto B:**
1. In `films/belegung/111.json` Konto B eintragen und mergen.
2. `git fetch origin claude/project-thread-nqphuj && git merge FETCH_HEAD` in den eigenen Branch.
3. Ton, Musik, Clips und Hilfswerkzeuge auspacken, Befehle in `good-takeoff-intern/uebergabe/111/README.md`.
4. `films/111-2027/code/docs/STAND.md` lesen. Dort stehen die Reihenfolge, die bekannten Schwächen, das Einrichten (Bilder der Clips schneiden, Vorschauen rendern) und die Angaben für den Upload. Danach `BAUBRIEF.md` und `MOTION.md` im selben Ordner, die fertigen Aufträge für Agenten liegen in `auftraege/`.
   Der Bausatz ist auf diesem Branch erweitert. Der Film braucht diese Fassung. Auf main kommt sie als eigener Pull Request.
5. Für Upload und Studio-Schritte gilt der Skill `good-takeoff-upload`. Vor dem Einplanen den freien Termin frisch über die YouTube-API prüfen, weil auch Konto A einplant.

## Übergabe Film #110 „The 30 Biggest AI Breakthroughs of 2026“

**Stand:** Text, Stimme, Clips, Musik, Untertitel und Bildliste fertig (21:16). Vom Bild stehen 41 von 287 Bildern (0:00 bis 0:57 und 11:58 bis 14:17), noch ohne Kritik. Es fehlen der Rest der Animation, Geräusche, Render und Upload, geschätzt 35 Stunden.

**In Konto A erledigt:** Die Modell-Sperre ist frei und der Nachweis eingecheckt, auch ohne das Sitzungsprotokoll von Konto A geprüft. Das Material liegt im privaten Repo, die Einrichtung ist in einer frischen Kopie ausprobiert. **Seit 27.12. baut Konto B** (von Lino gestartet), mit Denkstufe high nur für diesen Film: REGELN §10, „Ausnahme Film #110“.

**Dann in Konto B:**
1. In `films/belegung/110.json` Konto B eintragen und mergen. Der ganze Film liegt auf main, ein zweiter Branch muss nicht dazugeholt werden.
2. `films/110-ai-breakthroughs-2026/code/docs/STAND.md` lesen. Dort stehen die Befehle zum Einrichten, die Reihenfolge, der Zeitplan und die bekannten Schwächen. Danach `BAUBRIEF.md` und `MOTION.md` im selben Ordner.
3. Material nach `/tmp/f110/v4` auspacken, wie es `STAND.md` zeigt. Die README im privaten Repo nennt noch einen anderen Ordner, den die Skripte nicht kennen.
4. Die Modell-Sperre beim ersten Lauf mit `--anfang` aufrufen, weil die Sitzung in Konto B jünger ist als der Nachweis.
5. Upload und Termin wie bei #111, Schritt 5. Nicht am Tag direkt neben #118 einplanen, beide Filme erzählen von Riemann und der Lång-Studie.
