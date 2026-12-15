# Film 100 · Ton (audio/)

Stimme ElevenLabs v4 (fal `elevenlabs/tts/eleven-v4`, Stimme akQnlreIUIoJxrTrosJj, stability 0.3, similarity 0.75, seed 4301, keine Flüster-Tags, nur ein Regie-Tag `[calm, conversational]` am ersten Take). Musik Lyria 3.5 (ein Track je Kapitelblock, mystisch: Drones, Pads, Klavier, Glas; ohne Chor; Vocals-Stem per Demucs abgezogen). SFX nur aus der sfx-bibliothek/akzent, sparsam und nie unter laufender Sprache. Vorlage: Pipeline von #95.

Ablauf: `make_segments.py` (skript/vo-v3.txt -> segments.json, 37 Takes t00–t36; die vier `>>> CLIP`-Zeilen werden Karten-Takes t05/t13/t18/t24 = C1–C4; Mid-Roll-Fragen per Satzende erkannt, da vo-v3 keine Marker hat) -> Takes über fal (fal_urls.txt) -> `align_ps.py` (pocketsphinx, Wortzeiten) -> `check_takes.py` + Whisper (fal-ai/wizper) -> `build_vo.py` (timing.json, slots.json, vo_master.wav) -> `clips_json.py` (clips.json) -> `mix.py` (-14 LUFS) -> `subs.py` (ASS + SRT).

Alles neu bauen (~3 min, braucht ffmpeg, python3 mit numpy + pocketsphinx):
- `bash rerun.sh none` · Platzhalter: vier stumme Clip-Slots, Länge = Zitatwörter / 2,6 + 0,3 s.
- `bash rerun.sh CLIPDIR` · echte Clips (CLIPDIR mit C1.mp4 … C4.mp4, Branch f100-clips: films/100-the-day-poverty-ends/clips/). Vorher clips_cfg.json nach clips-100.md nachziehen (Wortlaut `transcript`/`cues`/`align`, `src_start`/`src_end`, `source`). Jeder Slot nimmt die Länge seines Clips an, alles danach rückt (Mid-Rolls, Abo-Aufrufe, Kurs-Satz, Endkarte). Erst wenn alle vier echt sind, kopiert rerun.sh die Finals nach /mnt/project-files/scenario/film-100-armut-endet/audio.
- `QUOTE_CARDS=1 bash rerun.sh none` · Fallback: der Sprecher liest die Zitatkarten (Takes t05/t13/t18/t24) statt Clip-Slots. Getestet: 649,35 s, -14,0 LUFS.
- Neuer Container: `fetch_work.sh` holt Takes (fal_urls.txt), Musik + Vocals-Stems (music_urls.txt; `-` = kein Stem) und SFX nach /tmp/claude-0/f100/audio und richtet aus. rerun.sh ruft es selbst auf, wenn dl/ oder music/M0.mp3 fehlt.

Arbeitsdateien (wav, Takes, Musik) nur in /tmp/claude-0/f100/audio, nichts davon im Repo.
Ausgabe: /tmp/claude-0/f100/audio/out/ · mix.wav, mix.m4a, vo.m4a, subtitles.ass, subtitles.srt, f100.srt (= subtitles.srt), timing.json, slots.json, clips.json.

## Stand (15.12.2026) · Platzhalter-Lauf
Dauer **651,86 s (10:51:26)**, letztes VO-Wort 635,86 s, Endkarte **636,86–651,86 s** (15 s, M6 blendet darüber aus).
Mix -14,0 LUFS, True Peak -1,4 dBTP, LRA 3,9 (m4a -14,1 LUFS / -1,0 dBTP). 1491 Wörter, 153 Sätze, 55 Absätze in timing.json.

## Mid-Roll-Zeitpunkte (Ende der Frage + 0,3 s; Studio m:ss:Frames @30 fps), Platzhalter
| Nr | Frage | Frage-Ende | Sekunden | Studio | Luft danach |
|---|---|---|---|---|---|
| 1 | … and no government sends it. So who does? | 176.38 | 176.68 | 2:56:20 | 1,81 s |
| 2 | So if A.I. takes the bottom rung, how does anyone climb out? | 356.74 | 357.04 | 5:57:01 | 1,77 s |
| 3 | So how does a counter reach zero in a war zone? | 500.32 | 500.62 | 8:20:19 | 1,75 s |
In timing.json unter `midrolls` (kit.mjs: `T.MR(1)` … `T.MR(3)`). Mit echten Clips verschieben sich MR 1–3 um die Längendifferenz der Clips davor; rerun.sh schreibt die Tabelle neu (build_vo.py druckt sie). QUOTE_CARDS=1: 175.92 / 354.20 / 498.11 s.

## Clip-Slots (Platzhalter, stumm)
| ID | Sprecher | Kapitel | Slot | Dauer | Einordnungssatz davor | Quelle (unbestätigt) |
|---|---|---|---|---|---|---|
| C1 | Cina Lawson | 3 | 125.09–131.59 | 6.5 s | Togo's digital minister led the work. | WEF RwikJaG1mWk |
| C2 | Joshua Blumenstock | 5 | 242.80–250.40 | 7.6 s | One of the economists behind the study: | UC Berkeley ndjmR5Iwpgs (CC BY) |
| C3 | Raghuram Rajan | 6 | 335.54–342.34 | 6.8 s | He also sees what's coming for those jobs. | VoxDev blmDjuoyhg4 |
| C4 | Mia Mottley | 8 | 435.72–445.62 | 9.9 s | Barbados's prime minister has led a push … | EU Debates LmKGndxbFwM |
0,9 s Luft vor und nach jedem Slot; Musik duckt unter dem Slot zusätzlich 8 dB; Clip-Ton wird auf die Sprechlautheit der Stimme gebracht. Untertitel der Clips stehen schon im Platzhalter-Lauf (clips_cfg.json `cues`, über den Slot verteilt); mit dem echten Schnitt per pocketsphinx auf die Wörter gelegt.
Abo-Aufrufe t11 216.07–226.38, t34 612.08–621.75; Kurs-Satz (t35) 622.56–628.80.

## Sounddesign (sound_plan.json)
Leitmotiv Zähler: glass_hum nach „Then the number stops. Zero.“ (19.9; 0,8 s Atem); boom_soft an den drei Mid-Roll-Fragen; phone_buzz nach „straight to people's phones.“ (108.4; 0,35 s Atem eingefügt) und „as much as sending a text.“ (203.6); coin nach „Every year.“ (428.8; 0,7 s Atem); shimmer_rings nach „Because they built this.“ (604.5; 1,6 s Pause); screen_off nach „switches it off.“ (633.7; 0,45 s Atem). Keine Betten. mix.py kappt jeden Treffer an der Lücke bis zum nächsten Wort (−50 ms).

## Musik (music/prompts.json, music/cues.json)
Lyria 3.5, 7 Tracks, 3 s Überblendung, je Track flach gepegelt, Ducking −7 dB unter Stimme.
| Track | Kapitel | ab Wort | Lage im Film | Länge roh | Vocals-Stem vs Track |
|---|---|---|---|---|---|
| M0 | 1–2 Hook + one in ten | 0.0 | 0.0–93.2 | 98.8 s | **nicht abgezogen** (Demucs: Inhaltsfilter lehnte ab) |
| M1 | 3 Finding: Togo | Because first, you have to find them | 90.2–180.6 | 103.8 s | −46,4 dB |
| M2 | 4–5 Paying + the price | Family. Migrants send home | 177.6–293.2 | 135.9 s | −33,0 dB (18/135 Frames) |
| M3 | 6 Counter-voice | But most of the poverty … | 290.2–360.9 | 90.8 s | −40,0 dB |
| M4 | 7–8 Floor + who pays | Not with a floor alone | 357.9–470.7 | 127.8 s | −46,9 dB |
| M5 | 9 Last mile | By twenty forty, the counter | 467.7–528.6 | 79.2 s | **−25,2 dB (13/79 Frames)**, abgezogen |
| M6 | 10–11 Big answer + close + Endkarte | So what has to happen … | 525.6–651.9 | 132.8 s | −57,3 dB |
Kein Track muss geloopt werden. Alle Lyria-Prompts gingen beim ersten Versuch durch.

## Prüfungen
- Takes: 37 (t00–t36), keiner fehlt. Pocketsphinx meldet viele CHECKs (bei dieser Stimme üblich); maßgeblich ist Whisper (fal-ai/wizper): ganzer VO am Stück + Einzelprüfung jedes auffälligen Takes, gegen das Skript gelesen. C1–C4-Karten korrekt, alle Sätze vorhanden.
- Neu erzeugt (max. 2 Wiederholungen je Take; der gesendete Text steht in segments.json `voice`, `text` bleibt Skript):
  - t08 „Family.“ von Whisper verschluckt (v1; v2 identisch) -> v3 „Family...“ (klares Wort + Pause), Whisper hört „Finally“. **v3 genommen.**
  - t36 „In Lomé“ als „In Lumi“ (v1) -> v2 mit IPA /loʊˈmeɪ/, Whisper „Lome“. **v2 genommen.**
  - t17 „And A.I. could saw off“ in allen drei Fassungen („A.I.“, „A. I.“, „AI“) als „And I could“ -> **v1 behalten**, Ohr-Check.
  - t23 „interest“: im Gesamtlauf „interests“, einzeln korrekt, kein Neuzug.
- Mid-Rolls: Frage beendet den Take, danach 1,75–1,81 s Luft (Bildschnitt), kein Mid-Roll in Clip oder Abo-Aufruf.
- Mix: -14,0 LUFS, True Peak -1,4 dBTP (m4a -14,1 / -1,0), LRA 3,9.
- Untertitel: ASS FontSize 19, Outline 1.4, MarginV 20, max. 34 Zeichen/Zeile (363 Cues, längster 34), plus .srt. Jahre als Ziffern (2030, 2040, 2050), the mid-2030s, 800 million, $3, 6 cents, 1 in 10, 9 in 10, 1 in 100, 10 days, 12 months, „A.I.“ -> AI; Lomé bleibt.
- fal-Kosten Ton gesamt ≈ 2,1 $ (≈ 1,9 €): TTS ≈ 9,7k Zeichen 0,78 $, Lyria 7 × 0,10 $, Demucs ≈ 0,50 $, Whisper ≈ 0,10 $.

## Ohr-Abnahme
1. t17 „And A.I. could saw off the bottom of that ladder“ (Whisper: „And I could“, drei Fassungen). Falls es wirklich „I“ ist: „A.I.“ aus einem anderen Take einschneiden oder Zeile neu sprechen lassen.
2. t08 „Family...“ (Whisper: „Finally“), Antwort auf Mid-Roll 1.
3. t36 „Lomé“ (IPA-Fassung) und t32 „Lomé and Lagos“.
4. M0 (Hook) ohne Vocals-Abzug: auf stimmähnliche Pads hören; M5 hatte den deutlichsten Vocals-Rest (abgezogen), M2 etwas.
5. SFX-Auswahl ohne Hören gewählt (phone_buzz und screen_off mit `skip` auf den Transienten geschoben).
6. Echte Clips: nach `rerun.sh CLIPDIR` jeden clipwav/C*.wav anhören (Anfang/Ende des Schnitts).
