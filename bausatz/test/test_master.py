"""python3 -m unittest discover -s bausatz/test"""
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

MASTER = Path(__file__).resolve().parents[1] / 'master.py'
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

    def master(self, lines, sound='ton.wav', font='Inter'):
        """lines = [(start, end, text)] in seconds"""
        events = ''.join(f'Dialogue: 0,0:00:0{start:.2f},0:00:0{end:.2f},Sub,,0,0,0,,{text}\n' for start, end, text in lines)
        (self.dir / 'text.ass').write_text(HEAD.format(font=font) + events, encoding='utf-8')
        return subprocess.run([sys.executable, MASTER, self.dir / 'film.mp4', self.dir / sound, self.dir / 'text.ass', self.dir / 'master.mov'], capture_output=True, text=True)

    def test_a_film_with_subtitles(self):
        run = self.master([(0.2, 1.2, 'One light.'), (1.4, 2.8, 'And the next one.')])
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertEqual(len(list(self.dir.glob('master-untertitel-*.jpg'))), 3)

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


if __name__ == '__main__':
    unittest.main()
