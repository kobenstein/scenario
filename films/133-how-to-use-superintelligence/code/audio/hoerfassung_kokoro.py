"""Hörfassung Film #133 mit Kokoro (kostenlos). Aufruf im Ordner mit m.onnx und v.bin:
python3 hoerfassung_kokoro.py <vo.txt> <aus.wav> [zeiten.json]
Die Originaltöne [CLIP Cn] spricht eine Ersatzstimme, im Film kommen dort die echten Aufnahmen hin.
Fertige Absätze liegen in cache/, nach einer Textänderung werden nur die neuen gesprochen."""
import sys, json, os, hashlib, numpy as np, soundfile as sf
from concurrent.futures import ProcessPoolExecutor
CLIPS = {
 "C1": ("am_puck", "The point is not to fix crashes. The point is to make sure the app never crashes, which is a very subtle but important distinction."),
 "C2": ("af_bella", "There is a world where your dating concierge could go and date for you, with other dating concierge. Truly."),
 "C3": ("am_onyx", "Otherwise we shouldn't be spending this kind of money, because I'm not that interested in space."),
 "C4": ("am_onyx", "I believe that this nation should commit itself to achieving the goal, before this decade is out, of landing a man on the moon and returning him safely to the earth."),
 "C5": ("am_eric", "He was the last link in this chain, going back at least thirty-five hundred years."),
 "C6": ("am_fenrir", "Whoever wins S.I., whoever wins super intelligence, wins. That's the group that wins."),
}
SPRICH = {"D. A. Henderson": "D.A. Henderson"}
PAUSE = [("You nod.", 1.4), ("Who gets their electricity from the dam?", 1.3), ("No cases discovered.", 2.2), ("Which river?", 1.0), ("So what do you really want?", 1.2)]
k = None
def run(a):
    global k
    v, t = a
    c = "cache/" + hashlib.md5((v + "|" + t).encode()).hexdigest() + ".npy"
    if os.path.exists(c): return np.load(c), 24000
    if k is None:
        import onnxruntime as o; from kokoro_onnx import Kokoro
        so = o.SessionOptions(); so.intra_op_num_threads = 1
        k = Kokoro.from_session(o.InferenceSession("m.onnx", so, providers=["CPUExecutionProvider"]), "v.bin")
    x, sr = k.create(t, voice=v, speed=1.0, lang="en-us"); os.makedirs("cache", exist_ok=True); np.save(c, x.astype("float32")); return x, sr
if __name__ == "__main__":
    s = open(sys.argv[1], encoding="utf-8").read()
    P = []
    for p in [p.strip() for p in s.split("\n\n") if p.strip()]:
        if p in ("[MID-ROLL]", "[LÖSUNG]"): continue
        if p == "[pause]": P.append(("", "", p)); continue
        if p.startswith("[CLIP "): v, t = CLIPS[p[6:8]]; P.append((v, t, p)); continue
        t = p.replace("\n", " ")
        for a, b in SPRICH.items(): t = t.replace(a, b)
        P.append(("am_michael", t, p))
    with ProcessPoolExecutor(4) as ex: R = list(ex.map(run, [(v, t) for v, t, _ in P if t]))
    it = iter(R); sr = R[0][1]; out = []; t = 0; Z = []
    for v, tx, p in P:
        if not tx: n = 1.0; out.append(np.zeros(int(n*sr), "float32")); t += n; continue
        a, _ = next(it); g = .9 if p.startswith("[CLIP") else .55
        for e, n in PAUSE:
            if tx.rstrip('"”').endswith(e.rstrip('"')): g = n
        Z.append({"start": round(t, 2), "ende": round(t+len(a)/sr, 2), "absatz": p})
        out += [a.astype("float32"), np.zeros(int(g*sr), "float32")]; t += len(a)/sr + g
    sf.write(sys.argv[2], np.concatenate(out), sr); print("Dauer", round(t/60, 2), "Min", len(Z), "Absätze")
    if len(sys.argv) > 3: json.dump(Z, open(sys.argv[3], "w"), ensure_ascii=False, indent=0)
