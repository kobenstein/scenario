// Film 117 · c16 · Builder B3 · CLOSE · what is in your hands, Simon card 2, the mirror at 60 again: notes peel, 60 → 30, the book, LEITBILD anchor 3 (S.25–S.33) + end screen
// rows S.07–S.33 · 27 rows · ~15:45.7–17:14.0 (times of audio/timing.json 23.12., placeholder clips C7 C3 C14 still estimated: anchor on row ids / s.w(phrase) only)
// STATUS: STUB – every row shows a storyboard card (K.stubShot). Replace with real shots (docs/MOTION.md, docs/shots.md); keep this header
// up to date (shots, carriers, wow). Load the four motion skills first (README).
// IN : continuous from c15
// OUT: film end: S.33 + the 15-s end screen (END) on the leitbild
// Rows (id · type · mark · what the picture shows, from docs/shots.md):
//   S.07  S N      Which leaves one part already in your hands.
//         > Morgendämmerung: du siehst auf deine Hände
//   S.08  M B      A rewind, when it comes, will need something to work with.
//         > die Rückspul-Taste klein neben deinen Händen: NEEDS SOMETHING TO WORK WITH
//   S.09  S N      Lift something heavy, especially past forty.
//         > du hebst eine schwere Kiste; Etikett PAST 40
//   S.10  E N      Every bit of muscle you keep is muscle no future drug has to rebuild.
//         > zwei Balken: MUSCLE YOU KEEP = MUSCLE NO DRUG HAS TO REBUILD
//   S.11  M B      Want a reading of your own today?
//         > A READING OF YOUR OWN?
//   S.12  E N      Skip the kit and keep the plain ones, like your blood pressure, or how far you can carry a
//         > das Versandkit wird gestrichen; es bleiben eine Blutdruckmanschette und ein Koffer mit Strecke: BLOOD PRESSURE · HOW FAR YOU CAN CARRY
//   S.13  M B      They're crude, but they're honest.
//         > CRUDE · HONEST
//   S.14  M N      Those plain, honest numbers are also where Simon starts on Life Unlimited, sorting what al
//         > Kanal-Namenskarte SIMON · LIFE UNLIMITED, zwei Spalten WORKS · ONLY SOUNDS GOOD
//   S.15  M B      If you want to begin somewhere, begin there.
//         > BEGIN THERE
//   S.16  S N      Now go back to that morning at sixty, in front of the mirror.
//         > der Badezimmerspiegel mit 60, jetzt im Morgenlicht, Stempel AGE 60
//   S.17  S B      You were reading a list of losses.
//         > die drei Zettel als Liste der Verluste
//   S.18  S B R    The cut.
//         > Zettel 1 löst sich: der Schnitt schließt sich
//   S.19  S B R    The cold.
//         > Zettel 2 löst sich: der Atem ist klar
//   S.20  S B R    The suitcase.
//         > Zettel 3 löst sich: der Koffer ist oben
//   S.21  S B * R  But the person you were at thirty never left.
//         > der Stempel rollt rückwärts 60 → 30; im Spiegel steht dieselbe Silhouette (Wow des Schlusses)
//   S.22  E N      Every page is still there, in every cell.
//         > in jeder Zelle das Buch, jede Seite noch da
//   S.23  E B      For all of human history, only a brand new life could open that book from the beginning.
//         > eine neue Lebenszelle öffnet das Buch auf Seite eins: ONLY A NEW LIFE · FROM THE BEGINNING
//   S.24  E B R    Now a machine is learning where the page is, and exactly how far to turn it.
//         > eine Cyan-Scheibe findet die Stelle des Lesebändchens und blättert genau so weit zurück
//   S.25  W N A    Your body never forgot how to be young.
//         > LEITBILD-Anker 3: die Rückspul-Taste, du an der Taste; Kernsatz Zeile 1 steigt: YOUR BODY NEVER FORGOT HOW TO BE YOUNG
//   S.26  W B A    It only lost its place.
//         > Zeile 2: IT ONLY LOST ITS PLACE
//   S.27  W B A *  And for the first time, something is learning to show it where to look.
//         > die Platinenlinien leuchten auf, das Licht der Taste fällt auf dich: LEARNING TO SHOW IT WHERE TO LOOK
//   S.28  W B A    A future where that help reaches everyone, not only the first in line, is what superintell
//         > Rückzug: entlang des Lichtteppichs erscheinen viele kleine Figuren: EVERYONE, NOT ONLY THE FIRST IN LINE
//   S.29  W B A    Would you like to be part of that?
//         > du drehst dich halb zu uns
//   S.30  E B      Subscribe.
//         > Abo-Knopf: SUBSCRIBE
//   S.31  W B A    Want to learn how films like this are made?
//         > der Kurs-Satz klein unten; das Leitbild atmet
//   S.32  W B A    I will share my knowledge soon.
//         > SOON
//   S.33  W B A    The waitlist is in the pinned comment.
//         > WAITLIST IN THE PINNED COMMENT; danach 15 s ruhiges Endbild (Rückspul-Taste, du, Platz für den Endscreen)
import * as K from '../lib/f117_kit.mjs';

const ROWS = ["S.07", "S.08", "S.09", "S.10", "S.11", "S.12", "S.13", "S.14", "S.15", "S.16", "S.17", "S.18", "S.19", "S.20", "S.21", "S.22", "S.23", "S.24", "S.25", "S.26", "S.27", "S.28", "S.29", "S.30", "S.31", "S.32", "S.33"];
export default async function c16(Tm, R) {
  const MRS = { '2.01': 1, '3.01': 2, '4.01': 3, '5.01': 4, '6.01': 5 };
  return ROWS.map((id) => K.stubShot(id, 'c16', { dawn: 0.6, pre: MRS[id] ? (R2, T) => R2[id] - T.MR(MRS[id]) : 0 }));
}
