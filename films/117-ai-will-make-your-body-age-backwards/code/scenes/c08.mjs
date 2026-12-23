// Film 117 · c08 · Builder B2 · CH 3 · the mice (marks scrambled and set back), Harvard → C4, Simon card 1
// rows 3.17–3.31 · 16 rows · ~5:18.0–6:23.5 (times of audio/timing.json 23.12., placeholder clips C7 C3 C14 still estimated: anchor on row ids / s.w(phrase) only)
// STATUS: STUB – every row shows a storyboard card (K.stubShot). Replace with real shots (docs/MOTION.md, docs/shots.md); keep this header
// up to date (shots, carriers, wow). Load the four motion skills first (README).
// IN : continuous from c07
// OUT: C4 portal in (3.25 lab window), C4 pulls back into 3.26 (MICE, NOT PEOPLE)
// Rows (id · type · mark · what the picture shows, from docs/shots.md):
//   3.17  M N      In mice, scientists tested that idea head on.
//         > zwei Mäuse aus einem Wurf auf den aufgeschlagenen Seiten: MICE
//   3.18  E N      They scrambled the marks on purpose, without changing the DNA code itself.
//         > die Klammern werden absichtlich durcheinandergeworfen, der Text der Seiten bleibt gleich: MARKS SCRAMBLED · CODE UNCHANGED
//   3.19  M B      The mice aged faster.
//         > eine Maus altert, ihr Lineal-Marker rast: AGED FASTER
//   3.20  M B      Their fur greyed.
//         > ihr Fell wird grau
//   3.21  M B      Their bodies weakened.
//         > ihr Körper wird schmal und schwach
//   3.22  M B R    Then the team set the marks back, and the same mice grew younger again.
//         > die Klammern springen zurück an ihre Plätze, dieselbe Maus wird wieder jung: MARKS SET BACK
//   3.23  E B      Their clocks didn't just stop.
//         > ihr Lineal-Marker bleibt stehen …
//   3.24  E B R    They ran backwards.
//         > … und läuft rückwärts, ein kleines ◀◀ am Marker: THEY RAN BACKWARDS
//   3.25  M N      The Harvard lab behind that experiment explained it like this.
//         > Namenskarte HARVARD MEDICAL SCHOOL, ein Laborfenster bei Nacht, Portal hinein
//   C4    C -      [CLIP C4]
//         > ORIGINALCLIP Harvard Medical School bildfüllend, rein durchs Laborfenster, Bauchbinde ORIGINAL FOOTAGE · HARVARD MEDICAL SCHOOL · 12 JAN 2023 (Sprechername erst nach Prüfung); raus per Pull in die Mäusekarte von 3.26
//   3.26  E N      Mice, not people.
//         > Maus-Icon neben Mensch-Icon: MICE, NOT PEOPLE
//   3.27  E B      But it means the drift runs in both directions.
//         > der Driftpfeil bekommt eine zweite Spitze: BOTH DIRECTIONS
//   3.28  E N      Plenty of people are already trying to push their own drift backwards, with sleep, trainin
//         > drei Icons Bett · Hantel · Teller schieben den Marker ein Stück zurück; zwei Lesekarten BEFORE · AFTER
//   3.29  M N      Simon follows exactly that kind of self-testing on his channel, Life Unlimited.
//         > Kanal-Namenskarte SIMON · LIFE UNLIMITED (YouTube-Kanal, kein Logo, kein Gesicht)
//   3.30  M B      His question is the unglamorous one.
//         > ein schlichtes Notizblatt: THE UNGLAMOROUS QUESTION
//   3.31  E B      Did the number move, and did the person actually feel any different?
//         > zwei Fragen untereinander auf dem Blatt: DID THE NUMBER MOVE? · DID THEY FEEL DIFFERENT?
import * as K from '../lib/f117_kit.mjs';

const ROWS = ["3.17", "3.18", "3.19", "3.20", "3.21", "3.22", "3.23", "3.24", "3.25", "C4", "3.26", "3.27", "3.28", "3.29", "3.30", "3.31"];
export default async function c08(Tm, R) {
  const MRS = { '2.01': 1, '3.01': 2, '4.01': 3, '5.01': 4, '6.01': 5 };
  return ROWS.map((id) => K.stubShot(id, 'c08', { dawn: 0, pre: MRS[id] ? (R2, T) => R2[id] - T.MR(MRS[id]) : 0 }));
}
