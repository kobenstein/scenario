"""python3 -m unittest discover -s bausatz/test"""
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

from PIL import Image

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import streifen  # noqa: E402


class Choose(unittest.TestCase):
    def test_one_picture_every_half_second(self):
        self.assertEqual(list(streifen.choose(61, 30, 100)), [0, 15, 30, 45, 60])

    def test_every_picture_of_a_passage(self):
        self.assertEqual(list(streifen.choose(300, 30, 61, begin=62, end=62.1)), [30, 31, 32, 33])

    def test_a_passage_outside_the_preview_is_empty(self):
        self.assertEqual(len(streifen.choose(300, 30, 61, begin=90, end=91)), 0)


class Sheet(unittest.TestCase):
    def test_the_right_pictures_in_the_right_order(self):
        with tempfile.TemporaryDirectory() as folder:
            video, out = f'{folder}/v.mp4', f'{folder}/s.jpg'
            # gets brighter from picture to picture
            subprocess.run(['ffmpeg', '-v', 'error', '-f', 'lavfi', '-i', "color=black:s=320x180:r=30:d=2,format=gray,geq=lum='N*4'", '-c:v', 'libx264', '-qp', '1', '-pix_fmt', 'yuv420p', video], check=True)
            subprocess.run([sys.executable, streifen.__file__, video, out, '--start', '10', '--from', '10.5', '--to', '10.6', '--cols', '4'], check=True, capture_output=True)
            sheet = Image.open(out).convert('L')
            self.assertEqual(sheet.size, (1920, 270))
            levels = [sheet.getpixel((480 * i + 240, 200)) for i in range(4)]
            self.assertEqual(levels, sorted(levels))
            self.assertGreater(levels[3], levels[0] + 8)


if __name__ == '__main__':
    unittest.main()
