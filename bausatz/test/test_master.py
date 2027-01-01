"""python3 -m unittest discover -s bausatz/test"""
import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

MASTER = Path(__file__).resolve().parents[1] / 'master.py'
sys.path.insert(0, str(MASTER.parent))
from wortgold import times  # noqa: E402

HEAD = """[Script Info]
PlayResX: 384
PlayResY: 288

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, OutlineColour, Outline, Alignment, MarginV
Style: Sub,{font},19,&H00E2EFF3,&H80000000,1.4,2,20

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""


class Master(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.folder = tempfile.TemporaryDirectory()
        cls.addClassCleanup(cls.folder.cleanup)
        cls.dir = Path(cls.folder.name)
        cls.make('film.mp4', 'color=navy:s=1920x1080:r=30:d=3')
        cls.make('ton.wav', 'sine=f=997:r=48000:d=3', '-af', 'pan=stereo|c0=c0|c1=c0,volume=4dB')  # −14 LUFS

    @classmethod
    def make(cls, name, source, *options):
        subprocess.run(['ffmpeg', '-v', 'error', '-f', 'lavfi', '-i', source, *options, cls.dir / name], check=True)

    def master(self, lines, sound='ton.wav', font='Inter', spoken=None):
        """lines = [(start, end, text)] in seconds"""
        events = ''.join(f'Dialogue: 0,0:00:0{start:.2f},0:00:0{end:.2f},Sub,,0,0,0,,{text}\n' for start, end, text in lines)
        (self.dir / 'text.ass').write_text(HEAD.format(font=font) + events, encoding='utf-8')
        words = []
        for start, end, text in lines:
            said = spoken or text.split()
            step = (end - start) / max(len(said), 1)
            words += [{'w': word, 's': start + i * step, 'e': start + (i + 1) * step} for i, word in enumerate(said)]
        (self.dir / 'timing.json').write_text(json.dumps({'words': words}), encoding='utf-8')
        return subprocess.run([sys.executable, MASTER, self.dir / 'film.mp4', self.dir / sound, self.dir / 'text.ass', self.dir / 'master.mov', '--worte', self.dir / 'timing.json'], capture_output=True, text=True)

    def test_a_film_with_subtitles(self):
        run = self.master([(0.2, 1.2, 'One light.'), (1.4, 2.8, 'And the next one.')])
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertEqual(len(list(self.dir.glob('master-untertitel-*.jpg'))), 3)

    def test_gold_and_letters_change_in_the_same_picture(self):
        """The second word starts at 1.0 s, exactly on picture 30: it has to look like picture 31, with no word dark without its gold."""
        run = self.master([(0.2, 1.8, 'One light.')])
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        cut = ['ffmpeg', '-v', 'error', '-i', self.dir / 'master.mov', '-vf', r'select=between(n\,30\,31),crop=iw:200:0:ih-200,format=gray', '-fps_mode', 'passthrough', '-f', 'rawvideo', '-']
        both = subprocess.run(cut, capture_output=True, check=True).stdout
        half = len(both) // 2
        self.assertEqual(half, 1920 * 200)
        changed = sum(abs(a - b) > 40 for a, b in zip(both[:half], both[half:]))
        self.assertLess(changed, 50)

    def test_a_line_that_is_not_in_the_picture(self):
        run = self.master([(0.2, 1.2, 'One light.'), (1.4, 2.8, '')])
        self.assertEqual(run.returncode, 1)
        self.assertIn('Bei 2.1 s sind keine Untertitel im Bild', run.stdout)

    def test_sound_too_quiet_and_too_short(self):
        self.make('leise.wav', 'sine=f=997:r=48000:d=2', '-ac', '2')
        run = self.master([(0.2, 1.2, 'One light.')], sound='leise.wav')
        self.assertEqual(run.returncode, 1)
        self.assertIn('Bild 3.00 s, Ton 2.00 s', run.stdout)
        self.assertRegex(run.stdout, r'Lautheit -\d\d\.\d LUFS')

    def test_a_font_that_is_not_installed(self):
        run = self.master([(0.2, 1.2, 'One light.')], font='No Such Font')
        self.assertEqual(run.returncode, 1)
        self.assertIn('does not have the font of the subtitles: No Such Font', run.stderr)

    def test_a_timing_file_of_another_version(self):
        run = self.master([(0.2, 1.2, 'One light.')], spoken=['Something', 'else'])
        self.assertEqual(run.returncode, 1)
        self.assertIn('another version of the voice', run.stderr)


class Times(unittest.TestCase):
    def spans(self, written, spoken):
        """every spoken word takes one second"""
        spans, _ = times(written.split(), [{'w': word, 's': i, 'e': i + 1} for i, word in enumerate(spoken.split())])
        return [(round(start, 2), round(end, 2)) for start, end in spans]

    def test_words_written_as_spoken(self):
        self.assertEqual(self.spans('and the "light"', 'and the light'), [(0, 1), (1, 2), (2, 3)])

    def test_figures_take_the_time_of_their_words(self):
        self.assertEqual(self.spans('spent $800 billion on it', 'spent eight hundred billion dollars on it'), [(0, 1), (1, 3), (3, 5), (5, 6), (6, 7)])

    def test_a_word_nobody_says_still_gets_a_time(self):
        self.assertEqual(len(self.spans('oh well then', 'well then')), 3)


if __name__ == '__main__':
    unittest.main()
