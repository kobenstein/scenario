"""Hörfassung Film #132 mit Kokoro (kostenlos). Aufruf im Ordner mit m.onnx und v.bin: python3 hoerfassung_kokoro.py <vo.txt> <aus.wav>"""
import sys, numpy as np, soundfile as sf
from concurrent.futures import ProcessPoolExecutor
SPRICH = {"2063": "twenty sixty-three", "2060s": "twenty sixties", "2050": "twenty fifty", "4%": "four percent", "80%": "eighty percent",
          "\"(Astra's idea)\"": "Astra's idea", "[LÖSUNG]": "", "[MID-ROLL]": ""}
k = None
def run(t):
    global k
    if k is None:
        import onnxruntime as o; from kokoro_onnx import Kokoro
        so = o.SessionOptions(); so.intra_op_num_threads = 1
        k = Kokoro.from_session(o.InferenceSession("m.onnx", so, providers=["CPUExecutionProvider"]), "v.bin")
    return k.create(t.lstrip("@"), voice="am_onyx" if t.startswith("@@") else "am_michael", speed=1.0, lang="en-us")
if __name__ == "__main__":
    s = open(sys.argv[1], encoding="utf-8").read()
    for a, b in SPRICH.items(): s = s.replace(a, b)
    P = [p.strip() for p in s.split("\n\n") if p.strip()]
    with ProcessPoolExecutor(4) as ex: R = list(ex.map(run, P))
    sr = R[0][1]; out = []; t = 0
    for p, (a, _) in zip(P, R):
        print(f"{int(t//60)}:{int(t%60):02d}", p[:60])
        out += [a.astype("float32"), np.zeros(int(.6*sr), "float32")]; t += len(a)/sr + .6
    sf.write(sys.argv[2], np.concatenate(out), sr); print("Dauer", round(t/60, 1), "Min")
