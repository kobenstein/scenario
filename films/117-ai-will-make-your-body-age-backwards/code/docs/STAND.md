# Stand Film #117 · 30.12.2026, 10:30 (Konto B)

**Gültiges Skript: `skript/vo-v13.txt`**, freigegeben von Lino am 29.12. (v12, v13 = v12 mit fünf Korrekturen aus dem dritten Faktencheck und fünfter Werbepause).

| Teil | Stand |
|---|---|
| Stimme | fertig, 44 Takes. Am Abend 16 neu gesprochen, weil sie britisch klangen, jetzt durchgehend amerikanisch (`code/audio/README.md`, Adressen im privaten Repo `uebergabe/117-ton/`) |
| Mix, Untertitel | fertig bis auf die fünf Interviewclips (stille Platzhalter in echter Länge). Film 17:25,4 |
| Bildplan | `pictures.tsv`, `shots.md`, `MOTION.md`, `BAUBRIEF.md` auf v13 |
| Bilder | Alle Stationen gebaut (A bis G), nach Kritik Runde 2 alle bei 8 und frei. Probelauf in voller Qualität (ohne Interviewclips) am 30.12. ganz angesehen, `pruefen.mjs` und `pruefen.py` über den ganzen Film: keine echten Funde. Offen: Clips C3, C4, C14 einsetzen, ihre Übergänge prüfen, Endrender |
| Thumbnails | B „AI CAN REWIND YOUR BODY“ als Hauptbild vorgeschlagen, dazu C und neu „REVERSE AGING: WHAT COMES FIRST?“ (`verpackung/thumbnails.md`) |
| Links zu Life Unlimited | beschlossen (Lino 29.12.), Mitte und Schluss, siehe `verpackung/thumbnails.md`. Im Bild eingebaut (3.31 bis 3.33, S.51, S.52) |

## Danach
1. Clip-Schnitte aus `uebergabe/117` im privaten Repo (kommen von Konto A), dann `bash code/audio/rerun.sh <clips>`.
2. Endrender auf GitHub (`code/render-job.json`), Master. **Endstand Lino zeigen, erst danach hochladen.**
3. GitHub legt die Teile auf wechselnde Speicher (`productionresultssa…`). Den gemeldeten mit `update_environment` freigeben, dann `cloud_render.mjs fetch` noch einmal.
- fal-Grenze 20 Euro pro Film, Liste in `verbrauch.md`.
- `pruefen.mjs` braucht viel Speicher: immer in Stücken von 15 bis 40 s (`--from`, `--to`).
