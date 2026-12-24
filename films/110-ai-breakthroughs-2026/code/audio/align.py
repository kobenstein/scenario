#!/usr/bin/env python3
"""Film 110, Fassung V4 · word times for every voice take.

Forced alignment with pocketsphinx (offline). Reads segments.json and WORK_DIR/dl/vo-<id>.mp3, writes WORK_DIR/dl/vo-<id>.json:
{"key": <key of the recording>, "dur": seconds, "words": [[word, start, end], ...]} with the words exactly as they stand in the script
(a hyphenated word stays one word). After the alignment every edge is snapped out of real pauses, so a cut or a picture change that hangs on a
word never lands in silence.

usage: align.py WORK_DIR [take ids ...]        a take that is already aligned for the same recording is skipped unless its id is given
"""
import json, os, re, subprocess, sys, unicodedata
import numpy as np
from pocketsphinx import Config, Decoder, get_model_path

HERE = os.path.dirname(os.path.abspath(__file__))
WORK, ONLY = sys.argv[1].rstrip('/'), set(sys.argv[2:])
RATE, HOP = 16000, 160                      # 10-ms frames
SILENCE = -46                               # dBFS (RMS); a run of 40 ms below it counts as a pause
PAD = np.random.default_rng(1).integers(-3, 4, RATE // 2).astype(np.int16).tobytes()   # half a second of near silence

# ARPAbet for words the CMU dictionary does not have (names are transliterated first: Lång -> lang)
SAY = {
    'alpoge': 'AE L P OW G EY', 'begus': 'B EH G UW SH', 'gasper': 'G AA SH P ER', 'levent': 'L EH V EH N T', 'goenka': 'G OW EH NG K AH',
    'ajit': 'AH JH IY T', 'tekedra': 'T EH K EH D R AH', 'mawakana': 'M AA W AA K AA N AH', 'rhys': 'R IY S', 'hibbert': 'HH IH B ER T',
    'bridson': 'B R IH D S AH N', 'brownstein': 'B R AW N S T IY N', 'kyra': 'K AY R AH', "kyra's": 'K AY R AH Z', 'lang': 'L AO NG',
    'mrsa': 'EH M AA R EH S EY', 'covid': 'K OW V IH D', 'sars': 'S AA R Z', 'coronavirus': 'K ER OW N AH V AY R AH S',
    'coronaviruses': 'K ER OW N AH V AY R AH S AH Z', 'waymo': 'W EY M OW', "waymo's": 'W EY M OW Z', 'pompeii': 'P AA M P EY',
    'herculaneum': 'HH ER K Y AH L EY N IY AH M', 'riemann': 'R IY M AA N', "riemann's": 'R IY M AA N Z', "fermat's": 'F ER M AA Z', 'fermat': 'F ER M AA',
    'neuralink': 'N UH R AH L IH NG K', 'openai': 'OW P AH N EY AY', "openai's": 'OW P AH N EY AY Z', 'deepmind': 'D IY P M AY N D', "deepmind's": 'D IY P M AY N D Z',
    'anthropic': 'AE N TH R AA P IH K', 'waitlist': 'W EY T L IH S T', 'superintelligence': 'S UW P ER IH N T EH L AH JH AH N S', 'chatbot': 'CH AE T B AA T',
    'chatbots': 'CH AE T B AA T S', 'robotaxi': 'R OW B OW T AE K S IY', 'robotaxis': 'R OW B OW T AE K S IY Z', 'mammogram': 'M AE M AH G R AE M',
    'mammograms': 'M AE M AH G R AE M Z', 'caraway': 'K EH R AH W EY', 'blindsight': 'B L AY N D S AY T', 'wildfires': 'W AY L D F AY ER Z',
    'crinkly': 'K R IH NG K L IY', 'spearmint': 'S P IH R M IH N T', 'livestream': 'L AY V S T R IY M', 'penelope': 'P AH N EH L AH P IY', 'algorithm': 'AE L G ER IH DH AH M',
}


def plain(word):
    """'Lång,' -> 'lang'"""
    w = ''.join(c for c in unicodedata.normalize('NFKD', word) if not unicodedata.combining(c))
    return re.sub(r"[^a-z']", '', w.lower().replace('’', "'")).strip("'") if w.strip("'’") else ''


def takes():
    for s in json.load(open(f'{HERE}/segments.json')):
        if not s.get('clip'):
            yield s


def pcm(path):
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', path, '-f', 's16le', '-ac', '1', '-ar', str(RATE), '-'])
    return raw, np.frombuffer(raw, np.int16).astype(np.float32) / 32768


def pauses(x):
    """[(from, to)] of every stretch of at least 40 ms below SILENCE"""
    n = len(x) // HOP
    level = 20 * np.log10(np.sqrt(np.mean(x[:n * HOP].reshape(n, HOP) ** 2, axis=1)) + 1e-9)
    edge = np.flatnonzero(np.diff(np.concatenate([[0], (level < SILENCE).astype(int), [0]])))
    return [(a / 100, b / 100) for a, b in edge.reshape(-1, 2) if b - a >= 4]


def main():
    lex = get_model_path('en-us/cmudict-en-us.dict')
    known = {re.sub(r'\(\d+\)$', '', line.split(' ', 1)[0]) for line in open(lex, encoding='utf-8', errors='ignore')}
    dec = Decoder(Config(hmm=get_model_path('en-us/en-us'), dict=lex, lm=None, loglevel='FATAL'))
    for w, p in SAY.items():
        if w not in known:
            dec.add_word(w, p, False)
            known.add(w)

    plan = []
    for s in takes():
        words = [w for w in s['script'].split() if plain(w)]
        parts = [(i, plain(p)) for i, w in enumerate(words) for p in re.split(r'[-–—]', w) if plain(p)]
        plan.append((s, words, parts))
    unknown = sorted({p for _, _, parts in plan for _, p in parts if p not in known})
    if unknown:
        raise SystemExit('no pronunciation for: ' + ', '.join(unknown) + '\nadd them to SAY')

    for s, words, parts in plan:
        base = f"{WORK}/dl/vo-{s['id']}"
        key = open(base + '.key').read().strip()
        if ONLY and s['id'] not in ONLY:
            continue
        if not ONLY and os.path.exists(base + '.json') and json.load(open(base + '.json')).get('key') == key:
            continue
        raw, x = pcm(base + '.mp3')
        raw += PAD                              # some takes stop right after the last word; the aligner needs a little room behind it
        dec.set_align_text(' '.join(p for _, p in parts))
        dec.start_utt(); dec.process_raw(raw, full_utt=True); dec.end_utt()
        seg = [(g.start_frame / 100, min((g.end_frame + 1) / 100, len(x) / RATE)) for g in (dec.seg() or []) if g.word[0] not in '<[+']
        if len(seg) != len(parts):
            raise SystemExit(f"{s['id']}: aligned {len(seg)} of {len(parts)} words")
        out = []
        for i, w in enumerate(words):
            own = [k for k, (j, _) in enumerate(parts) if j == i]
            out.append([w, seg[own[0]][0], seg[own[-1]][1]])
        for w in out:
            for a, b in pauses(x):
                if a - .005 <= w[1] < b - .005:
                    w[1] = min(b, w[2] - .05)
                if a + .005 < w[2] <= b + .005:
                    w[2] = max(a, w[1] + .05)
            w[1], w[2] = round(w[1], 3), round(w[2], 3)
        json.dump({'key': key, 'dur': round(len(x) / RATE, 3), 'words': out}, open(base + '.json', 'w'), ensure_ascii=False)
        slow = max((b - a, w) for w, a, b in out)
        print(f"{s['id']}  {len(out):3d} words  {out[0][1]:.2f}-{out[-1][2]:.2f} of {len(x) / RATE:.2f} s  longest word {slow[1]} {slow[0]:.2f} s")


main()
