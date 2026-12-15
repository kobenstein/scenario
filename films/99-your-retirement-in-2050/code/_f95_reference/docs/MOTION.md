# Film 95 · „The Road to the Good 2050, Year by Year" · MOTION-Plan (kurz, bindend)

Skills: `anthropic-skills:scenario-motion` (gewinnt bei Konflikt) · `world-class-motion-design` · `fluid-motion-design` ·
`motion-director-gates` · `dataviz` für jede Zahl. REGELN §13 + §14. Schnittliste: `docs/shots.md` (eine Zeile = ein Satz = ein Bild).

## 1 · Absicht
Eine Reise Jahr für Jahr, 2026 → 2050. Der Film zeigt keine Prognose, sondern eine **Karte**: acht Weichen, jede mit Frist und Preisschild.
Gefühl am Ende: *Es ist noch früh, und die erste Weiche steht auf deinem Küchentisch.* Erklärgrafik geplant **66,7 %** (§13.8, Ziel 60–70 %).

## 2 · Leitbild = DIE STRASSE (Thumbnail A)
Eine einzige Straße steigt über sanfte Hügel zu einem goldenen Sonnenaufgang; ganz klein an ihrem Anfang: du im gelben Regenmantel.
`K.roadView(...)`. **Nur 4 Besuche** (§13): H.01 (Einstieg, Wow) · 6.01 (kalt: die Straße daneben, ohne Weiche 2) · 7.09 (Ankunft 2050, Wow) ·
7.39 (Kernsatz, Abend, von oben) → END. Dazwischen nie die volle Leitbild-Straße, sondern ihre Abkömmlinge:
- **Die Straßenkarte** (`K.roadMap`): dieselbe Straße flach als Zeitachse, Jahresmarken, 8 Hebel, Preisschilder. Das Erklär-Rückgrat.
- **Die Weichen**: großer Stellhebel neben der Straße (`K.lever`) + Karte SWITCH n OF 8 · DECIDE BY yyyy (`K.switchCard`). 8 Karten:
  1.01 · 2.01 · 4.01 · 4.12 · 4.14 · 5.07 · 5.11 · 5.19. Nie ein Hebel ohne Nummer.
- **Preisschilder → DEINE RECHNUNG**: jede Weiche hängt ein Schild (`K.priceTag`); in 7.29–7.33 rollen sie zur Rechnung (`K.bill`).
- **Der Küchentisch** (W1, persönliche KI-Einstellungen; `K.kitchenTable`): H.19 / 1.01 (die erste Weiche liegt hier) und 7.10 ff.
  (2050, derselbe Tisch, wärmer), END (das Fenster leuchtet an der Straße).

## 3 · Die Uhr des Films = JAHRESZÄHLER (HUD oben rechts)
`scenes/hud.mjs` → `COUNTER` (gehört dem Lead, komplett): läuft **nur vorwärts**, rollt Jahr für Jahr (.42 s/Jahr): 2026 (H.02) → 2027 (1.01)
→ 2028 (3.01) → 2029 (3.06) → 2030 (3.15) → 2031 (5.01) → 2032 (5.07) → 2035 (5.11) → 2036 (6.01) → 2038/2040/2045 (7.02–7.07) → 2050 (7.09)
→ TODAY unter 2050 (7.35). Belege von heute sind **TAGS** oben links mit Datum (INDIA · 31 DEC 2025), nie der Zähler. Die 2050-Vorschau im
Hook ist eine Karte („A PREVIEW"), der Zähler bleibt dort auf 2026.

## 4 · Farbcode (nie verletzen)
Nacht-Blau/Indigo (Welt) · **Gold** = die gute Richtung, Sonne, Schlüsselwort, Preisschilder · **nur du trägst Gelb** (Regenmantel) ·
**Cyan** = KI/Maschinen (Scheibenkopf mit Cyan-Ring, nie Roboter, nie Auge mit Pupille) · Kalt-Stahl = die Straße ohne Weiche (6.01–6.13) ·
Creme = Typo. **Kein Rot, keine Logos, keine Flaggen, keine Gesichter, keine Roboter.** Länder = Umriss oder Schrift.

## 5 · Bewegungs-DNA
- Flaches Editorial-Grain, 2.5D-Parallaxe (`K.view`, 3–5 Ebenen), alles driftet immer minimal (kein Standbild).
- Vorwärts = nach rechts / in die Tiefe (die Zeit läuft nur vorwärts). Rückblicke nur über Karten, nie Rückwärtsfahrt.
- Hebel umlegen = der eine harte Akzent pro Weiche (Antizipation: kurz zurück, dann satt umlegen, Nachschwingen der Lampe).
- Zahlen nach dataviz: eine Farbe pro Grafik, Nulllinie, direkte Labels, Quelle unten links, jede Zahl ≥ 1,5 s stehen lassen.
- Zitate (K4, K1, K5, K2) = **Quote Cards** (`K.quoteCard95`): Name + Rolle + Quelle, Wörter steigen auf die gesprochenen Zeiten,
  kein Gesicht, kein Logo. Die Karte öffnet sich aus dem Objekt davor und faltet sich in das Objekt danach.

## 6 · Übergänge an den großen Nähten
| Naht | Träger |
|---|---|
| Hook → Teil 1 (1.01) | Portal in das Tablet auf dem Küchentisch → Karte SWITCH 1 |
| MR 1 nach 1.24 (harter Schnitt) | dunkle Lücke unter dem Schreibtisch → leere Fläche der Karte SWITCH 2 |
| MR 2 nach 3.20 (harter Schnitt) | Bodenlinie, in die die Münzlichter sickern → Boden des Haus-Querschnitts (4.01) |
| 2036 (6.01) | Straßenkarte → Leitbild kalt: zweite Straße daneben |
| MR 3 nach 6.13 (harter Schnitt) | Oberkante der Rechnung → Horizont unserer warmen Straße (7.01) |
| 2050 (7.09) | Zähler landet, die Straße erreicht die Sonne (Wow) → ein Fenster → Küchentisch |

Mid-Rolls = harte Schnitte, immer mit Form-Reim (gleiche Form, gleiche Position). Sonst jede Grenze mit Träger (§13.5a).

## 7 · Nicht wiederholen (aus #81, #79, #74, #89/#96/#97/#102, #90, Kanal-Bilder)
Keine Glastür, keine Türen-Straße, kein Türenzähler (#81) · keine Treppe/Leiter als Fortschritt · kein Uhren-Zifferblatt · kein Globus mit
Flaggen · kein Gehirn, keine Platine, keine Roboterhand (Skript H.16 verlangt eine: wir zeigen den Strahl eines Scheibenkopfs, der durch den
Hebel geht) · keine Flaggen (Skript 7.25: Umrisse/Schrift). Vollständige Liste: `docs/shots.md` §4.

## 8 · Gates (vor jedem Bericht)
Kontaktbogen alle 0,33–0,5 s + jede Grenze ansehen · `tools/calm.py`, `tools/smooth.py`, ffmpeg freezedetect, `tools/seam.mjs` ·
Bild-Check §13.14: Figuren aufrecht, keine überlappenden Labels/Wege, Palette streng, nichts Wichtiges unter y 860 (Untertitel),
HUD-Zonen frei (Tag oben links x<960 y<100, Zähler oben rechts x>1500 y<170). Ein Wow pro Abschnitt: H.01, H.10, 7.09.
