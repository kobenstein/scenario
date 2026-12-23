// Film 117 · c13 · Builder B3 · CH 5 · muscle, the suitcase goes up, the list on the fogged mirror, 70 on the stairs, WHEN, Zhavoronkov → C6
// rows 5.21–C6 · 12 rows · ~11:27.3–12:24.0 (times of audio/timing.json 23.12., placeholder clips C7 C3 C14 still estimated: anchor on row ids / s.w(phrase) only)
// STATUS: STUB – every row shows a storyboard card (K.stubShot). Replace with real shots (docs/MOTION.md, docs/shots.md); keep this header
// up to date (shots, carriers, wow). Load the four motion skills first (README).
// IN : portal out of your coat sleeve (c12 5.20)
// OUT: C6 portal in (5.31 name card), C6 pulls back into 5.32 (the range)
// Rows (id · type · mark · what the picture shows, from docs/shots.md):
//   5.21  M N      And then muscle.
//         > Muskelfasern als flache Bündel, sie atmen
//   5.22  S N      The quiet loss nobody notices until the day the suitcase won't go up.
//         > Flugzeuggang, Gepäckablage, der Koffer will nicht hoch (Zettel 3)
//   5.23  S B * R  Muscle that remembers how to rebuild means you lift it without thinking, and the person wa
//         > der Koffer gleitet mühelos hinauf, die Person hinter dir wartet ahnungslos (Wow Kapitel 5b)
//   5.24  M N      Notice what that list leaves out.
//         > die Liste wird mit Fingerstrichen auf den beschlagenen Badezimmerspiegel geschrieben: EYES · SKIN · THYMUS · MUSCLE
//   5.25  M B      None of it is about looking thirty.
//         > auf dem Spiegel wird die Zeile LOOKING 30 gestrichen
//   5.26  M B      It's about a body that answers when you ask something of it.
//         > neben jede Zeile auf dem Spiegel ein Handlungs-Icon (sehen, heilen, gesund bleiben, heben): A BODY THAT ANSWERS
//   5.27  S N      At seventy, that can be the difference between being looked after and still looking after 
//         > Stempel AGE 70; du hilfst jemandem, den du liebst, die Treppe hinauf: STILL LOOKING AFTER SOMEONE
//   5.28  E N      Which part comes back first is only half of that question.
//         > eine Frage in zwei Hälften: WHICH · WHEN
//   5.29  E B      The other half is when.
//         > WHEN leuchtet auf
//   5.30  E N      Not today.
//         > ein Kalenderblatt TODAY wird durchgestrichen: NOT TODAY
//   5.31  M N      Even the man whose machines designed rentosertib says so.
//         > Namenskarte ALEX ZHAVORONKOV · HIS MACHINES DESIGNED RENTOSERTIB, Portal in den Clip
//   C6    C -      [CLIP C6]
//         > ORIGINALCLIP Zhavoronkov bildfüllend, Bauchbinde ORIGINAL FOOTAGE · ALEX ZHAVORONKOV · INSILICO MEDICINE · BIOCENTURY · 18 DEC 2026; raus per Pull in die Spannweite von 5.32
import * as K from '../lib/f117_kit.mjs';

const ROWS = ["5.21", "5.22", "5.23", "5.24", "5.25", "5.26", "5.27", "5.28", "5.29", "5.30", "5.31", "C6"];
export default async function c13(Tm, R) {
  const MRS = { '2.01': 1, '3.01': 2, '4.01': 3, '5.01': 4, '6.01': 5 };
  return ROWS.map((id) => K.stubShot(id, 'c13', { dawn: 0.9, pre: MRS[id] ? (R2, T) => R2[id] - T.MR(MRS[id]) : 0 }));
}
