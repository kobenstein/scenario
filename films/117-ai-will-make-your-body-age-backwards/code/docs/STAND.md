# Stand Film #117 · 29.12.2026, 23:59 (Konto B)

**Gültiges Skript: `skript/vo-v13.txt`**, freigegeben von Lino am 29.12. (v12, v13 = v12 mit fünf Korrekturen aus dem dritten Faktencheck und fünfter Werbepause).

| Teil | Stand |
|---|---|
| Stimme | fertig, 44 Takes. Am Abend 16 neu gesprochen, weil sie britisch klangen, jetzt durchgehend amerikanisch (`code/audio/README.md`, Adressen im privaten Repo `uebergabe/117-ton/`) |
| Mix, Untertitel | fertig bis auf die fünf Interviewclips (stille Platzhalter in echter Länge). Film 17:25,4 |
| Bildplan | `pictures.tsv`, `shots.md`, `MOTION.md`, `BAUBRIEF.md` auf v13 |
| Bilder | Alle Stationen gebaut (A bis G). Kritik Runde 1: A 7, B 6,5, C 7, D 6,5, E 6, G 6,5, alle ausgebessert, C danach umgebaut. Offen: Runde 1 für F, Runde 2 für die anderen, dann die Clips |
| Thumbnails | B „AI CAN REWIND YOUR BODY“ als Hauptbild vorgeschlagen, dazu C und neu „REVERSE AGING: WHAT COMES FIRST?“ (`verpackung/thumbnails.md`) |
| Links zu Life Unlimited | beschlossen (Lino 29.12.), Mitte und Schluss, siehe `verpackung/thumbnails.md`. Im Bild noch einzubauen: 3.31 bis 3.33, S.51, S.52 |

## Danach
1. Stationen bauen (höchstens zwei Bau-Agenten gleichzeitig, Opus 5.6 high), je Station Kritik bis Note 8 (`motion-kritik.md`).
2. Clip-Schnitte aus `uebergabe/117` im privaten Repo (kommen von Konto A), dann `bash code/audio/rerun.sh <clips>`.
3. Endrender auf GitHub (`code/render-job.json`), Master. **Endstand Lino zeigen, erst danach hochladen.**
4. `skript/quellen-beschreibung.md` an v13 anpassen, Simons zwei Videos dazu.
- fal-Grenze 20 Euro pro Film, Liste in `verbrauch.md`.
- `pruefen.mjs` braucht viel Speicher: immer in Stücken von 15 bis 40 s (`--from`, `--to`).
