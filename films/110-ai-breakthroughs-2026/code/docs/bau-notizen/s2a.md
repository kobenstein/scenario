# Teil 2a (2.01 bis 2.30): Stand für die Bau-Sitzung

- `scenes/s2a.mjs` fügt nur zusammen. Je Platz eine Datei: `s2a_dice` (Fahrt 2.01–2.03), `s2a_die` (der Würfel), `s2a_dish` (2.04, 2.05), `s2a_pharmacy` (2.06), `s2a_tape` (2.07), `s2a_mouth` (2.08, 2.09), `s2a_mirror` (2.10, 2.11), `s2a_bar` (2.12, 2.13), `s2a_basin` (2.14), `s2a_bottle` (2.15, 2.16), `s2a_lineup` (2.17), `s2a_twice` (2.18, 2.19), `s2a_drink` (2.20), `s2a_ward` (2.21 bis 2.23, 2.28), `s2a_germ` (2.24 bis 2.27), `s2a_plaster` (2.29, 2.30). Gemeinsames in `s2a_parts`, Boden in der Tiefe und geworfene Schatten in `s2a_sun` (`lens` gibt für einen Punkt im Raum Bildort und Maßstab, `cast` den Schatten eines Umrisses).
- Farbe: Platz 17 (2.15 bis 2.20) liegt im Abendlicht, Pflaume bis Orange. Davor und danach Blaugrün und Blau. 2.25 ist eine Baugrube bei Nacht unter Arbeitslampen.
- 2.20: Die Flasche richtet sich nach `mouthAt`, dem Mund des geneigten Kopfes. Wer die Haltung ändert, ändert nur `posture`. Die Runden stehen in `plan`, `down` muss dort vor `gone` liegen.
- Übergänge: `way(vorlauf, dauer, draw)`, draw bekommt u und beide Bilder. Bei u=0 steht genau das alte Bild, bei u=1 genau das neue.
- Maße: Würfel zu Beginn 960/400 Radius 210, Pflaster am Ende 1120/470 Radius 150.
- Steht: alle 30 Bilder, `numbers`, `keepsakes`, Geräuschliste (`docs/geraeusche/s2a.md`).
- Ende des Teils: `endOf(s)` in `s2a_plaster` nimmt das Kleinere aus `s.b` und `s.T.MR(3)`, damit das Pflaster vor der Werbepause an seinem Platz ist.
- Helligkeit: `litPlate` in `s2a_parts` zieht alle Wände und Böden mit einem Faktor (0,73) herunter. Ist der Teil zu hell oder zu dunkel, zuerst dort drehen.
