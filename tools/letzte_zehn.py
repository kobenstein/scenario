#!/usr/bin/env python3
"""Vergleicht einen Film vor dem Upload mit den letzten zehn öffentlichen Langfilmen (REGELN §16.8).

Aufruf:  python3 tools/letzte_zehn.py NN --titel "Titel" [--bildtext "TEXT AUF DEM THUMBNAIL"] [--thumb datei.jpg] [--bis JJJJ-MM-TT]
         --bis = geplanter Sendetag (Standard: heute). Verglichen wird mit den zehn Filmen davor.
Schreibt /tmp/letzte-zehn-NN.md (Tabelle für den Kritiker) und /tmp/letzte-zehn-NN.jpg (alle Thumbnails nebeneinander, braucht Pillow).

Das Skript misst Titel, Einstieg, Schluss, Abo-Satz und Wortlaut. Aufbau und Thumbnail beurteilt ein Mensch oder der Kritiker anhand der Ausgabe.
Exit 0 = nichts gefunden, 2 = mindestens ein harter Treffer. Braucht YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN.
"""
import argparse, datetime as dt, glob, io, json, os, re, sys, urllib.request

HIER = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(HIER)
sys.path.insert(0, HIER)
# Pflicht-Bausteine, die in jedem Film gleich sein dürfen (Kurs-Satz)
ERLAUBT = r"films like this are made|share my knowledge soon|pinned comment"
STOPP = set("a an the of to in is are and or for on your you it its if we our be will by with what why how that this ai".split())


def woerter(t):
    return re.findall(r"[a-z0-9']+", re.sub(r"\ba\.i\.", "ai", t.lower()).replace("artificial intelligence", "ai"))


def saetze(t):
    t = re.sub(r"\bA\.I\.(?=\s+[a-z])", "AI", t)
    return [s for s in re.split(r"(?<=[.!?])[\"”]?\s+", t) if s.strip()]


def sprechtext(ordner):
    """Gesprochener Text: zuerst die Zeitachse des fertigen Tons, sonst die neueste vo-Datei."""
    text = ""
    try:
        w = json.load(open(f"{ordner}/code/audio/timing.json", encoding="utf-8")).get("words")
        k = next((k for k in ("w", "word", "text", "t") if isinstance(w[0].get(k), str)), None)
        text = " ".join(str(x.get(k, "")) for x in w) if k else ""
    except (OSError, ValueError, AttributeError, TypeError, IndexError, KeyError):
        pass
    if len(text.split()) < 600:
        vos = sorted((p for p in glob.glob(f"{ordner}/skript/*vo-v*.txt") if re.search(r"vo-v\d+\.txt$", p)),
                     key=lambda p: int(re.findall(r"vo-v(\d+)", p)[-1]))
        text = open(vos[-1], encoding="utf-8").read() if vos else ""
    text = re.sub(r"\[[^\]]*\]", " ", text)
    text = re.sub(r"(?m)^\s*(#|---|===|<<<<<<<|>>>>>>>).*$", " ", text)
    return re.sub(r"\s+", " ", text).strip()


def folgen(w, n):
    return {tuple(w[i:i + n]) for i in range(len(w) - n + 1)}


def kern(t):
    return " ".join(s for s in saetze(t) if not re.search(ERLAUBT, s, re.I))


def ohne_abo(t):
    return " ".join(s for s in saetze(kern(t)) if not re.search(r"subscribe|this channel|want that too", s, re.I))


def abo_saetze(t):
    return {" ".join(woerter(s)) for s in saetze(t) if re.search(r"this channel|these films exist|superintelligence goes well", s, re.I)}


def letzte_filme(bis, eigene_id, anzahl=10):
    import yt_analytics as y
    tok = y.access_token()
    kanal = y.get(y.DATA + "channels", {"part": "contentDetails", "mine": "true"}, tok)["items"][0]
    liste = kanal["contentDetails"]["relatedPlaylists"]["uploads"]
    ids, seite = [], ""
    while len(ids) < 100:
        r = y.get(y.DATA + "playlistItems", {"part": "contentDetails", "playlistId": liste, "maxResults": 50,
                                             **({"pageToken": seite} if seite else {})}, tok)
        ids += [i["contentDetails"]["videoId"] for i in r["items"]]
        seite = r.get("nextPageToken")
        if not seite:
            break
    videos = []
    for i in range(0, len(ids), 50):
        videos += y.get(y.DATA + "videos", {"part": "snippet,contentDetails,status", "id": ",".join(ids[i:i + 50])}, tok)["items"]
    lang = [v for v in videos if re.search(r"\d+[HM]", v["contentDetails"]["duration"]) and v["id"] != eigene_id]
    raus = []
    for v in lang:
        wann = v["status"].get("publishAt") or v["snippet"]["publishedAt"]
        if v["status"]["privacyStatus"] == "public" or v["status"].get("publishAt"):
            if wann[:10] <= bis:
                raus.append((wann, v))
    return [v for _, v in sorted(raus, key=lambda x: x[0])[-anzahl:]]


def bogen(videos, eigenes, ziel):
    try:
        from PIL import Image
    except ImportError:
        print("Pillow fehlt, kein Thumbnail-Bogen"); return
    bilder = []
    for v in videos:
        url = v["snippet"]["thumbnails"].get("medium", {}).get("url")
        try:
            bilder.append(Image.open(io.BytesIO(urllib.request.urlopen(url).read())).convert("RGB"))
        except Exception as e:  # ein fehlendes Bild darf den Vergleich nicht stoppen
            print("Thumbnail fehlt:", v["id"], e)
    if eigenes:
        bilder.append(Image.open(eigenes).convert("RGB"))
    b, h, sp = 400, 225, 4
    blatt = Image.new("RGB", (b * sp, h * -(-len(bilder) // sp)))
    for i, im in enumerate(bilder):
        blatt.paste(im.resize((b, h)), (b * (i % sp), h * (i // sp)))
    blatt.save(ziel, quality=88)
    print("Thumbnails:", ziel, "(das letzte Bild ist der neue Film)" if eigenes else "")


def main():
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    a.add_argument("nr", type=int); a.add_argument("--titel", required=True)
    a.add_argument("--bildtext", default=""); a.add_argument("--thumb")
    a.add_argument("--bis", default=dt.date.today().isoformat())
    o = a.parse_args()
    os.chdir(REPO)
    filme = json.load(open("films/filme.json", encoding="utf-8"))
    nach_id = {f["video"]: f for f in filme if f.get("video")}
    selbst = next((f for f in filme if f["nr"] == o.nr), {})
    pfade = [f"films/{selbst['ordner']}"] if selbst else [p for p in glob.glob(f"films/{o.nr:02d}-*") if not p.endswith("-assets")]
    neu = sprechtext(pfade[0]) if pfade else ""
    if len(neu.split()) < 300:
        sys.exit(f"Kein Sprechtext für #{o.nr} gefunden")
    alte = letzte_filme(o.bis, selbst.get("video"))

    hart, ungeprueft, zeilen = [], [], []
    nw, nt = woerter(ohne_abo(neu)), woerter(o.titel)
    n_ein, n_aus = nw[:80], nw[-60:]
    for v in alte:
        f = nach_id.get(v["id"], {})
        name = f"#{f.get('nr', '?')}"
        titel, tag = v["snippet"]["title"], (v["status"].get("publishAt") or v["snippet"]["publishedAt"])[:10]
        t = sprechtext(f"films/{f['ordner']}") if f else ""
        treffer = []
        tw = woerter(titel)
        if folgen(nt, 3) & folgen(tw, 3):
            treffer.append("Titel: gleiche Wortfolge „" + " ".join(sorted(folgen(nt, 3) & folgen(tw, 3))[0]) + "“")
        elif [x for x in nt if x not in STOPP][:2] == [x for x in tw if x not in STOPP][:2]:
            treffer.append("Titel: gleicher Anfang")
        jahr = set(re.findall(r"\b20\d\d\b", o.titel)) & set(re.findall(r"\b20\d\d\b", titel))
        if jahr and abs((dt.date.fromisoformat(o.bis) - dt.date.fromisoformat(tag)).days) < 7:
            treffer.append(f"Titel: {jahr.pop()} schon vor weniger als 7 Tagen (§16.1)")
        if len(t.split()) < 300:
            ungeprueft.append(f"{name} {titel}"); anteil = None
        else:
            w = woerter(ohne_abo(t)); g = folgen(nw, 5)
            anteil = 100 * len(g & folgen(w, 5)) / max(1, len(g))
            if anteil > 1:
                treffer.append(f"Text: {anteil:.1f} % gleiche 5-Wort-Folgen")
            for wo, x, z in (("Einstieg", n_ein, w[:80]), ("Schluss", n_aus, w[-60:])):
                gleich = folgen(x, 5) & folgen(z, 5)
                if gleich:
                    treffer.append(f"{wo}: „{' '.join(sorted(gleich)[0])}“")
            gleich = {s for s in abo_saetze(neu) & abo_saetze(t) if len(s.split()) > 6}
            if gleich:
                treffer.append("Abo-Satz wortgleich")
        hart += [f"{name}: {x}" for x in treffer]
        s = saetze(kern(t)) or ["(kein Text im Repo)"]
        zeilen.append((name, tag, titel, " ".join(s[:2]), " ".join(s[-2:]), "–" if anteil is None else f"{anteil:.1f} %", "; ".join(treffer) or "–"))

    s = saetze(kern(neu))
    kopf = f"# #{o.nr} gegen die letzten {len(alte)} Filme, Stand {dt.date.today()}, Sendetag {o.bis}\n\n"
    kopf += "| Film | Datum | Titel | Einstieg | Schluss | gleicher Wortlaut | Treffer |\n|---|---|---|---|---|---|---|\n"
    zeilen.append((f"**#{o.nr} NEU**", o.bis, o.titel + (f" · Bild: {o.bildtext}" if o.bildtext else ""), " ".join(s[:2]), " ".join(s[-2:]), "", ""))
    tab = "\n".join("| " + " | ".join(str(x).replace("|", "/") for x in z) + " |" for z in zeilen)
    urteil = "\n\n## Urteil (trägt der Kritiker ein: anders / ähnlich / gleich, mit einem Satz)\n\n- Einstieg:\n- Aufbau (Stationen, Szenen-Typen, Lösungsteil):\n- Titel:\n- Thumbnail (Bogen ansehen):\n- Schluss:\n"
    ziel = f"/tmp/letzte-zehn-{o.nr}"
    open(ziel + ".md", "w", encoding="utf-8").write(kopf + tab + urteil)
    bogen(alte, o.thumb, ziel + ".jpg")
    print("Tabelle:", ziel + ".md")
    for u in ungeprueft:
        print("NICHT GEPRÜFT (kein Text im Repo):", u)
    for h in hart:
        print("HART ", h)
    print(f"Letzte zehn: {len(hart)} Treffer" + ("" if hart else ", Aufbau und Thumbnail noch ansehen"))
    sys.exit(2 if hart else 0)


if __name__ == "__main__":
    main()
