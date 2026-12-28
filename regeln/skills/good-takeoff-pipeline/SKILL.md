---
name: "good-takeoff-pipeline"
description: "Einstieg für jeden Film-Thread von The Good Takeoff: Ablauf vom Thema bis zum Archiv, die vier Stopps, Autonom-Modus, Release-Rhythmus, Geräte und Repo. Immer zuerst laden, dann regeln/REGELN.md lesen."
---

# Film-Pipeline The Good Takeoff

Jeder Film-Thread lädt zuerst diesen Skill, dann liest er `regeln/REGELN.md` (der Film-Thread, nicht der Texter: fürs Skript gilt der Skill `good-takeoff-skript`) im Repo `kobenstein/scenario` (maßgeblich; den Spiegel `schreibraum/REGELN.md` im Projektordner danach überschreiben).
Bei Widerspruch gilt: neueste Aussage von Jakob > REGELN.md > Skills. Neue Regeln von Jakob sofort mit Datum in REGELN.md, nicht nur ins Gedächtnis.
Fach-Skills: `good-takeoff-thema-titel`, `good-takeoff-skript`, `good-takeoff-thumbnails`, `scenario-motion` (+ `world-class-motion-design`, `fluid-motion-design`, `motion-director-gates`), `good-takeoff-upload`, `wochenanalyse`. Gelesen wird immer die Fassung im Repo (`regeln/skills/<Name>/SKILL.md`), auch von jedem Agenten: Die installierte Kopie kann älter sein.

## Thread
- Zuerst `films/belegung/<Nr>.json` auf main lesen: Nur das eingetragene Konto arbeitet am Film. Fehlt die Datei, eintragen und mergen (`films/belegung/README.md`). Nach jedem Schritt hochladen (REGELN §0.5).
- Titel „#NN Film: <Titel>“. Nummern fortlaufend aus `themen/nummern-liste.md`, nie neu vergeben.
- Checkliste mit allen Schritten posten und abhaken. Pro Film eine Notiz im Projektgedächtnis (Stand, Video-ID, Termin) und eine Zeile in der Projekt-Erinnerung.

## Filmlänge 15–17 Minuten (Jakob 28.12.2026, jeder neue Film)
- Ziel ist ein fertiger Film von 15–17 Minuten (≈ 2.400–2.700 Wörter; REGELN §5.5). Länger, höchstens 25, nur wenn der Stoff es klar trägt, mit Grund im Gerüst. Filme, deren Text am 28.12. schon fertig war, behalten ihre Länge.
- Die Länge kommt nur aus Substanz: höchstens 3–4 große Stationen (REGELN §3.3e), aber 2–3 Szenen pro Station mit mehr Belegen, Beispielen, Clips (5–10) und Tiefe, nie aus Wiederholung oder Füllsätzen (REGELN §5.5a, §3.2a). Trägt ein Thema keine 15 Minuten, wird es schon bei Stopp 1 abgewandelt, nicht gestreckt (REGELN §2.5i).
- Aufbau: Hook, 3–4 Stationen, Ausweg. Ein Motor (Uhr, Countdown, Zählung, Rätsel mit Fortschritt) trägt durch die Mitte (REGELN §3.2); jede Station endet mit einer kleinen Auflösung, danach die neue Frage mit `[MID-ROLL]` (REGELN §3.4b); der Lösungsteil beginnt spätestens bei ~65 %, markiert mit `[LÖSUNG]` (REGELN §3.4a).
- Kurs-Hinweis zweimal: nach dem ersten Abo-Aufruf bei 40–60 % der Laufzeit und nach dem zweiten am Schluss, gleicher Wortlaut (REGELN §3.8).
- Mid-Rolls ungefähr alle 3–4 Minuten: bis 17 min 4, 17–21 min 5, darüber 6 `[MID-ROLL]`-Stellen (REGELN §3.9), im Studio von Hand gesetzt (REGELN §12, `tools/midroll_punkte.py`).
- `tools/regel_check.py` prüft Wortzahl, Clips, Abo-Aufrufe, Kurs-Hinweise, Mid-Roll-Marken und die Lage von `[LÖSUNG]`. Im Bauplan die längere Bauzeit einplanen; der tägliche Release-Slot hat Vorrang (REGELN §15.2a).

## Ablauf (Details REGELN §2–§15)
1. Thema + Titel mit Treffer-Tor, Marktcheck und Haupt-Suchbegriff mit Volumen (Skill `good-takeoff-thema-titel`, REGELN §2.5j, §8.15, §15 Themenfamilien) → **Stopp 1**
2. Leitgedanke (2–3 Varianten) → **Stopp 2**
3. Gerüst für 15–17 Min, 3–4 Stationen à 2–3 Szenen (kein Stopp) → Recherche → **Skript NUR nach Skill `good-takeoff-skript`** (Pflicht, auch autonom; Jakob 23.12.): Staunen-Faktenzettel ≤1 Seite → unabhängiger Texter ohne REGELN → Hook (3 Varianten, Haupttitel) → frische Zuschauer-Kritiker bis Bindung, Staunen und Neuheit über 8 (max. 5 Runden) → Regel-Prüfer mit `tools/regel_check.py` + `tools/ueberschneidung.py` setzt Pflichtteile ein (Suchbegriff, Abo, Kurs, Mid-Rolls, REGELN §3–§6, §16)
4. Thumbnails A/B/C (Skill `good-takeoff-thumbnails`, sofort nach Drive „#NN Titel/2 Thumbnails“) + Modell-Sperre fürs Skript (Abschnitt Modelle) + Kokoro-Hörfassung (15–17 Min) normal und 1,5-fach in EINER Nachricht, Thumbnails mit Paartitel und Hörfassung mit Skript im Feedbackraum (REGELN §13.13) → **Stopp 3**
5. Faktencheck → Modell-Sperre fürs Skript → ElevenLabs-Stimme, Musik, SFX → Interview-Clips (`tools/clip_check.py`) → Shotliste + Bau nach Skill `scenario-motion` §9, gezeichnet mit dem gemeinsamen Bausatz `bausatz/` im Stil von #123 (Jakob 24.12.; keine eigene Engine, kein 3D, REGELN §13.0): Bewegungsplan und Baubrief aus `template/film/code/docs/`, Bildliste mit `bausatz/shotliste.py` und vor der ersten Szene gegen `films/MOTIVE.md` geprüft, eigene Motive dort eingetragen; ein Bau-Agent pro Station; Motion-Kritiker pro Station nach `bausatz/PRUEFPUNKTE.md` mit getrennten Noten für Stil und eigene Motive, bis die Gesamtnote ≥ 8 ist; Modell-Sperre nach jeder Station; Render erst mit „Motion-Kritik ✓“ und Modell-Sperre FREI; bei knappen Credits Jakob vorher fragen (REGELN §13.16) → Render, Mix, eingebrannte Untertitel (harter Check REGELN §14.4) → Sicherung aus der Originaldatei → Vorschau im Feedbackraum → **Stopp 4**
6. Upload + Einplanen (neu gerenderte Filme nur mit `modell-nachweis.json` im Film-Ordner; Skill `good-takeoff-upload`, Beschreibung/Kapitel/Tags auf den Suchbegriff, Themen-Playlist, Endscreen auf Halter + Playlist, REGELN §12), Studio-Schritte, angepinnter Kanal-Kommentar, 24-h-Wecker (Klickrate unter 6 % → Thumbnail tauschen), Messpunkte 48 h / Tag 7 / 14 / 21 (REGELN §15), Archiv mit fünf Haken, Film in `films/MOTIVE.md` nach „Zuletzt erschienen“ schieben.

**SKILL-CHECK NACH JEDEM SKILL (Jakob 16.12.):** Jedes Mal, wenn ein Skill benutzt wurde (Fach-Skill oder dieser hier), direkt danach prüfen, ob er wirklich befolgt wurde:
1. Den Skill neu öffnen (nicht aus dem Gedächtnis) und jeden Schritt, jede Pflichtprüfung und jede Regel abhaken: ✓ erledigt, ✗ nicht erledigt, – trifft nicht zu (mit Grund). Dazu die passenden REGELN-Abschnitte.
2. Jedes ✗ wiederholen und ausbessern, dann erneut prüfen, bis alles ✓ oder – ist. Nur wenn ein Werkzeug fehlt oder ein Filter blockt, bleibt ein ✗ stehen und wird Jakob beim Namen genannt.
3. Erst danach geht etwas an Jakob. Jede Nachricht mit Ergebnis aus einem Skill trägt die Zeile „Skill-Check: X von Y erfüllt, offen: …“.
Gilt auch für Nachbesserungen nach Feedback (z. B. neue Thumbnail-Runde: ganzer Skill-Ablauf, nicht nur schnell neu generieren) und im Autonom-Modus.

Nach Stopp 3 ohne Zwischenstand durchbauen. Bei jedem Stopp eine Marktcheck-Tabelle (ähnliche Filme, Aufrufe, Abos, Datum) und ein Satz, warum genau das geklickt wird.
Bei Feedback „nur minimal ändern“ Text und Storytelling nicht umschreiben, nur das Benannte.

## Autonom-Modus (Jakob 27.11.)
Schreibt Jakob „autonom“ oder „stelle alles autonom fertig“, entfallen alle vier Stopps: an jeder Stelle die eigene Empfehlung, alle Prüfungen laufen (Marktcheck, Regel-Check, Faktencheck, Clip-Check, Beschreibungs-Check), Einplanen am nächsten freien Slot 17:00 Wien inklusive Studio-Schritten und Archiv. Halt nur bei Faktencheck rot, Urheberrechtsanspruch, nicht freigegebenem Sponsor-Block, falschem YouTube-Kanal oder fehlendem Master. Ergebnis mit je einem Satz Begründung pro Entscheidung melden. Der Skill-Check läuft auch hier, die Zeile „Skill-Check: X von Y“ steht in der Endmeldung.

## Rhythmus
- 1 Film pro Tag, fester Slot 17:00 Wien, lückenlos. Freigegebene Filme selbst einplanen und die Release-Slots in der Projekt-Erinnerung nachziehen.
- Ein Film baut, der nächste schreibt; nie zwei Filme parallel voll bauen.
- Lehren jedes Films sofort in REGELN.md oder den passenden Skill, mit Datum.

## Modelle
Gefordert ist, was in `regeln/modell.json` steht: heute Opus 5.6 (`claude-opus-5-6`) mit Denkstufe max, für jeden Schritt (Jakob 23. und 24.12.; Fable 5.2 nirgends mehr). **Film #110 läuft auf high,** mit kleinerer zweiter Benotung und billigerem Modell-Nachweis (Lino 27.12., REGELN §10 „Ausnahme Film #110“): Wo unten „max“ steht, gilt dort „high“. **#116 läuft auch auf high,** sonst ohne Abweichung (Jakob 27.12., REGELN §10 „Ausnahme Film #116“). Ob ein Film eine Ausnahme hat, steht in `regeln/modell.json` unter `film_ausnahmen`.
1. **Zu Beginn** `get_session` ohne Angaben aufrufen. Steht die Hauptsitzung nicht auf dem geforderten Modell und auf max, stellt sich der Thread zuerst selbst um (`switch_model`, `set_effort_level`) und prüft das mit `get_session`. Erst dann startet der erste Agent.
2. **Jeder Agenten-Aufruf** setzt die Parameter `model: "opus"` und `effort: "max"`: Recherche, Texter, Hook, Kritiker, Bau, Animationscode, Motion-Kritik, Hilfs-Agenten. „max“ im Brief-Text zählt nicht (so passiert bei #113). `model: "opus"` übernimmt die Version der Hauptsitzung (bei #111 lief so Opus 5.5), darum Punkt 1; nach dem ersten Agenten in den Verbrauchsdaten nachsehen, welches Modell wirklich lief.
3. **Sparsam arbeiten** (Lino 28.12., REGELN §10): Protokollseiten holt die Hauptsitzung selbst oder ein Agent auf `effort: "low"`, das ist die einzige Ausnahme von Punkt 2. Keine Textkritik mehr, sobald alle drei Noten über 8 sind. Die zweite Benotung der Animation sieht nur Geändertes, die fünf schwächsten Szenen und die Funde der Prüfskripte.
4. **Verbrauch:** in `films/NN-titel/verbrauch.md` je Schritt eine Zeile mit Schritt, Agent, Modell, Denkstufe, Tokens.
5. **Modell-Sperre** (`tools/modell_sperre.py`, Befehle in REGELN §10): vor der Hörfassung, vor der ElevenLabs-Stimme, nach jeder fertigen Station und vor dem Endrender. Löst sie aus, stellt sich der Thread ohne Rückfrage selbst um, prüft das, lässt die genannten Teile wirklich neu machen und startet die Sperre noch einmal. Umstellen allein macht Altes nicht gültig. Jakob wird nur gefragt, wenn das Umstellen scheitert (Jakob 24.12.). `modell-nachweis.json` wird eingecheckt.

## Geräte und Ablage
- Bauen bevorzugt in der Cloud. Am iMac nur auf der externen Platte „Jakob - 6A“ (Ordner `2026_TheGoodTakeoff`), nie Desktop, Downloads oder /tmp. Vor einer „offline“-Meldung die Geräteliste prüfen.
- Studio-Schritte per Remote Control + Claude in Chrome am iMac; nur eine Studio-Sitzung gleichzeitig.
- Master: Drive „#NN Titel/1 Film“ (Pflicht) + Sicherung auf 6A, Prüfsumme gleich. Originale nie löschen ohne Vergleich.

## Repo `kobenstein/scenario` (öffentlich)
- `regeln/REGELN.md` (maßgeblich), `regeln/skills/` (Kopien aller Kanal-Skills, bei Änderungen mitziehen), `tools/` (Prüfskripte), `bausatz/` (gemeinsamer Zeichen-Bausatz im Stil von #123: Anleitung, Prüfpunkte, Referenzbilder), `template/film/` (leerer Film-Ordner mit Vorlagen für Bewegungsplan, Baubrief und Motion-Kritik), `films/MOTIVE.md` (welches Bild welchem Film gehört), `films/NN-titel/{skript,code,verpackung}`, `films/filme.json` (neuer Film = neuer Eintrag), `analyse/` (Wochenläufe, Logbuch, Learnings).
- Nie Secrets, keine fremden Clips oder Dateien über 1 MB auf main, keine Umsatzzahlen. Eigene PRs ohne Konflikt selbst mergen; Branches löschen und Ordner umbauen nur mit Jakob.
