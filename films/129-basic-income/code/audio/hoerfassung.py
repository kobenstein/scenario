"""Hörfassung Film #129 mit Kokoro (kostenlos). Im Ordner mit m.onnx und v.bin: python3 hoerfassung.py <vo.txt> <aus.wav>
Clips spricht eine andere Probestimme, im Film kommt dort das Original."""
import re, sys, numpy as np, soundfile as sf
from concurrent.futures import ProcessPoolExecutor
CLIP = {"C1": "af_heart", "C2": "am_onyx", "C3": "am_adam"}
k = None
def run(x):
    t, v = x
    global k
    if t is None: return None
    if k is None:
        import onnxruntime as o; from kokoro_onnx import Kokoro
        so = o.SessionOptions(); so.intra_op_num_threads = 1
        k = Kokoro.from_session(o.InferenceSession("m.onnx", so, providers=["CPUExecutionProvider"]), "v.bin")
    return k.create(t, voice=v, speed=1.0, lang="en-us")
if __name__ == "__main__":
    P = []
    for p in open(sys.argv[1], encoding="utf-8").read().split("\n\n"):
        p = re.sub(r"\[(LÖSUNG|MID-ROLL)\]", "", p).strip()
        if not p: continue
        if p == "[pause]": P.append((None, None)); continue
        m = re.match(r'\[CLIP (C\d)\][^:]*: "(.*)"$', p, re.S)
        P.append((m[2], CLIP[m[1]]) if m else (p, "am_michael"))
    assert not any(t and "[" in t for t, _ in P)
    with ProcessPoolExecutor(4) as ex: R = list(ex.map(run, P))
    sr = R[0][1]; out = []; t = 0
    for (p, _), r in zip(P, R):
        if r is None: out.append(np.zeros(int(1.0*sr), "float32")); t += 1; continue
        print(f"{int(t//60)}:{int(t%60):02d}", p[:60])
        out += [r[0].astype("float32"), np.zeros(int(.6*sr), "float32")]; t += len(r[0])/sr + .6
    sf.write(sys.argv[2], np.concatenate(out), sr); print("Dauer", round(t/60, 1), "Min")
