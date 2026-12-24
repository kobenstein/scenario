#!/usr/bin/env python3
"""Makes the shot list of a film from its voice-over: one row = one sentence = one picture. Run it in the folder code/ of the film:

  python3 ../../../bausatz/shotliste.py --neu      first time: writes docs/pictures.tsv with every sentence, ready to be filled in
  python3 ../../../bausatz/shotliste.py            docs/pictures.tsv + audio/timing.json → docs/shots.md (to read) and data/rows.json (for createFilm)

docs/pictures.tsv has five columns with tabs in between: id, type, picture, mark, sentence. Only type, picture and mark are written by hand.
  type      E explaining graphic (counts 1) · M mixture (0.5) · S scene · W key visual or world · C interview clip
  picture   what the picture shows, literally
  mark      N new motif · B beat inside the running motif · * accent · MR last picture before an ad break

Run it again after every change of the voice-over. If sentences were added, removed or moved, it says which rows no longer fit and changes nothing.
"""
import argparse
import json
import re
import sys
from pathlib import Path

WEIGHT = {'E': 1, 'M': 0.5}
TYPES = 'EMSWC'
TARGET = (60, 70)  # per cent of the film that explain something, REGELN §13
LONG = 5  # seconds. Longer rows need 2 or 3 beats
END_OF_SENTENCE = re.compile(r'[.?!…]["”’)]*$')
ABBREVIATIONS = {'U.S.', 'U.K.', 'Dr.', 'Mr.', 'Ms.', 'Mrs.', 'St.', 'Jr.', 'No.', 'vs.'}


def sentences(timing):
    """[(start, section, text)] of every spoken sentence and every interview clip, in order"""
    found, words = [], []

    def close():
        if words:
            found.append((words[0]['s'], timing['sections'][words[0]['sec']]['sec'], ' '.join(word['w'] for word in words)))
            words.clear()

    for word in timing['words']:
        if words and words[-1]['sec'] != word['sec']:
            close()
        words.append(word)
        if END_OF_SENTENCE.search(word['w']) and word['w'] not in ABBREVIATIONS:
            close()
    close()
    found += [(slot['start'], slot['sec'], f"[CLIP {slot['id']}]") for slot in timing.get('slots', []) if not slot.get('under')]
    return sorted(found)


def make_rows(timing):
    """Rows with id, start, dur and text. A row lasts until the next one begins, so pauses belong to the picture before them."""
    spoken = sentences(timing)
    end = timing.get('end_screen', {}).get('start', timing['duration'])
    ends = [start for start, _, _ in spoken[1:]] + [end]
    count, rows = {}, []
    for (start, section, text), stop in zip(spoken, ends):
        count[section] = count.get(section, 0) + 1
        rows.append({'id': f'{section}.{count[section]:02d}', 'start': round(start, 2), 'dur': round(stop - start, 2), 'text': text})
    return rows


def share(rows):
    """Per cent of the time that explains something"""
    return 100 * sum(row['dur'] * WEIGHT.get(row['type'], 0) for row in rows) / max(1e-9, sum(row['dur'] for row in rows))


def clock(seconds):
    return f'{int(seconds // 60)}:{seconds % 60:04.1f}'


def add_pictures(rows, table):
    """Joins the rows with the lines of pictures.tsv. Returns what does not fit."""
    lines = {}
    for line in table.splitlines():
        if line.strip():
            name, *cells = line.split('\t')
            lines[name] = [cell.strip() for cell in cells] + [''] * (4 - len(cells))
    wrong = []
    for row in rows:
        kind, picture, mark, sentence = lines.pop(row['id'], [''] * 4)[:4]
        if sentence and sentence != row['text']:
            wrong.append(f"{row['id']} heißt jetzt: {row['text']}")
        elif kind not in TYPES or not kind or not picture:
            wrong.append(f"{row['id']} hat noch keinen Typ ({', '.join(TYPES)}) oder kein Bild: {row['text']}")
        row.update(type=kind, picture=picture, mark=mark)
    return wrong + [f'{name} gibt es nicht mehr' for name in lines]


def as_markdown(rows, timing):
    levels = timing.get('levels', {})
    sections = list(dict.fromkeys(row['id'].split('.')[0] for row in rows))
    of = {section: [row for row in rows if row['id'].split('.')[0] == section] for section in sections}
    motifs = sum('N' in row['mark'] or row['type'] == 'C' for row in rows)
    text = [
        '# Shotliste: eine Zeile = ein Satz = ein Bild (erzeugt von bausatz/shotliste.py, nicht von Hand ändern)', '',
        f"Film {clock(timing['duration'])} · {len(rows)} Zeilen · {motifs} Motive · **Erklärgrafik {share(rows):.0f} %** (Ziel {TARGET[0]}–{TARGET[1]} %)", '',
        'Typ: E Erklärgrafik (1) · M Mischung (0,5) · S Szene · W Leitbild/Welt · C Clip. Marke: N neues Motiv · B Beat im laufenden Motiv · * Akzent · MR letztes Bild vor der Werbepause.', '',
        *(f"- {section}: {len(of[section])} Zeilen, {sum('N' in row['mark'] for row in of[section])} Motive, Erklärgrafik {share(of[section]):.0f} %" for section in sections),
    ]
    for section in sections:
        text += ['', f"## {section} · {levels.get(section, {}).get('name', '')}".rstrip(' ·'), '', '| id | Start | s | Typ | Satz | zeigt wörtlich | Marke |', '|---|---|---|---|---|---|---|']
        text += [f"| {row['id']} | {clock(row['start'])} | {row['dur']:.1f} | {row['type']} | {row['text']} | {row['picture']} | {row['mark']} |" for row in of[section]]
    return '\n'.join(text) + '\n'


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('--code', default='.', help='folder code/ of the film')
    parser.add_argument('--neu', action='store_true', help='write docs/pictures.tsv to be filled in')
    options = parser.parse_args()
    code = Path(options.code)
    timing = json.loads((code / 'audio/timing.json').read_text(encoding='utf-8'))
    rows, table = make_rows(timing), code / 'docs/pictures.tsv'

    if options.neu:
        if table.exists():
            sys.exit(f'{table} gibt es schon, ich überschreibe sie nicht.')
        table.parent.mkdir(parents=True, exist_ok=True)
        table.write_text(''.join(f"{row['id']}\t{'C' if row['text'].startswith('[CLIP') else ''}\t\t\t{row['text']}\n" for row in rows), encoding='utf-8')
        print(f'{table}: {len(rows)} Zeilen. Jetzt Typ, Bild und Marke eintragen.')
        return

    wrong = add_pictures(rows, table.read_text(encoding='utf-8'))
    if wrong:
        sys.exit(f'{table} passt nicht zum Ton, nichts geschrieben:\n  ' + '\n  '.join(wrong))
    (code / 'data').mkdir(exist_ok=True)
    (code / 'data/rows.json').write_text(json.dumps(rows, ensure_ascii=False, indent=0) + '\n', encoding='utf-8')
    (code / 'docs/shots.md').write_text(as_markdown(rows, timing), encoding='utf-8')
    explains = share(rows)
    print(f"{len(rows)} Zeilen, Erklärgrafik {explains:.0f} %" + ('' if TARGET[0] <= explains <= TARGET[1] else f' (Ziel {TARGET[0]}–{TARGET[1]} %)'))
    long = sorted((row for row in rows if row['type'] != 'C' and row['dur'] > LONG), key=lambda row: -row['dur'])
    if long:
        print(f'Über {LONG} s, dort 2 bis 3 Beats einplanen: ' + ', '.join(f"{row['id']} ({row['dur']:.1f} s)" for row in long))


if __name__ == '__main__':
    main()
