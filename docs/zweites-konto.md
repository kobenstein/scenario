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

## So fängt jede Sitzung an (Claude)

1. Beide Repos holen. `good-takeoff-intern/START.md` und `gedaechtnis/MEMORY.md` lesen.
2. `films/belegung/` ansehen. Nur Filme anfassen, bei denen das eigene Konto steht.
3. Modell und Denkstufe prüfen ([regeln/modell.json](../regeln/modell.json), REGELN §10).
4. Skills immer aus `regeln/skills/` lesen, installierte Kopien können fehlen oder älter sein.

Pfade unter `/mnt/project-files/` gibt es nur in Konto A. Kleine Textdateien von dort liegen unter gleichem Pfad im privaten Repo in `projektordner/`. `tools/sync_projektordner.py` in Konto B nicht benutzen.

Die geplanten Aufgaben laufen nur in Konto A. In Konto B nicht noch einmal anlegen, sonst gehen Mails und Kommentare doppelt raus.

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
