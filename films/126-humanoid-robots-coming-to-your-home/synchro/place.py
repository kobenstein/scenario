#!/usr/bin/env python3
"""Film 126 · lay a dubbed voice under the finished picture.

  place.py <work_dir> <lang> [--words]      --words: only print what the recogniser understood differently, lay nothing

needs  <work_dir>/<lang>/takes.json, vo-<take>.mp3, asr-<take>.json (takes.py, the recordings, hear.py), <lang>.tsv here, ../code/audio/timing.json and ../code/data/rows.json
writes <work_dir>/<lang>/wav/vo_only.wav   the dubbed narrator alone, 48 kHz, as long as the film
       <work_dir>/<lang>/timing.json       {duration, words: [{w, s, e, row}]}
       <work_dir>/<lang>/report.txt        every sentence: where it lies, how far from its picture, how much faster

Every sentence belongs to a row of the film and wants to begin when the picture of that row begins. Where the translation runs long it may begin a little early or late, or be spoken up to
a tenth faster. All of that is weighed for the whole film at once, so that no sentence pays for all the others. It never runs into a clip, and before an ad break the last word is over when
the English one is, because the picture cuts there and the music has to die away first."""
import difflib
import json
import re
import subprocess
import sys
import unicodedata
from pathlib import Path

import numpy as np

HERE = Path(__file__).resolve().parent
FILM = HERE.parent / 'code'
SR = 48000
EARLY, LATE, STEP = -.45, .90, .05                    # s: how far a sentence may lie from its picture
FAST = np.round(np.arange(1.0, 1.1601, .01), 3)       # tempo, 1 = as recorded
LEAST = .10                                           # s: shortest pause between two sentences


def sound(path, rate=SR):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(path), '-f', 'f32le', '-ac', '1', '-ar', str(rate), '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).copy()


def faster(x, r):
    if r < 1.004:
        return x
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', f'atempo={r:.4f}', '-f', 'f32le', '-'], input=x.astype(np.float32).tobytes(), capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).copy()


def speech_level(x):
    """rms of the 50-ms frames within 30 dB of the loud ones, as in code/audio/build_vo.py"""
    h = SR // 20
    f = np.sqrt(np.mean(x[:len(x) // h * h].reshape(-1, h) ** 2, axis=1)) + 1e-9
    d = 20 * np.log10(f)
    return float(np.sqrt(np.mean(f[d > np.percentile(d, 95) - 30] ** 2)))


def plain(text):
    text = unicodedata.normalize('NFC', text.lower()).replace('ß', 'ss')
    return re.sub(r'[^a-z0-9äöüñ]', '', ''.join(c if c in 'äöüñ' else unicodedata.normalize('NFD', c)[0] for c in text))


def word_times(rows, heard):
    """[[row, word, start, end], ...] for the words that should have been said, from the words that were heard; and the differences"""
    said = [[row, w] for row, text in rows for w in text.split() if plain(w)]
    ref = ''.join(plain(w) for _, w in said)
    hyp, when = '', []
    for w, a, b, _ in heard:
        p = plain(w)
        hyp += p
        when += [(a + (b - a) * k / len(p), a + (b - a) * (k + 1) / len(p)) for k in range(len(p))]
    at = [None] * len(ref)
    match = difflib.SequenceMatcher(None, ref, hyp, autojunk=False)
    hits = 0
    for op, a, b, c, d in match.get_opcodes():
        if op == 'equal':
            at[a:b] = when[c:d]
            hits += b - a
        elif b > a:
            t0 = when[c][0] if d > c else when[c - 1][1] if c else 0.0
            t1 = when[d - 1][1] if d > c else when[c][0] if c < len(when) else t0
            at[a:b] = [(t0 + (t1 - t0) * k / (b - a), t0 + (t1 - t0) * (k + 1) / (b - a)) for k in range(b - a)]
    out, k = [], 0
    for row, w in said:
        n = len(plain(w))
        out.append([row, w, at[k][0], at[k + n - 1][1]])
        k += n
    # the differences word by word, for reading
    ref_w, hyp_w = [plain(w) for _, w in said], [plain(w) for w, *_ in heard if plain(w)]
    diff = [(said[a][0] if a < len(said) else '', ' '.join(w for _, w in said[a:b]), ' '.join(hyp_w[c:d])) for op, a, b, c, d in difflib.SequenceMatcher(None, ref_w, hyp_w, autojunk=False).get_opcodes() if op != 'equal']
    return out, hits / len(ref), diff


def pauses(x, words):
    """for every sentence the moment its sound begins and ends, and for every seam the quietest point; x as recorded"""
    h = SR // 200                                     # 5 ms
    env = np.sqrt(np.convolve(np.mean(x[:len(x) // h * h].reshape(-1, h) ** 2, axis=1), np.ones(3) / 3, 'same')) + 1e-9
    level = 20 * np.log10(env)
    top, floor = np.percentile(level, 95), np.percentile(level, 3) + 6
    still = level < max(top - 38, floor)
    order = []
    for row, *_ in words:
        if not order or order[-1] != row:
            order.append(row)
    first = {row: next(w[2] for w in words if w[0] == row) for row in order}
    last = {row: [w[3] for w in words if w[0] == row][-1] for row in order}
    loud = np.flatnonzero(~still)
    edge = {order[0]: [loud[0] * h / SR, None]}
    seams, doubts = [max(0.0, loud[0] * h / SR - .12)], []
    for a, b in zip(order, order[1:]):
        mid = (last[a] + first[b]) / 2
        i, j = int(max(0, min(last[a], mid) - .40) * 200), int((max(first[b], mid) + .40) * 200)
        # the longest stillness, but the nearer one if two are alike; a breath or a rustle in the pause may be a little louder than that
        for under in (38, 34, 30, 27):
            calm, runs, start = level[i:j] < max(top - under, floor), [], None
            for k in range(len(calm) + 1):
                if k < len(calm) and calm[k]:
                    start = k if start is None else start
                elif start is not None:
                    runs.append((i + start, i + k))
                    start = None
            best = max(runs, key=lambda r: (r[1] - r[0]) / 200 - .5 * abs((r[0] + r[1]) / 400 - mid), default=None)
            if best is not None and best[1] - best[0] >= 10:
                break
        else:
            doubts.append(f'{a} | {b}: no clear pause near {mid:.2f} s ({0 if best is None else (best[1] - best[0]) * 5} ms)')
            k = i + int(np.argmin(level[i:j]))
            best = (k, k + 1)
        p, q = best
        edge[a][1], edge[b] = p * h / SR, [q * h / SR, None]
        seams.append((p + int(np.argmin(level[p:q]))) * h / SR)
    edge[order[-1]][1] = (loud[-1] + 1) * h / SR
    seams.append(min(len(x) / SR, edge[order[-1]][1] + .25))
    return order, edge, seams, doubts


def main():
    work, lang = Path(sys.argv[1]), sys.argv[2]
    text = dict(line.split('\t', 1) for line in (HERE / f'{lang}.tsv').read_text(encoding='utf-8').splitlines() if line.strip())
    film, rows = json.loads((FILM / 'audio/timing.json').read_text()), json.loads((FILM / 'data/rows.json').read_text())
    begins = {r['id']: r['start'] for r in rows}
    takes = json.loads((work / lang / 'takes.json').read_text())

    pieces, lowest = [], 1
    for take in takes:
        ids = [r['id'] if isinstance(r, dict) else r for r in take['rows']]
        words, share, diff = word_times([(i, text[i]) for i in ids], json.loads((work / lang / f'asr-{take["id"]}.json').read_text()))
        lowest = min(lowest, share)
        if '--words' in sys.argv:
            print(f'{take["id"]}  {100 * share:.1f} % of the letters' + ''.join(f'\n     {r:5} {a or "–"}  =>  {b or "–"}' for r, a, b in diff))
            continue
        x = sound(work / lang / f'vo-{take["id"]}.mp3')
        order, edge, seams, doubts = pauses(x, words)
        if order != ids:
            raise SystemExit(f'{take["id"]}: sentences missing {set(ids) - set(order)}')
        for d in doubts:
            print(f'{take["id"]}  {d}')
        for k, row in enumerate(order):
            a, b = edge[row]
            pieces.append({'take': take['id'], 'row': row, 'from': seams[k], 'to': seams[k + 1], 'a': a, 'b': b, 'pause': edge[order[k + 1]][0] - b if k + 1 < len(order) else .5,
                           'words': [[w, min(max(s, a), b), min(max(e, a), b)] for r, w, s, e in words if r == row]})
            pieces[-1]['words'][0][1], pieces[-1]['words'][-1][2] = a, b
    if '--words' in sys.argv:
        print(f'{lang}: lowest {100 * lowest:.1f} %')
        return
    # a sentence recorded again replaces the first recording; everything in the order of the film
    pieces = sorted({p['row']: p for p in pieces}.values(), key=lambda p: begins[p['row']])
    for p, q in zip(pieces, pieces[1:]):
        if p['take'] != q['take']:
            p['pause'] = .5
    missing = [r['id'] for r in rows if not r['text'].startswith('[') and r['id'] not in {p['row'] for p in pieces}]
    if missing:
        raise SystemExit(f'not recorded: {missing}')

    # how late may a sentence end, how early may the next one begin
    for k, p in enumerate(pieces):
        p['want'] = begins[p['row']]
        after = pieces[k + 1]['row'] if k + 1 < len(pieces) else None
        limit = [c['start'] - .25 for c in film['clips'] if p['want'] < c['start'] and (after is None or c['start'] < begins[after])]
        limit += [m['question_end'] + .05 for m in film['midrolls'] if p['want'] < m['question_end'] and (after is None or m['question_end'] < begins[after])]
        limit += [film['end_screen']['start'] - .1] if after is None else []
        p['limit'] = min(limit) if limit else None
    offsets = np.round(np.arange(EARLY, LATE + .001, STEP), 3)
    away = np.where(offsets > 0, (offsets / .35) ** 2, (offsets / .25) ** 2)
    hurry = ((FAST - 1) / .05) ** 2
    cost, back = away + np.where(pieces[0]['want'] + offsets < .3, 1e6, 0), []
    for k, p in enumerate(pieces):
        long = p['b'] - p['a']
        lasts = long / FAST
        if p['limit'] is not None:
            over = np.maximum(0, p['want'] + offsets[:, None] + lasts[None, :] - p['limit'])
            c = hurry[None, :] + np.where(over > 0, 1e4 * (1 + over), 0)
            p['speeds'] = c.argmin(axis=1)
            total = cost + c.min(axis=1)
            back.append(np.full(len(offsets), int(total.argmin())))
            # a new beginning after the clip or the ad break: never before the picture
            cost = total.min() + away + np.where(offsets < 0, 1e6, 0)
            continue
        nxt = pieces[k + 1]
        room = nxt['want'] + offsets[None, :, None] - p['want'] - offsets[:, None, None] - lasts[None, None, :]      # pause that is left: [mine, next, tempo]
        short, wide = np.maximum(0, p['pause'] - room), np.maximum(0, room - p['pause'])
        c = hurry + (short / .22) ** 2 + .15 * (wide / .5) ** 2 + np.where(room < LEAST, 1e4 * (1 + LEAST - room), 0)
        p['speeds'] = c.argmin(axis=2)
        total = cost[:, None] + c.min(axis=2)
        back.append(total.argmin(axis=0))
        cost = total.min(axis=0) + away
    state = None
    for k in range(len(pieces) - 1, -1, -1):
        p = pieces[k]
        mine = int(back[k][0 if state is None else state])
        p['tempo'] = float(FAST[p['speeds'][mine] if p['speeds'].ndim == 1 else p['speeds'][mine, state]])
        p['start'] = float(p['want'] + offsets[mine])
        state = mine

    # the sound
    levels = {t['id']: speech_level(sound(work / lang / f'vo-{t["id"]}.mp3')) for t in takes}
    usual = float(np.median(list(levels.values())))
    out, report, words = np.zeros(int(round(film['duration'] * SR)), np.float32), [], []
    raw = {}
    for k, p in enumerate(pieces):
        x = raw.setdefault(p['take'], sound(work / lang / f'vo-{p["take"]}.mp3') * (usual / levels[p['take']]))
        r, long = p['tempo'], (p['b'] - p['a']) / p['tempo']
        p['end'] = p['start'] + long
        before = p['start'] - (pieces[k - 1]['end'] if k else 0)
        behind = (pieces[k + 1]['start'] if k + 1 < len(pieces) else film['duration']) - p['end']
        pre, post = min((p['a'] - p['from']) / r, max(.02, before * .5)), min((p['to'] - p['b']) / r, max(.02, behind * .6), .5)
        y = faster(x[int((p['a'] - pre * r) * SR):int((p['b'] + post * r) * SR)], r).copy()
        i, o = min(len(y) // 4, int(.012 * SR)), min(len(y) // 4, int(min(.05, post) * SR))
        y[:i] *= np.linspace(0, 1, i)
        y[len(y) - o:] *= np.linspace(1, 0, o)
        s = int(round((p['start'] - pre) * SR))
        out[s:s + len(y)] += y[:len(out) - s]
        words += [{'w': w, 's': round(p['start'] + (a - p['a']) / r, 3), 'e': round(p['start'] + (b - p['a']) / r, 3), 'row': p['row']} for w, a, b in p['words']]
        report.append(f'{p["take"]} {p["row"]:5} picture {p["want"]:8.2f}  voice {p["start"]:8.2f} to {p["end"]:8.2f}  {p["start"] - p["want"]:+.2f} s  x{r:.2f}  pause behind {behind:.2f} (spoken {p["pause"]:.2f})' + ('' if p['limit'] is None else f'  must end by {p["limit"]:.2f}') + ('  <- TOO LONG' if p['limit'] is not None and p['end'] > p['limit'] + .02 else '') + ('  <- NO PAUSE' if behind < LEAST - .02 else ''))
    for a, b in zip(words, words[1:]):
        if a['e'] > b['s']:
            a['e'] = max(a['s'] + .02, round(b['s'] - .005, 3))
    target = work / lang / 'wav'
    target.mkdir(exist_ok=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'pcm_s24le', str(target / 'vo_only.wav')], input=out.tobytes(), check=True)
    (work / lang / 'timing.json').write_text(json.dumps({'duration': film['duration'], 'words': words}, ensure_ascii=False, indent=0))
    (work / lang / 'report.txt').write_text('\n'.join(report) + '\n')
    off, speed = np.array([p['start'] - p['want'] for p in pieces]), np.array([p['tempo'] for p in pieces])
    print(f'{lang}: {len(pieces)} sentences · from the picture: middle {np.median(off):+.2f} s, {np.mean(np.abs(off) <= .25) * 100:.0f} % within a quarter of a second, {off.min():+.2f} to {off.max():+.2f} s · '
          f'faster than spoken: {np.mean(speed > 1.004) * 100:.0f} %, over 5 %: {np.sum(speed > 1.05)}, most {speed.max():.2f} · takes levelled by {20 * np.log10(usual / max(levels.values())):+.1f} to {20 * np.log10(usual / min(levels.values())):+.1f} dB · '
          f'broken: {sum("<-" in line for line in report)} · peak {20 * np.log10(np.abs(out).max()):.1f} dBFS')


if __name__ == '__main__':
    main()
