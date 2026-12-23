// Film 117 · c14 · Builder B3 · CH 5 · ranges not promises, the checkup in the late 2030s (printout again), not the rich: the sick
// rows 5.32–5.51 · 20 rows · ~12:24.0–13:40.8 (times of audio/timing.json 23.12., placeholder clips C7 C3 C14 still estimated: anchor on row ids / s.w(phrase) only)
// STATUS: STUB – every row shows a storyboard card (K.stubShot). Replace with real shots (docs/MOTION.md, docs/shots.md); keep this header
// up to date (shots, carriers, wow). Load the four motion skills first (README).
// IN : continuous from c13
// OUT: MR5 HARD CUT at T.MR(5): 5.51 everything shrinks to ONE point → 6.01 a single reading point on a ruler (night returns)
// Rows (id · type · mark · what the picture shows, from docs/shots.md):
//   5.32  E N      Here is a realistic range, not a promise.
//         > eine Spannweite statt eines Punkts: A REALISTIC RANGE · NOT A PROMISE
//   5.33  E B      If you're fifty today, treatments aimed at single diseases, an eye, a lung, could reach pa
//         > Zeitstrahl ab AGE 50: Behandlungen für einzelne Krankheiten (Auge, Lunge) bei ≈ 10 YEARS · IF THE TRIALS HOLD
//   5.34  E B      A reverse aging treatment you take simply because you're getting older is further out.
//         > weiter hinten auf dem Strahl ein zweiter Bereich: REVERSE AGING FOR AGING ITSELF · FURTHER OUT
//   5.35  E B      Think of your late sixties or your seventies.
//         > der Bereich LATE 60s – 70s leuchtet
//   5.36  E N      Software can line up better candidates.
//         > Software stellt Kandidaten in eine Reihe
//   5.37  E B      It can't make a human body heal on a faster schedule.
//         > daneben eine Heilungsbahn mit fester Geschwindigkeit, die sich nicht beschleunigen lässt: A BODY HEALS ON ITS OWN SCHEDULE
//   5.38  E B      Where the machines do save time is before the trials even begin.
//         > der Abschnitt vor den Studien wird kürzer: BEFORE THE TRIALS
//   5.39  E B      A search that used to eat years now takes months, so more candidates reach the starting li
//         > YEARS → MONTHS, mehr Kandidaten an der Startlinie, weniger Außenseiter
//   5.40  M N      The late twenty-thirties.
//         > Stempel LATE 2030s
//   5.41  S N      A routine checkup.
//         > eine Arztpraxis im Morgenlicht, Routineuntersuchung, du auf dem Stuhl
//   5.42  E N      Along with your cholesterol, the printout shows eleven organ ages, and one line is flagged
//         > der Ausdruck mit deinem Namen: CHOLESTEROL + 11 ORGAN AGES, eine Zeile markiert
//   5.43  E B      Your liver reads nine years older than the rest of you.
//         > LIVER +9 YEARS
//   5.44  M B      For the first time, a number like that doesn't just sit in your file.
//         > eine Akte, die sich nicht schließt
//   5.45  E B      It comes with somewhere to go next.
//         > ein Pfeil von der Zeile zu NEXT STEP
//   5.46  E B R    Six months later, a fresh sample goes back to the same machine, and the flagged line has m
//         > SIX MONTHS LATER: neue Probe in dieselbe Maschine, der markierte Marker ist zurückgerückt
//   5.47  M B      No fanfare.
//         > kein Konfetti, nur das ruhige Papier
//   5.48  E B      Just a reading that went the right way.
//         > ein kleiner Haken neben der Zeile: THE RIGHT WAY
//   5.49  E N      The first people in that chair won't be the rich.
//         > der Stuhl, ein Münzstapel wird durchgestrichen: NOT THE RICH
//   5.50  E B      They'll be the sick, because trials begin with patients who have something to lose.
//         > Patienten-Figuren treten zuerst an: THE SICK · TRIALS BEGIN WITH PATIENTS
//   5.51  E N MR   And that whole future rests on one thing.
//         > alles schrumpft auf einen einzigen Punkt: ONE THING (MR: der Punkt reimt auf den Messpunkt in 6.01)
import * as K from '../lib/f117_kit.mjs';

const ROWS = ["5.32", "5.33", "5.34", "5.35", "5.36", "5.37", "5.38", "5.39", "5.40", "5.41", "5.42", "5.43", "5.44", "5.45", "5.46", "5.47", "5.48", "5.49", "5.50", "5.51"];
export default async function c14(Tm, R) {
  const MRS = { '2.01': 1, '3.01': 2, '4.01': 3, '5.01': 4, '6.01': 5 };
  return ROWS.map((id) => K.stubShot(id, 'c14', { dawn: 0.9, pre: MRS[id] ? (R2, T) => R2[id] - T.MR(MRS[id]) : 0 }));
}
