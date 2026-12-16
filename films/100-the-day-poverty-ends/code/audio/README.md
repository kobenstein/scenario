# Film 100 · Ton (audio/)

Stimme ElevenLabs v4 (fal `elevenlabs/tts/eleven-v4`, Stimme akQnlreIUIoJxrTrosJj, stability 0.3, similarity 0.75, seed 4301, mp3_44100_128, keine Flüster-Tags, nur ein Regie-Tag `[calm, conversational]` am ersten Take). Musik Lyria 3.5 (ein Track je Kapitelblock, mystisch: Drones, Pads, Klavier, Glas; ohne Chor; Vocals-Stem per Demucs abgezogen). SFX nur aus der sfx-bibliothek/akzent, sparsam und nie unter laufender Sprache. Vorlage: Pipeline von #95.

Ablauf: `make_segments.py` (skript/vo-v3.txt -> segments.json, 37 Takes t00–t36; die vier `>>> CLIP`-Zeilen werden Karten-Takes t05/t13/t18/t24 = C1–C4; Mid-Roll-Fragen per Satzende erkannt, da vo-v3 keine Marker hat) -> Takes über fal (fal_urls.txt) -> `align_ps.py` (pocketsphinx, Wortzeiten) -> `check_takes.py` + Whisper (fal-ai/wizper) -> `clips_wav.py` (Clip-Ton nach clips_cfg.json) -> `build_vo.py` (timing.json, slots.json, vo_master.wav) -> `clips_json.py` (clips.json) -> `mix.py` (-14 LUFS) -> `subs.py` (ASS + SRT).

**Clips (Stand 16.12.):** alle vier sind echte Clips. C1 Lawson, C3 Rajan, C4 Mottley mit Bild; **C2 Blumenstock ist seit 16.12. seine ECHTE STIMME, nur Ton** (The Borgen Project Podcast, kein Video): clips_cfg.json `"audio_only": true`, `file` C2-wide.wav. clips_wav.py schneidet ihn wie die anderen (in/out, Pegel auf die Sprechlautheit der Stimme), `clipwav/C2.json` trägt `"audio_only": true` (tools/final.sh schneidet dafür keine Bilder), clips_json.py legt zusätzlich `env` an (Lautheitshüllkurve des Schnitts, 100 Hz), die im Bild die Stimmlinie des Sprecherbilds schreibt (scenes/clips100.mjs). C2 zählt als Fremdmaterial (clip_check.py), die Musik duckt darunter wie unter jedem Clip. Bis 15.12. war C2 eine Zitatkarte (Sprecher-Take t13, `"card": true`); der Karten-Mechanismus bleibt in build_vo.py / clips_json.py / subs.py für Clips, die nur Karte sein können, wird aber von keinem Slot benutzt.
**Gespleißter Take (16.12.):** `splices.json` + `splice_takes.py`: t14 = erster Satz aus t14.v2 + Rest aus dem abgenommenen t14.v1 (siehe C2 unten). rerun.sh und fetch_work.sh bauen ihn bei jedem Lauf neu und richten ihn aus.

Alles neu bauen (~3 min, braucht ffmpeg, python3 mit numpy + pocketsphinx):
- `bash rerun.sh CLIPDIR` · echte Clips (CLIPDIR = films/100-the-day-poverty-ends/clips/ aus Branch f100-clips, z. B. nach /tmp/claude-0/f100/clips/; nie ins Repo). clips_cfg.json nimmt die `*-wide.mp4` mit eigenem in/out (`file`, `in`, `out`; die gelieferten C*.mp4 enden 0,02–0,13 s nach dem letzten Wort, C3 schneidet das „t“ von „adapt“ ab). Jeder Slot nimmt die Länge seines Clips an, alles danach rückt (Mid-Rolls, Abo-Aufrufe, Kurs-Satz, Endkarte). Clip-Ton wird auf die Sprechlautheit der Stimme gebracht.
- `bash rerun.sh none` · Platzhalter: stumme Slots C1–C4 (Länge = Zitatwörter / 2,6 + 0,3 s; bis 15.12. war C2 dabei eine Karte, Test 15.12.: 654,85 s; seit 16.12. nicht neu getestet).
- `QUOTE_CARDS=1 bash rerun.sh none` · alter Fallback: der Sprecher liest alle vier Karten als normale VO-Takes, keine Clip-Slots (film.mjs findet dann die Zeilen C1–C4 nicht: nicht fürs Bild). t05/t18/t24 sagen noch den alten Fallback-Wortlaut, t13 den neuen Karten-Wortlaut. build_vo-Test 15.12.: 653,33 s.
- **Finals:** immer in `$F100W/out` (Standard /tmp/claude-0/f100/audio/out). Die Kopie in den Lieferordner ist opt-in, weil /mnt/project-files am 15.12. voll war und tools/final.sh rerun.sh selbst aufruft: `F100OUT=/mnt/project-files/scenario/film-100-armut-endet/audio bash rerun.sh CLIPDIR` kopiert nur, wenn jeder Nicht-Karten-Slot einen echten Clip hat (`F100OUT_FORCE=1` kopiert immer).
- Neuer Container: `fetch_work.sh` holt Takes (fal_urls.txt), Musik + Vocals-Stems (music_urls.txt; `-` = kein Stem) und SFX nach /tmp/claude-0/f100/audio und richtet aus. rerun.sh ruft es selbst auf, wenn dl/ oder music/M0.mp3 fehlt.

Arbeitsdateien (wav, Takes, Musik, Clips) nur in /tmp/claude-0/f100/, nichts davon im Repo.
Ausgabe: /tmp/claude-0/f100/audio/out/ · mix.wav, mix.m4a, vo.m4a, subtitles.ass, subtitles.srt, f100.srt (= subtitles.srt), timing.json, slots.json, clips.json.

## Stand (16.12.2026) · echte Clips C1–C4 (C2 nur Ton)
Dauer **656,79 s (10:56:24)** (V1 15.12.: 657,90 s; C2 9,82 -> 8,31 s = −1,51 s, neuer t14-Satz +0,40 s), letztes VO-Wort endet 640,79 s, Endkarte **641,79–656,79 s** (15 s, M6 blendet darüber aus).
Mix **-14,0 LUFS, True Peak -1,4 dBTP**, LRA 3,8 (m4a -14,1 LUFS / -1,2 dBTP, LRA 3,8). 1492 Wörter, 153 Sätze, 55 Absätze in timing.json (`quotes` jetzt leer). Untertitel 362 Cues, längster 34.
Clip-Anteil (tools/clip_check.py): 4 Clips, 34,6 s von 657 s = 5,3 % · GRÜN.

## Mid-Roll-Zeitpunkte (Ende der Frage + 0,3 s; Studio m:ss:Frames @30 fps)
| Nr | Frage | Frage-Ende | Sekunden | Studio | Luft danach |
|---|---|---|---|---|---|
| 1 | … and no government sends it. So who does? | 181.16 | 181.46 | 3:01:14 | 1,81 s |
| 2 | So if A.I. takes the bottom rung, how does anyone climb out? | 363.10 | 363.40 | 6:03:12 | 1,77 s |
| 3 | So how does a counter reach zero in a war zone? | 505.25 | 505.55 | 8:25:17 | 1,75 s |
(V1 15.12.: 181.46 / 364.51 / 506.66; MR1 unverändert, MR2 und MR3 −1,11 s.)
In timing.json unter `midrolls` (kit.mjs: `T.MR(1)` … `T.MR(3)`); build_vo.py druckt sie bei jedem Lauf. Platzhalter (`none`): 176.68 / 360.03 / 503.61 s; QUOTE_CARDS=1: 175.92 / 358.18 / 502.09 s.

## Clip-Slots
| ID | Sprecher | Kap. | Slot (s) | Dauer | Ton aus | Quelle | Pegel | Einordnungssatz davor |
|---|---|---|---|---|---|---|---|---|
| C1 | Cina Lawson | 3 | 125.09–136.37 | 11.28 s | C1-wide.mp4 0.12–11.40 | WEF, 23.01.2025, RwikJaG1mWk 0:00.12–0:11.40 | -1,5 dB | Togo's digital minister led the work. |
| C2 | Joshua Blumenstock | 5 | 247.58–255.89 | 8.31 s | C2-wide.wav 3.64–11.95 (**nur Ton**) | The Borgen Project Podcast, 21.12.2025, Spreaker 69157628, 10:20.64–10:28.95 | -7,2 dB | One of the economists behind the study: |
| C3 | Raghuram Rajan | 6 | 342.20–348.70 | 6.50 s | C3-wide.mp4 3.00–9.50 | VoxDev, 10.03.2026, blmDjuoyhg4 17:18.2–17:24.7 | -5,5 dB | He also sees what's coming for those jobs. |
| C4 | Mia Mottley | 8 | 442.08–450.55 | 8.47 s | C4-wide.mp4 3.00–11.47 | EU Debates, 24.09.2026, LmKGndxbFwM 3:55.34–4:03.81 | -9,1 dB + Brumm-Notch | Barbados's prime minister has led a push … |
0,9 s Luft vor und ~1,0 s nach jedem Slot; Musik duckt unter echten Clips zusätzlich 8 dB. Untertitel der Clips per pocketsphinx auf den echten Schnitt gelegt (clips.json `cues`, Sekunden ab Slot-Start); Füllwörter fallen weg (Film-66-Regel: C3 „uh“ bleibt im Ton, nicht im Untertitel).
- C1: Wortlaut „So COVID was a huge opportunity for us because it enabled us to build a platform to distribute digital cash to the poorest of the Togolese.“ Erstes Wort 0,08 s nach Schnitt, Auslauf 0,27 s, nächstes Wort im Original erst bei 11,61.
- C2 (seit 16.12., echte Stimme): „It's not prohibitively expensive to address, but it's something that's like very politically and institutionally difficult.“ Untertitel ohne das Füllwort „like“ (Film-66-Regel), sonst wortgleich: „It's not prohibitively expensive / to address, but it's something / that's very politically / and institutionally difficult.“ Quelle: Episode „How Much Does It Cost to End Global Poverty with Joshua Blumenstock“ (21.12.2025), Ton `ep.mp3` -> `C2-wide.wav` = Episode 617,0–632,0 s (pcm). Schnitt in der Episode 10:20.64–10:28.95: erster Laut 620,79, „difficult“ stimmhaft bis ~628,62, t-Lösung 628,73–628,80, nächstes Wort („In the paper …“) 629,16 -> je ~0,15 s Luft. Keine Musik unter der Sprache (Pausen bei −70 dBFS, Spektrum ohne stehende Töne). Kontext: der Host fragt, wie man Armut beendet, wenn das Geld über Nacht da wäre; „it“ = extreme Armut beenden; direkt danach: „In the paper, our estimates abstract from these political constraints …“ -> nicht aus dem Zusammenhang.
  Wortlaut geprüft mit faster-whisper (lokal, medium.en + large-v3) auf ±15 s Kontext: wortgleich. **„It's“ oder „Is“:** im Kontext hören beide Modelle „It's“ (0,85 / 0,98), auf dem Schnitt allein „is“ (0,96 / 0,90). Lautlich (5-ms-Analyse): [ɪ] 620,79–620,87, stimmhaftes Zischen 620,87–620,93 ohne t-Verschluss, dann „not“ = reduziertes „It's“ [ɪz nɑt]. Untertitel „It's“ (Grammatik); einzeln gehört klingt es wie „Is“.
  **VO danach geändert (ein Satz):** alt „Their number is for the old, lower poverty line.“ -> neu **„The study's number is for the old, lower poverty line.“** („Their“ zeigte nach seiner einzelnen Stimme ohne „our“ und ohne Zahl nicht mehr klar zurück; „the study“ steht im Einordnungssatz.) Neuer Take t14.v2 (fal-Anfrage 01a27f6c-7065-7ae3-bb2e-e01b61c562e3, gleiche Einstellungen, 382 Zeichen ≈ 0,03 $), Whisper wortgleich; davon nur der erste Satz (0–3,625 s, +0,4 dB auf den Pegel des alten Satzes) + der abgenommene Rest von t14.v1 ab 3,225 s, 20-ms-Überblendung in der Pause (0,40 s wie v1, kein Klick): t14 = 26,44 s (v1 26,04 s). vo-v3.txt Zeile 57 und segments.json geändert.
- C3: „AI is coming for service jobs across the world, uh, which means all of us have to adapt.“ „AI“ beginnt 0,10 s nach dem Schnitt, der Anfang lässt sich nicht kürzen. Bild: Split-Screen mit der Moderatorin (links, VoxDev-Logo) bis 4,53 s im Slot = Film **347,84 s**, danach Rajan allein; Vorschlag fürs Bild: bis dahin auf Rajans rechte Hälfte zuschneiden (Quelle 1920×1080).
- C4: „Climate-vulnerable countries pay 1.2 percentage points on average more than other countries to be able to borrow money.“ 120-Hz-Netzbrummen (-36 dBFS in den Pausen) per `af` bandreject 120/240/360 Hz: 120 Hz -34 dB, Pausenpegel -34,8 -> -42,9 dBFS. Zahl geprüft: Buhr, Volz, Donovan, Kling, Lo, Murinde, Pullin (2018), *Climate Change and the Cost of Capital in Developing Countries* (Imperial College Business School / SOAS für UN Environment): Klimaverwundbarkeit verteuerte die Staatsschulden der V20-Länder im Schnitt um 117 Basispunkte (≈ 1,2 Prozentpunkte; Modellwert, Daten 2007–2016).

Lautheit Slot gegen VO davor/danach (EBU R128, je 15 s): vo_master C1 +0,1 · C2 +0,4 · C3 +0,6 · C4 −0,0 LU; im Mix C1 +0,4 · C2 +0,4 · C3 +0,7 · C4 −0,5 LU.
Abo-Aufrufe t11 220.85–231.16, t34 617.01–626.68; Kurs-Satz (t35) 627.49–633.73.

## Sounddesign (sound_plan.json)
Leitmotiv Zähler: glass_hum nach „Then the number stops. Zero.“ (19.9; 0,8 s Atem); boom_soft an den drei Mid-Roll-Fragen (181.28 / 363.22 / 505.37); phone_buzz nach „straight to people's phones.“ (108.4; 0,35 s Atem eingefügt) und „as much as sending a text.“ (208.4); coin nach „Every year.“ (435.2; 0,7 s Atem); shimmer_rings nach „Because they built this.“ (609.4; 1,6 s Pause); screen_off nach „switches it off.“ (638.59; 0,45 s Atem). (Zeiten Stand 16.12.) Keine Betten. mix.py kappt jeden Treffer an der Lücke bis zum nächsten Wort (−50 ms).

## Musik (music/prompts.json, music/cues.json)
Lyria 3.5, 7 Tracks, 3 s Überblendung, je Track flach gepegelt, Ducking −7 dB unter Stimme.
| Track | Kapitel | ab Wort | Lage im Film | Länge roh | Vocals-Stem vs Track |
|---|---|---|---|---|---|
| M0 | 1–2 Hook + one in ten | 0.0 | 0.0–93.2 | 98.8 s | **nicht abgezogen** (Demucs: Inhaltsfilter lehnte ab) |
| M1 | 3 Finding: Togo | Because first, you have to find them | 90.2–185.4 | 103.8 s | −46,4 dB |
| M2 | 4–5 Paying + the price | Family. Migrants send home | 182.4–299.1 | 135.9 s | −33,0 dB (18/135 Frames) |
| M3 | 6 Counter-voice | But most of the poverty … | 296.1–367.3 | 90.8 s | −40,0 dB |
| M4 | 7–8 Floor + who pays | Not with a floor alone | 364.3–475.7 | 127.8 s | −46,9 dB |
| M5 | 9 Last mile | By twenty forty, the counter | 472.7–533.6 | 79.2 s | **−25,2 dB (13/79 Frames)**, abgezogen |
| M6 | 10–11 Big answer + close + Endkarte | So what has to happen … | 530.6–656.8 | 132.8 s | −57,3 dB |
Kein Track muss geloopt werden. Alle Lyria-Prompts gingen beim ersten Versuch durch.

## Prüfungen
- Takes: 37 (t00–t36), keiner fehlt. Pocketsphinx meldet viele CHECKs (bei dieser Stimme üblich); maßgeblich ist Whisper (fal-ai/wizper): ganzer VO am Stück + Einzelprüfung jedes auffälligen Takes, gegen das Skript gelesen.
- Neu erzeugt (max. 2 Wiederholungen je Take; der gesendete Text steht in segments.json `voice`, `text` bleibt Skript):
  - t08 „Family.“ von Whisper verschluckt (v1; v2 identisch) -> v3 „Family...“ (klares Wort + Pause), Whisper hört „Finally“. **v3 genommen.**
  - t36 „In Lomé“ als „In Lumi“ (v1) -> v2 mit IPA /loʊˈmeɪ/, Whisper „Lome“. **v2 genommen.**
  - t13 (Karte C2) mit dem neuen Karten-Wortlaut neu gesprochen (gleiche Einstellungen), Whisper wortgleich. 9,72 s. Seit 16.12. nicht mehr im Film (C2 = echte Stimme); bleibt der Fallback für QUOTE_CARDS=1.
  - t14 v2 (16.12.): erster Satz „The study's number is for the old, lower poverty line.“ neu, in t14 eingespleißt (splices.json), Whisper auf dem gespleißten Take wortgleich.
  - t17 „And A.I. could saw off“: v1 sagt nachweislich „I“ (Formanten: F2 nur tief -> hoch, kein EY-Gleiten; pocketsphinx-Abstand Lesart „A.I.“ vs „I“ +0,004, echte A.I. anderer Takes +0,03 … +0,09). v4 IPA /ˌeɪˈaɪ/: „A.I.“ da, aber „saw“ r-gefärbt (Whisper „soar off“) -> verworfen. **v5 „And A-I could“ genommen**: Whisper „And AI could saw off the bottom of that ladder …“, Abstand +0,165, EY -> AY-Gleiten wie die anderen A.I., „saw“ ohne r. Take 0,63 s länger. Alte Fassungen in /tmp/claude-0/f100/audio/dl/vo-t17.v1-I.mp3 und t17try/.
- Lead-ins geprüft: „Togo's digital minister led the work.“ führt in C1, „Barbados's prime minister has led a push to change how poor countries borrow.“ in C4: keine Änderung nötig.
- Mid-Rolls: Frage beendet den Take, danach 1,75–1,81 s Luft (Bildschnitt), kein Mid-Roll in Clip oder Abo-Aufruf.
- Mix: -14,0 LUFS, True Peak -1,4 dBTP (m4a -14,1 / -1,2), LRA 3,8.
- Untertitel: ASS FontSize 19, Outline 1.4, MarginV 20, max. 34 Zeichen/Zeile (362 Cues, längster 34, keine Überlappung; davon Clips 5 + 4 + 4 + 4), plus .srt. Jahre als Ziffern (2030, 2040, 2050), the mid-2030s, 800 million, $3, 6 cents, 1 in 10, 9 in 10, 1 in 100, 10 days, 12 months, „A.I.“ -> AI; Lomé bleibt.
- Bildcode: film.mjs `rowTimes` findet alle 159 Zeilen (monoton), `T.clip('C1'…'C4')` und `T.MR(1…3)` liefern die neuen Zeiten. tools/shots100.py (Probe in einer Kopie): keine „SENTENCES WITHOUT A ROW“, Zeilen-IDs und Phrasen unverändert.
- fal-Kosten Ton gesamt ≈ 2,13 $ (≈ 1,9 €): TTS ≈ 10,2k Zeichen 0,82 $, Lyria 7 × 0,10 $, Demucs ≈ 0,50 $, Whisper ≈ 0,11 $. Davon Clip-Runde 15.12. ≈ 0,05 $ (t13 + t17 v4/v5 ≈ 530 Zeichen 0,04 $, 3 × Whisper ≈ 0,005 $); C2-Runde 16.12. ≈ 0,03 $ (t14 v2, 382 Zeichen; Whisper lokal mit faster-whisper).

## Ohr-Abnahme
1. t17 v5 „And A-I could saw off the bottom of that ladder“ (330,2 s): A.I. klar, aber ~0,18 s Pause vor „could“; fließt der Satz noch?
2. C2 echte Stimme (247,58–255,89 s): Einstieg nach „One of the economists behind the study:“ und Ausstieg in „The study's number …“ (256,87 s); Raumton-Sprung VO -> Podcast (Podcast-Mikro, −7,2 dB); das „It's“ am Anfang klingt einzeln wie „Is“; der neue Satz „The study's number is for the old, lower poverty line.“ und die Spleißstelle „line. | Scaled up …“ (t14, 260,34 / 260,78 s).
3. Clip-Übergänge C1 125,1 / 136,4 · C3 343,3 / 349,8 · C4 443,2 / 451,7: Schnitt-Anfang und -Ende, Raumton-Sprung VO -> Clip (C1 und C4 haben hörbares Raumrauschen), C3 „uh“.
4. C4 nach dem Notch: klingt die Stimme dünn?
5. t08 „Family...“ (Whisper: „Finally“), Antwort auf Mid-Roll 1.
6. t36 „Lomé“ (IPA-Fassung) und t32 „Lomé and Lagos“.
7. M0 (Hook) ohne Vocals-Abzug: auf stimmähnliche Pads hören; M5 hatte den deutlichsten Vocals-Rest (abgezogen), M2 etwas.
8. SFX-Auswahl ohne Hören gewählt (phone_buzz und screen_off mit `skip` auf den Transienten geschoben).
