"""python3 -m unittest discover -s bausatz/test"""
import subprocess
import sys
import unittest
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import pruefen  # noqa: E402


def still(seconds=4, level=60):
    """A quiet picture with a little grain"""
    noise = np.random.default_rng(1).integers(-1, 2, (seconds * 30, pruefen.HIGH, pruefen.WIDE, 3))
    return (level + noise).astype(np.uint8)


def fields(picture):
    return picture.reshape(len(picture), -1, 3)


class Jumps(unittest.TestCase):
    def test_nothing_to_find(self):
        self.assertEqual(pruefen.find_jumps(fields(still()), 30, 0), ([], []))

    def test_an_object_that_jumps(self):
        film = still()
        film[:50, 10:14, 10:14] = 200
        film[50:, 10:14, 30:34] = 200
        found, cuts = pruefen.find_jumps(fields(film), 30, 100)
        self.assertEqual(len(found), 1)
        self.assertIn('1:41.67', found[0].text)
        self.assertEqual(found[0].frame, 50)
        self.assertEqual(cuts, [])

    def test_moving_and_fading_are_no_jumps(self):
        film = still()
        columns = np.arange(pruefen.WIDE)
        for i in range(len(film)):
            left = i * 0.4  # glides, 12 px per frame at 1080p
            covered = np.clip(np.minimum(columns + 1, left + 5) - np.maximum(columns, left), 0, 1)
            film[i, 10:14] = (60 + 140 * covered)[:, None]
            film[i, 20:26, 20:30] = 60 + min(140, i * 4)  # lights up
        self.assertEqual(pruefen.find_jumps(fields(film), 30, 0)[0], [])

    def test_a_hard_cut_is_counted_separately(self):
        film = still()
        film[60:] = 180
        self.assertEqual(pruefen.find_jumps(fields(film), 30, 0), ([], [2.0]))


class Flashes(unittest.TestCase):
    def test_day_and_night_four_times_a_second(self):
        film = still()
        for i in range(30, 90):
            film[i] = 60 + int(70 * (1 + np.sin(i * 2 * np.pi * 4 / 30)))
        found = pruefen.find_flashes(fields(film), 30, 0)
        self.assertEqual(len(found), 1)
        self.assertIn('100%', found[0])

    def test_one_light_and_a_small_lamp_are_harmless(self):
        film = still()
        film[40:] += 90
        for i in range(0, 120, 6):
            film[i:i + 3, 5:8, 5:8] = 250
        self.assertEqual(pruefen.find_flashes(fields(film), 30, 0), [])


class Differences(unittest.TestCase):
    """The final render next to the preview that was checked"""

    def setUp(self):
        self.preview, self.blurred = still(), still()
        columns = np.arange(pruefen.WIDE)
        for i in range(120):  # a bright post sweeps through, 45 px per frame. With blur it is as wide as its way in half a frame
            for film, smear in (self.preview, 0), (self.blurred, 0.8):
                left = i * 1.5 % 50
                covered = np.clip(np.minimum(columns + 1, left + 3 + smear) - np.maximum(columns, left - smear), 0, 1) * 3 / (3 + 2 * smear)
                film[i, 10:30] = (60 + 140 * covered)[:, None]

    def test_motion_blur_is_no_difference(self):
        self.assertEqual(pruefen.find_differences(fields(self.blurred), fields(self.preview), 30, 0), [])

    def test_a_layer_that_stayed_empty(self):
        self.preview[:, 2:5, 40:43] = 160
        self.blurred[:, 2:5, 40:43] = 160
        self.blurred[40:60, 2:5, 40:43] = 60
        found = pruefen.find_differences(fields(self.blurred), fields(self.preview), 30, 60)
        self.assertEqual(len(found), 1)
        self.assertIn('1:01.53  9 Felder um x 1245 y 105', found[0])

    def test_a_film_of_another_length(self):
        self.assertIn('120 Bilder, die Vorschau 90', pruefen.find_differences(fields(self.blurred), fields(self.preview[:90]), 30, 0)[0])


class Video(unittest.TestCase):
    def test_a_missing_video_is_named(self):
        run = subprocess.run([sys.executable, pruefen.__file__, 'fehlt.mp4'], capture_output=True, text=True)
        self.assertEqual(run.returncode, 1)
        self.assertEqual(run.stderr.strip(), 'fehlt.mp4: No such file or directory')


if __name__ == '__main__':
    unittest.main()
