#!/usr/bin/env python3
"""Film 105 (from Film 102 / 103 / 95 / 81 / 90 / 79 / 63) · listen-check of the ElevenLabs takes without ears. Signals per take:
 1) free recognition with the pocketsphinx en-us language model, aligned against the voiced words (difflib): runs of >= MISS words
    the recogniser did not hear are flagged (a dropped or garbled phrase leaves such a run; single misses are normal ASR noise);
 2) the forced alignment of align_ps.py (<dl>/vo-<id>.json): speaking rate (words/min) against the film median (a skipped line runs fast);
 3) cut ends: the voice must start >= 40 ms after the file start and its last frame above -40 dBFS must lie >= 60 ms before the file end,
    and the last 20 ms must be quiet (< -50 dBFS); otherwise the TTS may have clipped a word;
 4) breath / whisper ("Hauch"), per sentence (alignment words up to . ? !), measured on the VOWEL NUCLEI only (20-ms frames within 10 dB of the
    sentence's loudest frame, so s/sh/f do not count): level (power mean), periodicity (median normalised autocorrelation peak at 60-400 Hz)
    and the noise share (energy 3-8 kHz / 100-1500 Hz). A breathy or whispered sentence is quieter, less periodic and noisier than the film's
    median sentence. Score = sum of the three z-scores against all sentences of the film; flagged at score >= 5 with the level >= 2.5 dB
    below the median (film 105 v1: "Superintelligence." +9.3 / -5.4 dB was the clear case; normal sentences stay below +4).
The Whisper check (whisper_check.py) is separate: it compares fal-ai/wizper transcripts with the script and checks that "A.I." is heard.
usage: [NOASR=1] check_takes.py <audio_dir> <dl_dir> [take ids...]"""
import difflib, json, os, re, statistics, subprocess, sys
import numpy as np
from pocketsphinx import Decoder, Config, get_model_path

A, DL = sys.argv[1].rstrip('/'), sys.argv[2].rstrip('/')
only = set(sys.argv[3:])
MISS = 3
norm = lambda w: re.sub(r"[^a-z0-9']", '', w.lower().replace('’', "'")).strip("'")
cfg = Config(hmm=get_model_path('en-us/en-us'), lm=get_model_path('en-us/en-us.lm.bin'), dict=get_model_path('en-us/cmudict-en-us.dict'), loglevel='FATAL')
dec = Decoder(cfg)
segs = [s for s in json.load(open(f'{A}/segments.json')) if 'text' in s and os.path.exists(f"{DL}/vo-{s['id']}.mp3")]
SR = 16000


def pcm(path, sr=SR):
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', path, '-f', 's16le', '-ac', '1', '-ar', str(sr), '-'])
    return raw, np.frombuffer(raw, np.int16).astype(np.float32) / 32768


def frames(x, n):
    k = len(x) // n
    return x[:k * n].reshape(k, n)


def sentence_stats(x, words):
    """per sentence, on the vowel nuclei: level (dB), periodicity, noise share (dB)"""
    out = []
    F = frames(x, 320)                       # 20 ms at 16 kHz
    rms = 20 * np.log10(np.sqrt((F ** 2).mean(1)) + 1e-9)
    spec = np.abs(np.fft.rfft(F * np.hanning(320), axis=1)) ** 2
    fr = np.fft.rfftfreq(320, 1 / SR)
    lo, hi = spec[:, (fr >= 100) & (fr < 1500)].sum(1), spec[:, (fr >= 3000) & (fr < 8000)].sum(1)
    start = 0
    for k, w in enumerate(words):
        if (re.search(r'[.?!]["”’]?$', w[0]) and w[0] not in ('A.I.', 'U.S.')) or k == len(words) - 1:
            a, b = int(words[start][1] / .02), min(int(w[2] / .02) + 1, len(F))
            if b - a >= 5:
                idx = [i for i in range(a, b) if rms[i] > rms[a:b].max() - 10]     # vowel nuclei
                per = []
                for i in idx:
                    f = F[i] - F[i].mean()
                    ac = np.correlate(f, f, 'full')[319:]
                    if ac[0] > 0:
                        per.append(ac[40:267].max() / ac[0])      # lags 2.5-16.7 ms = 60-400 Hz
                out.append({'w0': start, 'w1': k, 'text': ' '.join(x[0] for x in words[start:k + 1]),
                            'level': float(10 * np.log10(np.mean(10 ** (rms[idx] / 10)))), 'period': float(np.median(per)) if per else 0.0,
                            'noise': float(10 * np.log10(hi[idx].sum() / (lo[idx].sum() + 1e-12) + 1e-12))})
            start = k + 1
    return out


rows, allsent = [], []
for s in segs:
    if only and s['id'] not in only:
        continue
    raw, x = pcm(f"{DL}/vo-{s['id']}.mp3")
    voiced = [norm(p) for w in re.sub(r'\[[^\]]*\]', ' ', s.get('voice', s['text'])).split() for p in w.split('-') if norm(p)]
    hyp = voiced
    if not os.environ.get('NOASR'):   # NOASR=1: skip the (slow, noisy) free recognition, e.g. when Whisper already checked the words
        dec.start_utt(); dec.process_raw(raw, full_utt=True); dec.end_utt()
        hyp = [norm(h.word.split('(')[0]) for h in dec.seg() if not h.word.startswith(('<', '[', '+'))]
    sm = difflib.SequenceMatcher(None, voiced, hyp, autojunk=False)
    hit = sum(b.size for b in sm.get_matching_blocks())
    runs, last = [], 0
    for b in sm.get_matching_blocks():
        if b.a - last >= MISS:
            runs.append(' '.join(voiced[last:b.a]))
        last = b.a + b.size
    W = json.load(open(f"{DL}/vo-{s['id']}.json"))['words']
    rate = len(W) / max(1e-3, W[-1][2] - W[0][1]) * 60
    F = frames(x, 160)                       # 10 ms
    lv = 20 * np.log10(np.sqrt((F ** 2).mean(1)) + 1e-9)
    on = np.where(lv > -40)[0]
    head, tail = on[0] * .01, (len(F) - 1 - on[-1]) * .01
    end20 = 20 * np.log10(np.sqrt(np.mean(x[-320:] ** 2)) + 1e-9)
    st = sentence_stats(x, W)
    for q in st:
        q['take'] = s['id']
    allsent += st
    rows.append({'id': s['id'], 'recall': hit / max(1, len(voiced)), 'runs': runs, 'rate': rate, 'head': head, 'tail': tail, 'end20': end20,
                 'dur': len(x) / SR, 'tag': (re.findall(r'^\[([^\]]*)\]', s.get('voice', s['text'])) or [None])[0]})   # the tag the voice got

med_rate = statistics.median(r['rate'] for r in rows)
mL = statistics.median(q['level'] for q in allsent)
mP = statistics.median(q['period'] for q in allsent)
mN = statistics.median(q['noise'] for q in allsent)
sL, sP, sN = (statistics.pstdev(q[k] for q in allsent) or 1 for k in ('level', 'period', 'noise'))
for q in allsent:
    q['score'] = (mL - q['level']) / sL + (mP - q['period']) / sP + (q['noise'] - mN) / sN
print(f"film medians: rate {med_rate:.0f} wpm, sentence level {mL:.1f} dB, periodicity {mP:.2f}, noise share {mN:.1f} dB")
bad = []
for r in rows:
    flags = []
    if r['runs']:
        flags.append('missed ' + ' | '.join(r['runs']))
    if r['rate'] > med_rate * 1.18:
        flags.append(f"fast {r['rate']:.0f} wpm")
    if r['head'] < .04:
        flags.append(f"starts at {r['head']:.2f} s")
    if r['tail'] < .06 or r['end20'] > -50:
        flags.append(f"END CUT? tail {r['tail']:.2f} s, last 20 ms {r['end20']:.0f} dBFS")
    br = []
    for q in allsent:
        if q['take'] != r['id']:
            continue
        if q['score'] >= 5 and q['level'] <= mL - 2.5:
            br.append(f"\"{q['text'][:40]}\" (score {q['score']:+.1f}: {q['level'] - mL:+.1f} dB, per {q['period']:.2f}, noise {q['noise'] - mN:+.1f} dB)")
    if br:
        flags.append('BREATHY? ' + '; '.join(br))
    print(f"{r['id']} {'CHECK' if flags else 'ok':5s} recall {r['recall']:.2f} rate {r['rate']:3.0f} head {r['head']:.2f} tail {r['tail']:.2f} "
          f"end {r['end20']:4.0f} dBFS tag {r['tag'] or '-'}" + (('  ' + ' / '.join(flags)) if flags else ''))
    if flags:
        bad.append(r['id'])
print('CHECK:', ' '.join(bad) if bad else 'none')
top = sorted(allsent, key=lambda q: -q['score'])[:3]
print('highest breath scores:', '; '.join(f"{q['take']} \"{q['text'][:30]}\" {q['score']:+.1f}" for q in top))
json.dump(allsent, open(f'{DL}/sentence_stats.json', 'w'), indent=0)
