# Film #131 „I Asked 3 AIs to End Crime Without Spying“

Stand 30.12.2026. **Skript und Hörfassung fertig, von Konto B an Konto A abgegeben.** Seit 30.12. bei Konto A im Bau.

**Achtung:** Jakob hat den Text noch nicht abgenommen (30.12.: „wart mal ich hab noch garnicht das script abgenommen“). Er hört gerade die Hörfassung im Feedbackraum. Vor seinem Ja keine bezahlte Stimme, ohne sein Ja kein Upload.

**Konto A, fertig am 30.12.**
- Hörfassung, Skript und drei Thumbnails (A Kamera mit Tuch, B Handschellen, C geschlossenes Auge) im Feedbackraum
- Ton-Skripte und vorläufige Zeitachse aus der Probestimme (`code/audio/`)
- Bildliste, 297 Bilder ([shots.md](shots.md), von Hand nur [pictures.tsv](pictures.tsv)), [Bewegungsplan](MOTION.md), [Baubrief](BAUBRIEF.md), Eintrag in `films/MOTIVE.md`

**Läuft:** elf Clip-Abschnitte laden, Wortlaut am Originalton prüfen, 6 bis 8 auswählen und als `[CLIP Cn]` in `skript/vo-v9-clips.txt` setzen.

**Danach:** Jakobs Ja → Stimme → `shotliste.py` neu → `lib/f131_teile.mjs` und Hook → Kritiker → Stationen.

Vorschlag Bildtext: „THE RULE: NO SPYING“.

**Gültiger Sprechtext:** [vo-v9.txt](../../skript/vo-v9.txt), gut 18 Minuten in der Hörfassung (Kokoro), rund 20 bei ruhigem Sprechtempo.

**Erledigt**
- Sechs Gesprächsrunden mit drei KIs ([FRAGEN.md](FRAGEN.md), [gespraeche/](gespraeche/))
- Prüfung an den Quellen ([AUSWERTUNG.md](AUSWERTUNG.md))
- Fünf Kritik-Runden (`skript/kritik-*.md`), [Regel-Check](../../skript/regel-check.md)
- Hörfassung mit kostenloser Stimme, normal und 1,5-fach, nur zum Probehören: privates Repo `good-takeoff-intern`, `uebergabe/131/hoerfassung/`. Neu bauen: `code/audio/hoerfassung_kokoro.py`

**So geht es weiter (Konto A)**
1. In `films/belegung/131.json` als Konto A eintragen, dann Linos Ja zum Skript holen.
2. Clips aus [clips-kandidaten.json](../../skript/clips-kandidaten.json) ansehen, Wortlaut und Rechte prüfen, 5 bis 10 einsetzen. Adressen: privates Repo, `uebergabe/131/`.
3. Mordrate 2026 kurz vor dem Upload neu prüfen (im Skript „looks set for“).
4. Stimme, Bildplan, Bau, Ton, Render nach dem Skill `good-takeoff-pipeline`. Die Marken `[LÖSUNG]` und `[MID-ROLL]` vor der Sprachausgabe entfernen.
5. In die Beschreibung: Claude ist von Anthropic, und die Antworten der KIs sind gekürzt zitiert.

**Beim Bild beachten**
- „Text me when you get home“ ist das Leitmotiv: Anfang, Wendepunkt (Minute 9), Schluss. Beim letzten Mal ohne Angst.
- Keine Küchentische, Bäckereien, Kaffeetassen, Großmütter (Lino, 30.12.).
- Gewalt nie zeigen, Kinder nie als Opfer. Türen, Licht, Telefon genügen.
- Vorwürfe gegen Polizisten sind Vorwürfe: „accused“ und „suspected“ stehen lassen.

**Kosten bisher:** 1,84 Dollar bei fal, nur KI-Befragung ([verbrauch.md](../../verbrauch.md)).
