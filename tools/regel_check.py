#!/usr/bin/env python3
"""Prüft ein Off-Text-Skript (vo-*.txt) gegen schreibraum/REGELN.md.

Aufruf: python3 tools/regel_check.py <vo.txt> [weitere vo.txt ...]

Meldet: Bann-Liste, typische Claude-Bilder (Lino 30.12.), Fahrplan-Sätze, Jahreszahlen der Vergangenheit und Zahlen
in Minute 1, Fragen in Minute 1, Ich-Sätze des Erzählers, Clip-Anzahl, Wortzahl
(15–25 Min, die Geschichte entscheidet, Jakob 30.12.), Abo-Aufrufe, Kurs-Hinweise (2×, je nach einem Abo-Aufruf)
und [MID-ROLL]-Marken (Anzahl nach Länge, REGELN §3.9), Lage der Marke [LÖSUNG]
(spätestens 65 %, REGELN §3.4a).
Treffer sind Hinweise für den Kritiker, kein automatisches Urteil
(z. B. Dialog einer Figur in einer markierten Szene ist erlaubt).

HART (REGELN §4 + §15, Jakob 30.11.): Im Fenster 0:30–1:00 sind Rückblende,
Quellen-/Zitatwechsel, Clip und Fahrplan-Sätze verboten. Jeder HART-Fund stoppt
die Hörfassung (Exit-Code 2), bis der Satz umgeschrieben ist oder Jakob die
Ausnahme ausdrücklich freigibt.
"""
import re
import sys

WPM = 145  # Wörter pro Minute
BANN = [
    r"\b(nobody|no one|almost nobody|hardly anyone)\b[^.?!]{0,25}\b(talking|noticed|realizes|asks|tells)\b",
    r"what nobody tells", r"the part nobody", r"the real story", r"hidden truth",
    r"what they don'?t want you", r"can'?t stop thinking", r"strangest part",
    r"here'?s the thing", r"here'?s the twist", r"puts it better than",
    r"everything is about to change", r"that'?s about to change",
    r"keep that in mind", r"path (one|two)\b", r"\bpart (one|two|three)\b",
    r"now let'?s look", r"here'?s where it gets", r"just a scenario",
    r"tell me in the comments", r"to wrap up", r"in conclusion",
    r"revolutionary", r"game.?changer", r"terrifying",
]
# Typische Claude-Bilder (Lino 30.12.: „kitchen table etc.“, „bakery … das kommt jedesmal“).
# Liste und Ausnahme: Skill good-takeoff-skript, „Keine typischen Claude-Bilder“.
CLAUDE_BILD = [
    r"\bkitchens?\b", r"\b(dinner|breakfast|dining) tables?\b", r"\bbaker(y|ies|s)?\b",
    r"\bcoffee\b", r"\bkettle\b", r"\bcup of tea\b", r"\b(fridge|refrigerator)\b",
    r"\b(great-)?grand(ma|pa|mother|father|parent|daughter|son|child|children|kid)s?\b",
    r"\balarm clock\b|\byour alarm\b", r"\b(one|that) morning\b",
    r"\b(on a|one|it'?s a) tuesday\b", r"\ba letter (arrives|comes|lands)\b",
]
FAHRPLAN = [r"in the next (\w+ )?minutes", r"in this video", r"most of us (picture|think|imagine)"]
ZAHLWORT = (r"\b\d[\d,.]*\b|\b(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|"
            r"thirteen|fifteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|"
            r"thousand|million|billion|trillion|percent)\b")


FENSTER = (int(WPM * 0.5), WPM)  # Wörter ≈ 0:30 bis 1:00
TEMPO = 160  # Wörter pro fertiger Filmminute mit Clips und Pausen (gemessen 28.12.)
WORT_MIN, WORT_MAX = 15 * TEMPO, 25 * TEMPO  # Spanne 15–25 Min (Jakob 30.12.)
KURS = "I will share my knowledge soon."


def midroll_soll(minuten):
    """Anzahl [MID-ROLL]-Marken nach REGELN §3.9."""
    if minuten < 12:
        return 3
    if minuten <= 17:
        return 4
    if minuten <= 21:
        return 5
    return 6


def pruefe_marken(roh, text, n_woerter):
    """Abo-Aufrufe, Kurs-Hinweise (Mitte + Schluss) und Mid-Roll-Marken zählen."""
    funde = 0
    abo = [m.start() for m in re.finditer(r"\bsubscribe", text, re.I)]
    pin = [m.start() for m in re.finditer(r"pinned comment", text, re.I)]
    if len(abo) != 2:
        print(f"  ABO  {len(abo)}× „subscribe“ (Regel: 2, Mitte + Schluss, REGELN §3.8)")
        funde += 1
    if len(pin) != 2:
        print(f"  KURS  {len(pin)}× „pinned comment“ (Regel: 2, je direkt nach einem Abo-Aufruf, REGELN §3.8)")
        funde += 1
    for i, p in enumerate(pin):
        vorher = text[max(0, p - 160):p]
        if KURS.lower() not in vorher.lower():
            print(f"  KURS  Hinweis {i + 1}: „{KURS}“ fehlt direkt davor")
            funde += 1
        if not any(a < p and p - a < 700 for a in abo):
            print(f"  KURS  Hinweis {i + 1} steht nicht direkt nach einem Abo-Aufruf")
            funde += 1
    if abo:
        lage = len(text[:abo[0]].split()) / max(n_woerter, 1)
        if not 0.4 <= lage <= 0.6:
            print(f"  ABO  erster Abo-Aufruf + Kurs-Hinweis bei {lage:.0%} der Laufzeit (Regel: 40–60 %)")
            funde += 1
    loes = re.search(r"\[L(Ö|OE)SUNG\]", roh, re.I)
    if not loes:
        print("  LÖSUNG  Marke [LÖSUNG] fehlt (Lösungsteil spätestens bei 65 %, REGELN §3.4a)")
        funde += 1
    else:
        lage = len(re.sub(r"\[[^\]]*\]", " ", roh[:loes.start()]).split()) / max(n_woerter, 1)
        if lage > 0.65:
            print(f"  LÖSUNG  Lösungsteil beginnt bei {lage:.0%} (Regel: spätestens 65 %, REGELN §3.4a)")
            funde += 1
    mr = len(re.findall(r"\[MID-ROLL\]", roh, re.I))
    soll = midroll_soll(n_woerter / TEMPO)
    if mr != soll:
        print(f"  MID-ROLL  {mr} Marken (Regel bei {n_woerter / TEMPO:.0f} Min: {soll}, REGELN §3.9)")
        funde += 1
    return funde
HART = [
    (r"\b(1[5-9]\d\d|20[01]\d|202[0-5])\b", "Jahreszahl der Vergangenheit (Rückblende)"),
    (r"\b(years|decades|centuries) ago\b|\bback in\b|\bremember when\b|\bit all (began|started)\b|"
     r"\bin the (19|20)\d0s\b", "Rückblende"),
    (r"\b(said|says|told|tells|wrote|writes|according to|in an interview|on a podcast|a (new )?study|"
     r"a report|researchers (found|say)|put it)\b", "Quellen- oder Zitatwechsel"),
    (r"\[CLIP[^\]]*\]", "Clip im Fenster 0:30–1:00"),
    (r"\bin the next (\w+ )?minutes\b|\bin this (video|film)\b|\bbut first\b|\bbefore we (get|go|dive)\b|"
     r"\blet'?s (start|begin|go back)\b|\bfirst,? (we|let)\b", "Fahrplan-Satz"),
]


def pruefe_fenster(roh):
    """HART-Prüfung 0:30–1:00 auf dem Rohtext (Clips zählen hier mit)."""
    teile = re.findall(r"\[[^\]]*\]|[^\s\[]+", roh)
    pos, fenster = 0, []
    for t in teile:
        if t.startswith("["):
            if FENSTER[0] <= pos < FENSTER[1]:
                fenster.append(t)
            continue
        if FENSTER[0] <= pos < FENSTER[1]:
            fenster.append(t)
        pos += 1
    abschnitt = " ".join(fenster)
    funde = []
    for muster, grund in HART:
        for m in re.finditer(muster, abschnitt, re.I):
            funde.append((grund, m.group(0)))
    return abschnitt, funde


def pruefe(pfad):
    roh = open(pfad, encoding="utf-8").read()
    text = re.sub(r"\[[^\]]*\]", " ", roh).replace("A.I.", "AI")
    woerter = text.split()
    minute1 = " ".join(woerter[:WPM])
    print(f"===== {pfad}  ({len(woerter)} Wörter ≈ {len(woerter)/TEMPO:.1f} Min)")
    funde = 0
    for muster in BANN + FAHRPLAN:
        for m in re.finditer(muster, text, re.I):
            pos = len(text[:m.start()].split())
            print(f"  BANN/FAHRPLAN  „{m.group(0)}“ bei ~{pos // WPM}:{pos % WPM * 60 // WPM:02d}")
            funde += 1
    for muster in CLAUDE_BILD:
        for m in re.finditer(muster, text, re.I):
            pos = len(text[:m.start()].split())
            umfeld = " ".join(text[max(0, m.start() - 35):m.end() + 25].split())
            print(f"  CLAUDE-BILD  „{m.group(0)}“ bei ~{pos // WPM}:{pos % WPM * 60 // WPM:02d}: …{umfeld}…")
            funde += 1
    jahre = re.findall(r"\b(1[5-9]\d\d|20[01]\d|202[0-5])\b", minute1)
    jahre += re.findall(r"\b(nineteen \w+|two thousand( and)? \w+|twenty (ten|eleven|twelve|"
                        r"thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|"
                        r"twenty-\w+))\b", minute1, re.I)
    if jahre:
        print(f"  MINUTE 1  Jahreszahlen (Rückblick?): {[j if isinstance(j, str) else j[0] for j in jahre]}")
        funde += 1
    zahlen = [m.group(0) for m in re.finditer(ZAHLWORT, minute1, re.I)]
    if len(zahlen) > 2:
        print(f"  MINUTE 1  {len(zahlen)} Zahl-Wörter (Regel: höchstens eine Zahl): {zahlen[:12]}")
        funde += 1
    fragen = minute1.count("?")
    if fragen > 1:
        print(f"  MINUTE 1  {fragen} Fragezeichen (Regel: eine Hauptfrage)")
        funde += 1
    saetze = re.split(r"(?<=[.!?])\s+", text)
    ich = [s.strip() for s in saetze
           if re.search(r"\b(I|I'm|I've|I'd|I'll|my|me)\b", s) and not re.search(r"[\"“”]", s)]
    for s in ich[:8]:
        print(f"  ICH-SATZ?  {s[:90]}")
    funde += len(ich)
    clips = re.findall(r"\[CLIP[^\]]*\]", roh, re.I)
    if not 5 <= len(clips) <= 10:
        print(f"  CLIPS  {len(clips)} (Regel: 5–10, REGELN §7)")
        funde += 1
    if not WORT_MIN <= len(woerter) <= WORT_MAX:
        print(f"  LÄNGE  {len(woerter)} Wörter ≈ {len(woerter)/TEMPO:.1f} Min "
              f"(Regel: 15–25 Min = {WORT_MIN}–{WORT_MAX} Wörter, die Geschichte entscheidet; REGELN §5.5)")
        funde += 1
    funde += pruefe_marken(roh, text, len(woerter))
    # §5.4 (Jakob 16.12.): das erste „AI“ im Film wird als „Artificial intelligence“ gesprochen, nie „A.I.“/„AI“
    erst = re.search(r"\bartificial intelligence\b|\bA\.I\.|\bAI\b", re.sub(r"\[[^\]]*\]", " ", roh), re.I)
    if erst and not erst.group(0).lower().startswith("artificial"):
        print(f"  ERSTES AI  „{erst.group(0)}“: „artificial intelligence“ ausschreiben, nie AI/A.I. (REGELN §5.4)")
        funde += 1
    # §5.4 (Jakob 16.12. + 23.12.): Kürzel im Sprechertext immer ausschreiben (AI, AGI, ASI)
    gesprochen = re.sub(r"\[[^\]]*\]", " ", roh)
    kuerzel = re.findall(r"\bA\.?G\.?I\b\.?|\bA\.?S\.?I\b\.?|\bA\.I\.|\bAI\b", gesprochen)
    if kuerzel:
        print(f"  KÜRZEL  {len(kuerzel)}× {sorted(set(kuerzel))}: ausschreiben (artificial intelligence, "
              f"artificial general intelligence, artificial superintelligence; REGELN §5.4)")
        funde += 1
    # §5.4b (Jakob 23.12., #118 „he sells the product hast du sicher schon 20 mal gesagt“):
    # keine Wendung ab 4 Wörtern öfter als 2× im selben Skript (Kernsatz: Hook + Ende)
    w = re.findall(r"[a-z]+(?:'[a-z]+)?", gesprochen.lower())
    zaehl = {}
    for i in range(len(w) - 3):
        k = " ".join(w[i:i + 4])
        zaehl[k] = zaehl.get(k, 0) + 1
    fuell = set("the a an and or but of to in on at for with is are was it that this you your we our "
                "they he she his her be not just what if so as by from can will would do does".split())
    oft = sorted(((n, k) for k, n in zaehl.items()
                  if n >= 3 and sum(t not in fuell for t in k.split()) >= 2), reverse=True)
    gezeigt = []
    for n, k in oft:
        drei = {" ".join(k.split()[j:j + 3]) for j in range(2)}
        if any(d in g for _, g in gezeigt for d in drei):
            continue
        gezeigt.append((n, k))
    for n, k in gezeigt[:10]:
        print(f"  WIEDERHOLUNG  {n}× „{k} …“ (Regel: höchstens 2× pro Skript, REGELN §5.4b)")
    funde += len(gezeigt)
    abschnitt, harte = pruefe_fenster(roh)
    for grund, wort in harte:
        print(f"  HART 0:30–1:00  {grund}: „{wort}“")
    if harte:
        print(f"    Fenster: …{abschnitt[:220]}…")
    print("  KRITIKER 0:30–1:00  Ist das Versprechen des Titels bis 0:45 hörbar eingelöst (erstes echtes Ergebnis)? ja/nein")
    print(f"  → {funde} Hinweis(e), {len(harte)} HART")
    return funde, len(harte)


if __name__ == "__main__":
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    ergebnisse = [pruefe(p) for p in sys.argv[1:]]
    if any(h for _, h in ergebnisse):
        print("\nSTOPP: HART-Fund zwischen 0:30 und 1:00. Keine Hörfassung, erst umschreiben (REGELN §15.4).")
        sys.exit(2)
    sys.exit(1 if any(f for f, _ in ergebnisse) else 0)
