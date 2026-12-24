"""The shot list has to follow the voice-over exactly, and must never quietly put a picture on the wrong sentence."""
import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
import shotliste  # noqa: E402


def timing(*takes, slots=(), end=60):
    """takes = (name, section, start, sentence …): one word per half second"""
    words, sections = [], {}
    for name, section, start, text in takes:
        sections[name] = {'sec': section}
        words += [{'w': word, 's': start + i / 2, 'e': start + i / 2 + 0.4, 'sec': name} for i, word in enumerate(text.split())]
    return {'duration': end + 15, 'words': words, 'sections': sections, 'slots': list(slots), 'end_screen': {'start': end}, 'levels': {'H': {'name': 'HOOK'}}}


class ShotList(unittest.TestCase):
    def test_one_row_per_sentence_and_clip(self):
        rows = shotliste.make_rows(timing(('t0', 'H', 1, 'The U.S. army left. "Why now?" they asked.'), ('t1', '1', 20, 'Nobody knew.'), slots=[{'id': 'C2', 'sec': 'H', 'start': 10}]))
        self.assertEqual([(row['id'], row['text']) for row in rows], [
            ('H.01', 'The U.S. army left.'), ('H.02', '"Why now?"'), ('H.03', 'they asked.'), ('H.04', '[CLIP C2]'), ('1.01', 'Nobody knew.'),
        ])
        self.assertEqual((rows[3]['start'], rows[3]['dur']), (10, 10))
        self.assertEqual(rows[-1]['start'] + rows[-1]['dur'], 60)  # up to the end screen

    def test_share_of_explaining_pictures(self):
        rows = [{'dur': 6, 'type': 'E'}, {'dur': 2, 'type': 'M'}, {'dur': 2, 'type': 'S'}]
        self.assertAlmostEqual(shotliste.share(rows), 70)

    def test_moved_sentences_are_reported(self):
        rows = shotliste.make_rows(timing(('t0', 'H', 1, 'One. Two.')))
        table = 'H.01\tE\ta one\tN\tOne.\nH.02\tS\ta three\tN\tThree.\nH.03\tS\tgone\tN\tFour.\n'
        self.assertEqual(shotliste.add_pictures(rows, table), ['H.02 heißt jetzt: Two.', 'H.03 gibt es nicht mehr'])

    def test_from_voice_to_list(self):
        with tempfile.TemporaryDirectory() as folder:
            code = Path(folder)
            (code / 'audio').mkdir()
            (code / 'audio/timing.json').write_text(json.dumps(timing(('t0', 'H', 1, 'One light. Two lights.'))), encoding='utf-8')
            run = lambda *more: subprocess.run([sys.executable, HERE.parent / 'shotliste.py', '--code', code, *more], capture_output=True, text=True)
            self.assertEqual(run('--neu').returncode, 0)
            self.assertIn('H.01 hat noch keinen Typ', run().stderr)
            table = code / 'docs/pictures.tsv'
            table.write_text(table.read_text(encoding='utf-8').replace('\t\t\t\t', '\tE\ta lamp\tN\t'), encoding='utf-8')
            self.assertEqual(run().returncode, 0)
            rows = json.loads((code / 'data/rows.json').read_text(encoding='utf-8'))
            self.assertEqual(rows[0], {'id': 'H.01', 'start': 1.0, 'dur': 1.0, 'text': 'One light.', 'type': 'E', 'picture': 'a lamp', 'mark': 'N'})
            self.assertIn('| H.02 | 0:02.0 | 58.0 | E | Two lights. | a lamp | N |', (code / 'docs/shots.md').read_text(encoding='utf-8'))
            self.assertNotEqual(run('--neu').returncode, 0)  # never overwrites the work


if __name__ == '__main__':
    unittest.main()
