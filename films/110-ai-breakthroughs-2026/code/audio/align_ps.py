#!/usr/bin/env python3
"""Film 110 (from Film 115 / 103 / 95 / 81 / 90 / 79 / 63 / 66) · forced alignment of the ElevenLabs takes with pocketsphinx (offline; fal Whisper results can't be written to disk by the MCP tools).
segments.json + <dl>/vo-<id>.mp3 -> <dl>/vo-<id>.json {words:[[w,start,end]]} with the SCRIPT's words (tags removed, hyphenated words stay ONE word, 'robot-built').
The alignment runs on sub-tokens (split at hyphens); OOV names get ARPAbet pronunciations below. Phones are placed by the Viterbi forced alignment of the
CMU en-us model (10 ms frames); pocketsphinx drops pauses into <sil> entries: word times are the voiced spans. Word end < next start in a gap.
usage: align_ps.py <audio_dir> <dl_dir> [take ids...]"""
import json, re, subprocess, sys
import numpy as np
from pocketsphinx import Decoder, Config, get_model_path
A, DL = sys.argv[1].rstrip('/'), sys.argv[2].rstrip('/'); only = set(sys.argv[3:])
EXTRA = {'elon': 'IY L AA N', 'waitlist': 'W EY T L IH S T', 'superintelligence': 'S UW P ER IH N T EH L AH JH AH N S', 'a_i': 'EY AY', 'anthropic': 'AE N TH R AA P IH K',
         # film 88
         'cleverest': 'K L EH V ER AH S T', 'cloudflare': 'K L AW D F L EH R', "cloudflare's": 'K L AW D F L EH R Z', 'cryptanalysis': 'K R IH P T AH N AE L AH S IH S',
         'cryptographers': 'K R IH P T AA G R AH F ER Z', 'cryptography': 'K R IH P T AA G R AH F IY', 'decrypt': 'D IY K R IH P T', 'elliptic': 'IH L IH P T IH K',
         'logins': 'L AO G IH N Z', 'nsa': 'EH N EH S EY', 'rsa': 'AA R EH S EY', 'openai': 'OW P AH N EY AY', 'passkey': 'P AE S K IY',
         'vaikuntanathan': 'V AY K UH N T AH N AA TH AH N', 'vinod': 'V IH N OW D', 'm_i_t': 'EH M AY T IY',
         # film 90
         'amodei': 'AA M AH D EY', "anthropic's": 'AE N TH R AA P IH K S', 'axios': 'AE K S IY OW S', 'chatgpt': 'CH AE T JH IY P IY T IY', "openai's": 'OW P AH N EY AY Z', 'piqua': 'P IH K W AH',
         # film 81
         'servicenow': 'S ER V IH S N AW',
         # film 95
         'acemoglu': 'AA JH EH M OW L UW', "assistant's": 'AH S IH S T AH N T S', 'daron': 'D AA R AH N', 'deepmind': 'D IY P M AY N D', 'imas': 'IY M AA S',
         'karnataka': 'K AA R N AA T AH K AH', 'nandan': 'N AH N D AH N', 'nilekani': 'N IH L EH K AA N IY', 'weeknight': 'W IY K N AY T',
         # film 103
         'eth': 'IY T IY EY CH', 'gdp': 'JH IY D IY P IY', 'dwarkesh': 'D W AA R K EY SH', 'a_is': 'EY AY Z', 'kaplan': 'K AE P L AH N', 'dario': 'D AA R IY OW',
         'cyberattacks': 'S AY B ER AH T AE K S', 'waitlist': 'W EY T L IH S T', 'superhuman': 'S UW P ER HH Y UW M AH N', 'evaluator': 'IH V AE L Y UW EY T ER',
         # film 115
         'kauderer': 'K AW D ER ER', 'abrams': 'EY B R AH M Z', 'yoon': 'Y UW N', 'zooniverse': 'Z UW N IH V ER S', 'gladstone': 'G L AE D S T OW N', 'conjectures': 'K AH N JH EH K CH ER Z', 'conjecture': 'K AH N JH EH K CH ER', 'mythos': 'M IH TH OW S', 'rabtsevich': 'R AE B T S EH V IH CH', 'numberphile': 'N AH M B ER F AY L', 'serendipity': 'S EH R AH N D IH P IH T IY', 'tao': 'T AW', 'terence': 'T EH R AH N S',
         # film 110 (names are transliterated first: Malmö -> malmo, Lång -> lang, Alpöge -> alpoge)
         'alpoge': 'AE L P OW G EY', 'levent': 'L EH V EH N T', 'coronavirus': 'K ER OW N AH V AY R AH S', 'coronaviruses': 'K ER OW N AH V AY R AH S IH Z',
         'covid': 'K OW V IH D', "fermat's": 'F ER M AA Z', "kyra's": 'K AY R AH Z', 'malmo': 'M AE L M OW', 'pompeii': 'P AA M P EY',
         # film 110, einordnung takes of the clip agent's clips (eC1..eC8)
         'gasper': 'G AA SH P ER', 'begus': 'B EH G UW SH', "waymo's": 'W EY M OW Z', 'tekedra': 'T EH K EH D R AH', 'mawakana': 'M AA W AA K AA N AH',
         'bridson': 'B R IH D S AH N', 'ajit': 'AH JH IH T', 'goenka': 'G OW EH NG K AH'}
SUBST = {'ai': 'a_i', 'mit': 'm_i_t', "ai's": 'a_is'}   # spelled 'A.I.' (cmudict reads 'ai' as a word)
import unicodedata
translit = lambda w: ''.join(c for c in unicodedata.normalize('NFKD', w) if not unicodedata.combining(c))   # Malmö -> Malmo
norm = lambda w: re.sub(r"[^a-z']", '', translit(w).lower().replace('’', "'"))
import os
segs = [s for s in json.load(open(f'{A}/segments.json')) if 'text' in s and os.path.exists(f"{DL}/vo-{s['id']}.mp3")]   # a take without an mp3 (t03: declined by the content filter) is skipped
cfg = Config(hmm=get_model_path('en-us/en-us'), dict=get_model_path('en-us/cmudict-en-us.dict'), lm=None, loglevel='FATAL')
dec = Decoder(cfg)
for w, p in EXTRA.items():
    try: dec.add_word(w, p, False)
    except RuntimeError: pass   # already in cmudict
for s in segs:
    if only and s['id'] not in only: continue
    toks = [w for w in re.sub(r'\[[^\]]*\]', ' ', s['text']).split() if norm(w)]   # script words (hyphens kept)
    sub = []   # (token index, normalised sub-token)
    for i, w in enumerate(toks):
        for p in w.split('-'):
            if norm(p): sub.append((i, SUBST.get(norm(p), norm(p))))
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', f"{DL}/vo-{s['id']}.mp3", '-f', 's16le', '-ac', '1', '-ar', '16000', '-'])
    seg = None
    try:   # OOV words (names) make pocketsphinx refuse the text: then fall back to character-proportional times over the voiced span (energy refinement below snaps them to pauses)
        dec.set_align_text(' '.join(p for _, p in sub))
        dec.start_utt(); dec.process_raw(raw, full_utt=True); dec.end_utt()
        seg = [(x.word, x.start_frame / 100, (x.end_frame + 1) / 100) for x in dec.seg() if x.word not in ('<s>', '</s>', '<sil>', '[NOISE]', '++NOISE++')]
        seg = [x for x in seg if not x[0].startswith('<') and not x[0].startswith('[')]
        if len(seg) != len(sub): seg = None
    except RuntimeError: seg = None
    if seg is None:
        xx = np.abs(np.frombuffer(raw, np.int16).astype(np.float32) / 32768); fr = np.array([xx[i:i + 160].max() for i in range(0, len(xx) - 160, 160)]) > 10 ** (-48 / 20)
        on = np.nonzero(fr)[0]; v0, v1 = on[0] * .01, (on[-1] + 1) * .01
        L = np.cumsum([0] + [len(p) + 1 for _, p in sub]); L = L / L[-1]
        seg = [(p, v0 + (v1 - v0) * L[k], v0 + (v1 - v0) * L[k + 1] - .03) for k, (_, p) in enumerate(sub)]
        print(s['id'], 'FALLBACK proportional timing (OOV)')
    words = []
    for i, w in enumerate(toks):
        ks = [k for k, (ti, _) in enumerate(sub) if ti == i]
        words.append([w, round(seg[ks[0]][1], 3), round(seg[ks[-1]][2], 3)])
    # energy refinement: a word never starts or ends inside a real pause (10-ms RMS frames below -46 dBFS for >= 40 ms)
    x = np.frombuffer(raw, np.int16).astype(np.float32) / 32768
    rms = np.array([np.sqrt(np.mean(x[i:i + 160] ** 2) + 1e-12) for i in range(0, len(x) - 160, 160)])
    quiet = 20 * np.log10(rms) < -46
    runs, i = [], 0
    while i < len(quiet):
        if quiet[i]:
            j = i
            while j < len(quiet) and quiet[j]: j += 1
            if j - i >= 4: runs.append((i * .01, j * .01))
            i = j
        else: i += 1
    for w in words:
        for a, b in runs:
            if a - .005 <= w[1] < b - .005: w[1] = round(min(b, w[2] - .05), 3)   # starts inside a pause -> after it
            if a + .005 < w[2] <= b + .005: w[2] = round(max(a, w[1] + .05), 3)   # ends inside a pause -> before it
    json.dump({'words': words}, open(f"{DL}/vo-{s['id']}.json", 'w'))
    print(s['id'], len(words), 'words, voice', words[0][1], '-', words[-1][2])
