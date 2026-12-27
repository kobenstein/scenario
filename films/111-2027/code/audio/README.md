# Film 111 · Ton

Text, Stimme, Clips, Musik und Untertitel von „AI Insiders: 2027 Will Feel Like 10 Years“, Fassung v7. 17:35 lang, fünf Werbepausen, sieben Clips (4,7 % der Laufzeit).

`timing.json` ist die Uhr des Films: Jedes Wort, jeder Satz, jeder Clip und jede Werbepause steht dort mit seiner Sekunde. Bild, Geräusche und Untertitel hängen daran.

## Vom Text zum fertigen Ton

| Schritt | Skript | Ergebnis |
|---|---|---|
| Text in Aufnahmen teilen | `make_segments.py` | `segments.json` (44 Aufnahmen, 7 Clip-Plätze) |
| Aufnahmen sprechen lassen | ElevenLabs v4 über fal, Einstellungen unten | `<work>/dl/vo-<id>.mp3` |
| Wortzeiten messen | `align_ps.py segments.json <work>/dl` | `<work>/dl/vo-<id>.json` |
| Aufnahmen prüfen | `check_takes.py`, `hear_takes.py` | Wortlaut, Tempo, abgeschnittene Enden, Flüstern |
| Clip-Ton schneiden | `clips_wav.py <work>/clipwav <clips>` | nach den Schnitten in `clips_cfg.json` |
| Alles auf eine Zeitachse legen | `timeline.py <work>` | `timing.json`, `clips.json`, `vo_only.wav`, `vo_master.wav` |
| Geräusche | `sfx/all.py <work>` (alle Teile) oder `sfx/all.py <work> s4 s6` (nur diese), je Teil eine Liste `sfx/<teil>.json` | `<work>/effects/<teil>.wav`, zusammen `<work>/effects.wav` |
| Geräusche prüfen | `sfx/moments.py <work> s4 s6` | Momente aus `docs/geraeusche-<teil>.md`, zu denen kein Klang da ist |
| Mischen | `mix.py <work>` | `mix.wav`, `mix.m4a` mit −14 LUFS |
| Untertitel | `subs.py <out>` | `subtitles.ass` (eingebrannt), `subtitles.srt` |

Nach einer Änderung an Aufnahmen, Clips oder Pausen genügt `bash rerun.sh <work> <clips>`. Danach `tools/clip_check.py` und `tools/midroll_punkte.py 111` laufen lassen.

## Einstellungen

- **Stimme:** `elevenlabs/tts/eleven-v4`, Stimme akQnlreIUIoJxrTrosJj, stability 0.3, similarity 0.75, Seed 4301. Drei Aufnahmen haben einen anderen Seed (`SEEDS`), zwei eine andere Schreibweise nur für die Stimme (`SPELL`): „McCarry“ für Makary, ein Ausrufezeichen gegen Flüstern.
- **Musik:** sieben Stücke von Lyria 3.5, eins pro Kapitel, Aufträge in `music/prompts.json`. Eine kreisende Figur aus vier Tönen, die erst im letzten Kapitel zur Ruhe kommt. In keinem Stück ist eine Stimme zu hören (gemessen).
- **Pegel:** Musik 12 dB unter der Stimme, 7 dB weniger, wenn jemand spricht, unter Clips noch einmal 8 dB weniger. Geräusche gehören in die Pausen.
- **Clips:** Fremde Musik ist mit Demucs entfernt. In C4 sind zwei Stellen, an denen andere hineinreden, mit Raumton gefüllt.

Audio, Clips und die Adressen der Dateien liegen nicht im Repo, weil es öffentlich ist.
