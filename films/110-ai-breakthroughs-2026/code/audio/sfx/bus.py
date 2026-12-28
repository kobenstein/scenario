"""Room for the voice: takes the finished track of a part and fits it under what is said there.

  1. while somebody speaks the sounds step back (DUCK), between 1 and 5 kHz, where speech is understood, a little further (DIP).
     Sounds that hit come up again in every pause of a quarter of a second, the sound of a place (bed) only between sentences and slowly, so that nothing pumps.
  2. no single sound comes closer to a spoken word than HIT, no phrase has less than CLEAR between voice and sounds, over all and between 1 and 5 kHz
  3. in the pauses nothing is louder than TOP under the voice, and no crackle sticks out further than CREST over the loudness of the voice
  4. under an interview there is silence, before an ad break everything is out
"""
import numpy as np

from level import SR, lufs, presence, weighted, windows

DUCK, DIP, BED = -4.0, -3.0, -4.0
HIT, CLEAR = {'hook': 10.0}, {'hook': 15.0}      # dB; the hook may come closer, the rest of the film is calmer
HITS, CLEARS = 12.0, 17.0
TOP, CREST = -1.0, 11.0
RATE = 100                                       # the curves have 100 values a second


def db(x):
    return 10 ** (np.asarray(x, float) / 20)


def runs(words, clips, gap):
    """Words that follow each other within `gap` seconds are one stretch of speech; an interview is one as well."""
    out = []
    for a, b in sorted([(w['s'], w['e']) for w in words] + [(c['start'], c['end']) for c in clips]):
        if out and a - out[-1][1] < gap:
            out[-1][1] = max(b, out[-1][1])
        else:
            out.append([a, b])
    return out


def gate(spans, begin, n, up, down):
    """1 from the start to the end of every span, the slopes lie outside of it. n values, RATE per second."""
    t, y = begin + np.arange(n) / RATE, np.zeros(n)
    for a, b in spans:
        if b + down > begin and a - up < t[-1]:
            y = np.maximum(y, np.clip((t - a + up) / up, 0, 1) * np.clip((b + down - t) / down, 0, 1))
    return y * y * (3 - 2 * y)


def curve(values, n):
    return np.interp(np.arange(n) * RATE / SR, np.arange(len(values)), values).astype(np.float32)[:, None]


def smooth(lower, reach):
    """A lowering in dB that is fully there where it is needed, reached and left within `reach` hundredths of a second."""
    k = 2 * reach + 1
    deep = np.lib.stride_tricks.sliding_window_view(np.pad(lower, reach), k).min(axis=1)
    return np.convolve(np.pad(deep, reach, 'edge'), np.ones(k) / k, 'valid')


def loudness(x, seconds=.1):
    """Loudness in dB for every hundredth of a second, the window lies around it."""
    return np.pad(lufs(windows(x, seconds)), (int(50 * seconds), 2), 'edge')


def fit(part, hits, beds, voice, scale, spoken, words, clips, cuts, begin, end):
    """hits, beds, voice: stereo arrays of the same length that start at `begin`. scale = dB between the scale of the track and the real voice, spoken = loudness of that voice.
    cuts = ad breaks: a part that ends there (end) stays silent, one that has the break inside goes on right after it."""
    n, m = len(voice), len(voice) // (SR // RATE) + 2
    hit, clear = HIT.get(part, HITS), CLEAR.get(part, CLEARS)
    phrases, sentences = runs(words, clips, .24), runs(words, clips, 1.1)
    speaks, talks = gate(phrases, begin, m, .05, .09), gate(sentences, begin, m, .35, .5)
    hits, beds = hits * db(scale), beds * db(scale)
    hits = hits * curve(db(DUCK * speaks), n) - presence(hits) * curve(db(DUCK * speaks) * (1 - db(DIP * speaks)), n)
    beds = beds * curve(db(BED * talks), n) - presence(beds) * curve(db(BED * talks) * (1 - db(DIP * talks)), n)

    said, said_middle = weighted(voice), weighted(presence(voice))
    for band, heard in ((presence, said_middle), (lambda x: x, said)):
        for x, single in ((hits, True), (beds, False)):
            own = band(x)
            level, lower = loudness(weighted(own)), np.zeros(m)
            near = [(max(0, int((a - begin) * RATE)), min(m, int((b - begin) * RATE) + 1)) for a, b in phrases]
            for i, j in near:
                if j - i < 5:
                    continue
                p, q = i * (SR // RATE), min(n, j * (SR // RATE))
                word = lufs(np.sum(heard[p:q] ** 2, axis=1).mean())
                here = level[i:j]
                if single:
                    lower[i:j] = np.minimum(0, word - hit - here)
                mean = 10 * np.log10(np.mean(10 ** ((here + lower[i:j]) / 10)) + 1e-12)
                lower[i:j] += min(0, word - (clear if single else clear + 3) - mean)
            if band is not presence:
                lower = np.minimum(lower, spoken + TOP - level[:len(lower)])
            y = x - own * (1 - curve(db(smooth(np.pad(lower, (0, max(0, m - len(lower))))[:m], 5)), n))
            hits, beds = (y, beds) if single else (hits, y)
    out = hits + beds

    # single crackles: the gain drops for a few milliseconds instead of cutting the wave
    step = SR // 2000
    top = np.abs(out[:n // step * step]).max(axis=1).reshape(-1, step).max(axis=1)
    need = np.minimum(1, db(spoken + CREST) / np.maximum(top, 1e-9))
    held = np.lib.stride_tricks.sliding_window_view(np.pad(need, 4, 'edge'), 9).min(axis=1)
    held = np.convolve(np.pad(held, 4, 'edge'), np.ones(9) / 9, 'valid')
    out = out * np.interp(np.arange(n), (np.arange(len(held)) + .5) * step, held)[:, None]

    quiet = np.ones(m)
    for c in clips:
        quiet *= 1 - gate([(c['start'], c['end'])], begin, m, .35, .25)
    out *= curve(quiet, n)
    for c in cuts:
        k = int((c - begin) * SR)
        if 0 < k < n:
            p = max(0, k - int(.15 * SR))
            out[p:k] *= np.linspace(1, 0, k - p)[:, None]
            if c > end - .5:
                out[k:] = 0
            else:
                out[k:k + SR // 100] *= np.linspace(0, 1, len(out[k:k + SR // 100]))[:, None]
    return out.astype(np.float32)


def margins(effects, music, voice, words, clips, begin, end):
    """Per phrase of this part: (second, voice over the sounds, voice over sounds and music, the same between 1 and 5 kHz, voice over its loudest single sound), in dB"""
    said, fx, rest = weighted(voice), weighted(effects), weighted(effects + music)
    middle = weighted(presence(voice)), weighted(presence(effects + music))
    level = loudness(fx)
    power = lambda x, p, q: 10 * np.log10(np.sum(x[p:q] ** 2, axis=1).mean() + 1e-12)
    out = []
    for a, b in runs(words, clips, .24):
        p, q = int((a - begin) * SR), int((b - begin) * SR)
        if p >= 0 and b < end and q - p > SR // 5:
            v = power(said, p, q)
            out.append((round(a, 2), *(round(float(x), 1) for x in (v - power(fx, p, q), v - power(rest, p, q), power(middle[0], p, q) - power(middle[1], p, q),
                                                                    v - .691 - level[p * RATE // SR:q * RATE // SR].max()))))
    return out
