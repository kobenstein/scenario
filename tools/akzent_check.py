#!/usr/bin/env python3
"""Akzent-Prüfung: Spricht die Erzählstimme in jeder Aufnahme gleich?

Anlass: Zuschauer von #111 hörten bei 1:02 einen „random accent switch up“ (28.12.2026), unter „Model 7 Just Made AI
Discovery Exponential“ stand eine Woche davor dasselbe. ElevenLabs v4 (stability 0.3) entscheidet bei jeder Aufnahme neu,
ob es das r nach einem Vokal spricht (amerikanisch: „first“, „part“, „more“) oder weglässt (britisch). Hörbar wird das an
der Naht zwischen zwei Aufnahmen.

So wird gemessen: Ein gesprochenes r zieht den dritten Formanten (F3) nach unten und dicht an den zweiten. Gezählt werden nur
Wörter, in denen das r nach dem Vokal steht und kein anderes r vorkommt. Jede Vokalart hat eigene Grenzen (geeicht an #111).
Gegenprobe an den Interviewclips von #111: bei den Amerikanern 5 von 6 Wörtern mit r, beim Briten das einzige messbare ohne.
Soll ist „mit r“: So sprechen der Hook und die meisten Aufnahmen unserer Stimme.

Aufruf (braucht ffmpeg und `pip install praat-parselmouth`):
  python3 tools/akzent_check.py <ordner>                 vo-<id>.mp3 und vo-<id>.json aus align_ps.py: gleich nach den Aufnahmen
  python3 tools/akzent_check.py <timing.json> <ton>      fertige Stimme, nur vo_only.wav: Musik in der Mischung verschiebt die Werte

Ausgabe: eine Zeile pro Aufnahme, „mit r“, „ohne r“ oder „unklar“. Ende 0 = keine ohne r, 1 = mindestens eine.
„Ohne r“ neu sprechen lassen, mit dem Tag [American accent] direkt nach [calm, conversational] und neuem seed (bei #117 trafen
so 10 von 13 beim ersten Mal, nur mit neuem seed 3 von 16), und noch einmal messen, bevor die Zeitachse gebaut wird.
"""
import json
import re
import statistics
import subprocess
import sys
import tempfile
from pathlib import Path

import numpy as np
import parselmouth

VOWELS = "aeiouy"
LEAST_WORDS = 3
CLEAR = 0.45       # so weit muss der Mittelwert einer Aufnahme von der Grenze weg sein

# Vokalart: (Grenze für F3, Grenze für den Abstand F3 − F2) in Hz
LIMITS = {"start": (2180, 430), "force": (1860, 480), "nurse": (1940, 750), "near": (2190, 520), "letter": (2090, 540)}
NURSE = re.compile(r"^(her|were|sir|heard|early|(first|bird|girl|third|thirt|circl|turn|burn|hurt|curv|furn|nurs|surg|work"
                   r"|wor[dlmst]|person|term|cert|germ|serv|earth|earn|learn|search))")


def vowel_kind(word):
    if NURSE.match(word):
        return "nurse"
    if re.search(r"(er|or|ure|ward)(s|ed)?$", word) and len(re.findall(r"[aeiouy]+", word.rstrip("e"))) > 1:
        return "letter"
    if re.search(r"(ear|here|there|their|where|theyre|air|hare|wear|care)", word) and "heart" not in word:
        return "near"
    if "ar" in word:
        return "start"
    return "force" if re.search(r"o+u?r", word) else None


def has_telling_r(word, following, pause):
    """Genau ein r, und zwar nach dem Vokal. Am Wortende zählt es nur vor einer Pause oder einem Konsonanten."""
    if word.count("r") != 1 or word in ("iron", "forward"):
        return False
    i = word.index("r")
    if i == 0 or word[i - 1] not in VOWELS:
        return False
    rest = word[i + 1:]
    if rest in ("", "e"):
        return pause >= .12 or bool(following) and following[0] not in VOWELS + "hrw"
    return rest in ("es", "ed") or rest[0] not in VOWELS


def score(sound, start, end, kind):
    """Unter 0 = r gesprochen, über 0 = r weggelassen. None, wenn zu wenig Stimme zu messen ist."""
    part = sound.extract_part(max(0, start - .05), min(sound.xmax, end + .05), preserve_times=True)
    if part.duration < .12:
        return None
    formants = part.to_formant_burg(time_step=.005, max_number_of_formants=5, maximum_formant=5000)
    pitch = part.to_pitch(time_step=.005, pitch_floor=60, pitch_ceiling=320)
    third, gap = [], []
    for t in np.arange(start + (end - start) * .15, end, .005):
        if pitch.get_value_at_time(t) > 0:
            f2, f3 = formants.get_value_at_time(2, t), formants.get_value_at_time(3, t)
            if f2 == f2 and 1300 < f3 < 3400:
                third.append(f3)
                gap.append(f3 - f2)
    if len(third) < 8:
        return None
    limit_f3, limit_gap = LIMITS[kind]
    return (np.percentile(third, 15) - limit_f3 + np.percentile(gap, 15) - limit_gap) / 500


def load(path):
    with tempfile.TemporaryDirectory() as folder:
        wav = f"{folder}/a.wav"
        subprocess.run(["ffmpeg", "-v", "error", "-i", str(path), "-vn", "-ac", "1", "-ar", "16000", wav], check=True)
        return parselmouth.Sound(wav)


def takes(args):
    """(Name, Beginn im Film, Ton, [(Wort, Anfang, Ende)]) je Aufnahme"""
    if len(args) == 1:
        for file in sorted(Path(args[0]).glob("vo-*.json")):
            voice = file.with_suffix(".mp3")
            if voice.exists():
                yield file.stem[3:], None, load(voice), json.loads(file.read_text())["words"]
        return
    sound, groups = load(args[1]), {}
    for w in json.loads(Path(args[0]).read_text())["words"]:
        groups.setdefault(w["sec"], []).append((w["w"], w["s"], w["e"]))
    for name, words in groups.items():
        yield name, words[0][1], sound, words


def main():
    if len(sys.argv) not in (2, 3):
        sys.exit(__doc__)
    rows = []
    for name, begin, sound, words in takes(sys.argv[1:]):
        plain = [re.sub(r"[^a-z]", "", w[0].lower()) for w in words]
        heard = []
        for i, (text, start, end) in enumerate(words):
            last = i + 1 == len(words)
            pause = 9 if last else words[i + 1][1] - end
            if end - start < .1 or not has_telling_r(plain[i], "" if last else plain[i + 1], pause):
                continue
            kind = vowel_kind(plain[i])
            value = score(sound, start, end, kind) if kind else None
            if value is not None:
                heard.append((value, plain[i]))
        middle = statistics.median(v for v, _ in heard) if len(heard) >= LEAST_WORDS else None
        rows.append((name, begin, middle, heard))
    lists = {"mit r": [], "ohne r": [], "unklar": [], "zu wenige Wörter": []}
    for name, begin, middle, heard in rows:
        if middle is None:
            verdict = "zu wenige Wörter"
        elif abs(middle) <= CLEAR:
            verdict = "unklar"
        else:
            verdict = "mit r" if middle < 0 else "ohne r"
        lists[verdict].append(name)
        at = "" if begin is None else f"{int(begin // 60)}:{int(begin % 60):02}"
        words = " ".join(f"{w}{'−' if v < 0 else '+'}" for v, w in heard[:9])
        number = "" if middle is None else f"{middle:+.2f}"
        print(f"{name:5} {at:>5}  {verdict:16} {number:>6} {'<==' if verdict == 'ohne r' else '   '}  {words}")
    print("\n" + ", ".join(f"{k}: {len(v)}" for k, v in lists.items()))
    print("Neu sprechen lassen (ohne r): " + (" ".join(lists["ohne r"]) or "keine"))
    print("Im Zweifel auch (unklar): " + (" ".join(lists["unklar"]) or "keine"))
    sys.exit(1 if lists["ohne r"] else 0)


if __name__ == "__main__":
    main()
