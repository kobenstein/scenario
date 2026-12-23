// Film 117 · c11 · Builder B2 · CH 4 · every patient, subscribe + course CTA, the honest limit, back to the mirror
// rows 4.24–4.39 · 16 rows · ~9:27.9–10:13.9 (times of audio/timing.json 23.12., placeholder clips C7 C3 C14 still estimated: anchor on row ids / s.w(phrase) only)
// STATUS: STUB – every row shows a storyboard card (K.stubShot). Replace with real shots (docs/MOTION.md, docs/shots.md); keep this header
// up to date (shots, carriers, wow). Load the four motion skills first (README).
// IN : continuous from c10
// OUT: MR4 HARD CUT at T.MR(4): 4.39 the mirror OVAL → 5.01 the body outline stands exactly in it
// Rows (id · type · mark · what the picture shows, from docs/shots.md):
//   4.24  M N      If software like this ends up working for every patient, not just a lucky few, superintell
//         > das Licht der Spur erreicht Reihen kleiner Figuren: EVERY PATIENT · NOT A LUCKY FEW
//   4.25  S B      Making sure it does is the whole point of this channel.
//         > Morgendämmerung über den Figuren, du in der Mitte; der Kanalgedanke ohne Text
//   4.26  S B      Is that a future you want to help push for?
//         > du siehst auf, die Dämmerung wird heller
//   4.27  E N      Subscribe.
//         > Abo-Knopf im Kanalstil wird gedrückt: SUBSCRIBE
//   4.28  E N      Want to learn how films like this are made?
//         > ein Skizzenbuch mit Bildern dieses Films blättert sich auf
//   4.29  M B      I will share my knowledge soon.
//         > SOON
//   4.30  M B      The waitlist is in the pinned comment.
//         > angeheftetes Kommentar-Symbol: WAITLIST IN THE PINNED COMMENT
//   4.31  E N      The honest limit is right there in the numbers.
//         > zurück zur Ergebniskarte von Rentosertib: THE HONEST LIMIT
//   4.32  E B      About ten people in each group.
//         > zwei Gruppen aus je etwa zehn Figuren: ≈ 10 PER GROUP
//   4.33  E B      Four weeks is a blink.
//         > vier Wochen als winziger Splitter auf einem Lebensbalken: A BLINK
//   4.34  E B      And whether a younger clock means a younger body still needs a real answer.
//         > YOUNGER CLOCK = YOUNGER BODY? mit Fragezeichen am Gleichheitszeichen
//   4.35  M N      Nothing like this is waiting at a pharmacy yet.
//         > ein leeres Apothekenregal: NOT AT A PHARMACY YET
//   4.36  M N      So suppose that loop keeps speeding up.
//         > der Impuls auf der Platinenspur wird schneller
//   4.37  M B      Not as a miracle, but one system at a time.
//         > Systeme kommen einzeln dazu, Block für Block: ONE SYSTEM AT A TIME
//   4.38  S N      Back to the question from the mirror.
//         > zurück im Badezimmer: der ovale Spiegel mit den drei Zetteln
//   4.39  S B MR   Which part of you would feel it first?
//         > die drei Zettel glimmen nacheinander, ein Fragezeichen: WHICH PART FIRST? (MR: das Spiegel-Oval reimt auf den Körperumriss in 5.01)
import * as K from '../lib/f117_kit.mjs';

const ROWS = ["4.24", "4.25", "4.26", "4.27", "4.28", "4.29", "4.30", "4.31", "4.32", "4.33", "4.34", "4.35", "4.36", "4.37", "4.38", "4.39"];
export default async function c11(Tm, R) {
  const MRS = { '2.01': 1, '3.01': 2, '4.01': 3, '5.01': 4, '6.01': 5 };
  return ROWS.map((id) => K.stubShot(id, 'c11', { dawn: 0, pre: MRS[id] ? (R2, T) => R2[id] - T.MR(MRS[id]) : 0 }));
}
