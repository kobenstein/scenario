# #NN · Working title

Copy this folder to `films/NN-your-title/` (NN = the film's fixed number, the title as on YouTube) and add an entry to
`films/filme.json`. Each file below is a step of the pipeline; the matching file of a real film is linked as an example.

- Video: (follows)
- Scheduled: YYYY-MM-DD 17:00
- Status: stop 1 / stop 2 / stop 3 / build / scheduled / online

| Step | File | Example from a real film |
|---|---|---|
| Stop 1: topic + title | `skript/stopp1-thema-titel.md` | [`films/74…/skript/stopp1-thema-titel-2026-11-23.md`](../../films/74-your-life-in-2050/skript/stopp1-thema-titel-2026-11-23.md) |
| Stop 2: core idea | `skript/stopp2-leitgedanke.md` | [`films/74…/skript/stopp2-lehren-vision-leitgedanke-2026-11-24.md`](../../films/74-your-life-in-2050/skript/stopp2-lehren-vision-leitgedanke-2026-11-24.md) |
| Outline | `skript/geruest-v1.md` | [`films/74…/skript/geruest-v1.md`](../../films/74-your-life-in-2050/skript/geruest-v1.md) |
| Research | `skript/faktenzettel.md`, `skript/clips.json` | [`films/74…/skript/faktenzettel.md`](../../films/74-your-life-in-2050/skript/faktenzettel.md) |
| Script | `skript/text-vN.md`, `skript/vo-vN.txt` (the voice-over only), `skript/kritik-vN.md` | [`films/74…/skript/vo-v3.txt`](../../films/74-your-life-in-2050/skript/vo-v3.txt) |
| Fact-check | `skript/ampelseite.md` | [`films/74…/skript/ampelseite.md`](../../films/74-your-life-in-2050/skript/ampelseite.md) |
| Build plan | `code/docs/MOTION.md`, `code/docs/BAUBRIEF.md`, `code/docs/shots.md` (one row per sentence) | [`films/74…/code/docs/shots.md`](../../films/74-your-life-in-2050/code/docs/shots.md) |
| Animation + audio | `code/` | [`films/74…/code/`](../../films/74-your-life-in-2050/code/) |
| Packaging | `verpackung/youtube.md` (title, description, tags, chapters), thumbnails A/B/C | [`films/74…/verpackung/youtube.md`](../../films/74-your-life-in-2050/verpackung/youtube.md) |

## Starting the code

Don't copy code from an older film, and don't build an engine of your own. Every film is drawn with the shared kit in [`bausatz/`](../../bausatz/README.md), in the
style of film #123: flat editorial shapes, one light, shadows made of grain. `film.mjs` and `scenes/` are the film itself: write them new for every film, anchored on
the rows of `docs/shots.md`.

```bash
npm ci --prefix bausatz                                       # once per machine, at the top of the repo
cd films/NN-your-title/code
python3 ../../../bausatz/shotliste.py --neu                   # voice-over → docs/pictures.tsv, one line per sentence. Fill in type and picture
python3 ../../../bausatz/shotliste.py                         # → docs/shots.md and data/rows.json
node ../../../bausatz/render.mjs --snap all --sheet sheet.jpg # every picture on one sheet
```

Then fill in the three documents in `code/docs/`: `MOTION.md` (the plan), `BAUBRIEF.md` (the brief for every build agent) and `motion-kritik.md` (written by the
critic, who judges by [`bausatz/PRUEFPUNKTE.md`](../../bausatz/PRUEFPUNKTE.md) and the reference pictures in [`bausatz/referenz/`](../../bausatz/referenz/)).

Voice-over and final render only start once the model lock clears them. It reads the real session log and checks that script and animation code were written with
the model and effort named in `regeln/modell.json`. The full rule is in `regeln/REGELN.md` §10.

```bash
python3 tools/modell_sperre.py --film films/NN-your-title --schritt stimme --text skript/vo-vN.txt    # before every voice-over
python3 tools/modell_sperre.py --film films/NN-your-title --schritt render --einstieg code/film.mjs   # after every section and before the final render
```

Commit the `modell-nachweis.json` it writes into the film's folder. With that file, unchanged code is cleared at once, also on GitHub's machines.
The renderer of the kit asks the lock by itself; previews stay free.

The final render runs on up to 20 of GitHub's machines at once, then one command burns in the subtitles and checks the master. Commands and details:
[`bausatz/README.md`, “Endrender und Master”](../../bausatz/README.md#endrender-und-master).

Skip files over 1 MB and third-party media (interview clips, press photos, source PDFs): keep them in your own storage.
