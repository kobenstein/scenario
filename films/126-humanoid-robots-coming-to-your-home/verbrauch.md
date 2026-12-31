# Film 126 · Verbrauch je Schritt

Pflicht seit 24.12.2026 (REGELN, PR #145). Modell und Denkstufe stehen im Sitzungsprotokoll (Parameter des Agenten-Aufrufs und Modell der Antworten).
Was davor nicht mitgeschrieben wurde, steht als „nicht erfasst“. Die ersten fünf Zeilen gehören zur verworfenen 3D-Fassung des Hooks.

| Schritt | Agent | Modell | Denkstufe | Tokens |
|---|---|---|---|---|
| Hook, Fassung 1, mit Filmkit | Bau-Agent | Opus 5.6 | max | nicht erfasst |
| Hook, Kritik Runde 1 | Kritiker | Opus 5.6 | nicht nachgesehen | nicht erfasst |
| Hook, Fassung 2 | Bau-Agent | Opus 5.6 | max | 246.965 |
| Hook, Kritik Runde 2 | Kritiker | Opus 5.6 | max | 299.009 |
| Hook, Fassung 3 | Bau-Agent | Opus 5.6 | max | nicht erfasst (kurz vor dem Schlussbericht gestoppt, Film gerendert) |
| Bewegungsplan, Bildliste, Clip-Schnitt | Hauptsitzung | Opus 5.6 | medium | nicht erfasst |
| CES-Passage neu, Skript v6 | Texter | Opus 5.6 | max | 243.941 |
| Protokollseiten für die Modell-Sperre holen | Helfer | Opus 5.6 | max | 252.388 |
| Bildliste, Bewegungsplan, Baubrief im Stil von #123 | Hauptsitzung | Opus 5.6 | max | nicht erfasst |
| Faktencheck der neuen Sätze in Fassung 6 | Faktenprüfer | Opus 5.6 | max | 274.863 |
| Zuschauer-Kritik an Fassung 6 | Kritiker | Opus 5.6 | max | 340.864 |
| Feste Figuren A, die Maschinen | Bau-Agent | Opus 5.6 | max | 180.576 (vom Wochenlimit gestoppt, unfertig) |
| Feste Figuren B, Hände und Dinge | Bau-Agent | Opus 5.6 | max | 378.858 (vom Wochenlimit gestoppt, unfertig) |
| Feste Figuren C, dein Zuhause | Bau-Agent | Opus 5.6 | max | 324.159 (vom Wochenlimit gestoppt, unfertig) |
| Skript v7 | Texter | Opus 5.6 | max | 258.080 |
| Faktenstand 30.12. | Faktenprüfer | Opus 5.6 | max | 331.787 |
| Bilder gegen #116 und ältere Filme abgleichen | Planer | Opus 5.6 | high | 335.836 |
| Feste Figuren A fertig, die Maschinen | Bau-Agent | Opus 5.6 | high | 363.873 |
| Feste Figuren B fertig, Hände und Dinge | Bau-Agent | Opus 5.6 | high | 266.636 |
| Feste Figuren C fertig, dein Zuhause | Bau-Agent | Opus 5.6 | high | 342.875 |
| Skript v8 | Texter | Opus 5.6 | max | 272.679 |
| Bildliste und Baubrief auf v7 | Planer | Opus 5.6 | high | 284.050 |
| Hook, erste Hälfte (H.01 bis H.10) | Bau-Agent | Opus 5.6 | high | 215.173 |
| Hook, zweite Hälfte (H.11 bis H.23) | Bau-Agent | Opus 5.6 | high | 319.687 |
| Hook, Kritik Runde 1 im neuen Stil, mit Ausbessern | Kritiker | Opus 5.6 | max | 354.196 |
| Station 1a (1.01 bis 1.34) | Bau-Agent | Opus 5.6 | high | 362.721 |
| Station 1b (1.35 bis 1.68) | Bau-Agent | Opus 5.6 | high | 221.574 |
| Station 2a (2.01 bis 2.28) | Bau-Agent | Opus 5.6 | high | 303.789 |

Hauptsitzung seit 24.12., etwa 11:47 Wien auf Denkstufe max. Die Agenten vom 30. und 31.12. haben ihr Modell im Bericht genannt: claude-opus-5-6.

## Übernommener Code

Kein Bild, keine Figur und keine Szene stammt aus einem früheren Film. Gezeichnet wird mit dem gemeinsamen Bausatz `bausatz/`, dessen eigener Nachweis in `bausatz/modell-nachweis.json` liegt.
Die 3D-Fassung des Hooks ist verworfen und gelöscht. Übernommen sind nur die Ton-Skripte in `code/audio/`, sie zeichnen kein Bild.
