// Film 117 · c15 · Builder B3 · CH 6 TRUST + CLOSE start: Kaeberlein, the nine readings 43…61 → C14, rumor, a clock can be fooled; S.01–S.06 the verdict, the ruler becomes a compass (wow S.04)
// rows 6.01–S.06 · 32 rows · ~13:40.8–15:45.7 (times of audio/timing.json 23.12., placeholder clips C7 C3 C14 still estimated: anchor on row ids / s.w(phrase) only)
// STATUS: STUB – every row shows a storyboard card (K.stubShot). Replace with real shots (docs/MOTION.md, docs/shots.md); keep this header
// up to date (shots, carriers, wow). Load the four motion skills first (README).
// IN : MR5 hard cut (reading point on the point of 5.51)
// OUT: C14 portal in (6.13 an envelope), back into 6.14 (ONE BODY); continuous into c16 (S.07 dawn: your hands)
// Rows (id · type · mark · what the picture shows, from docs/shots.md):
//   6.01  E N      The readings have to be trustworthy.
//         > HARTER SCHNITT (Werbepause 5): ein einzelner Messpunkt auf einem Lineal, die Nacht kehrt zurück (Kapitel-Welt S): TRUSTWORTHY?
//   6.02  M B      Everyone in this field wants them to be, for a simple reason.
//         > viele kleine Figuren stehen um das Lineal und hoffen
//   6.03  E N      Proving that something slows aging the old way means waiting for people to grow old.
//         > der alte Weg: ein Studien-Zeitstrahl über Jahrzehnte, Figuren werden älter: WAIT FOR PEOPLE TO GROW OLD
//   6.04  E B *    A reading you could trust might turn twenty years of waiting into two.
//         > ein vertrauenswürdiger Messwert staucht den Strahl: 20 YEARS → 2 (Wow S1)
//   6.05  M N      That's exactly where the field's most stubborn critic comes in.
//         > eine Figur tritt aus der Menge: THE MOST STUBBORN CRITIC
//   6.06  M B      Matt Kaeberlein has spent his career studying aging.
//         > Namenskarte MATT KAEBERLEIN · AGING RESEARCHER
//   6.07  E N      He is not against the science.
//         > SCIENCE ✓
//   6.08  E B      He is against selling it before it works.
//         > SELLING IT BEFORE IT WORKS ✗
//   6.09  E N      And his verdict on the age tests you can order online is blunt.
//         > Versandkits für Alterstests (Schachteln) stapeln sich: ORDER ONLINE
//   6.10  E B      He calls them statistically meaningless.
//         > sein Wortlaut als Zitat: “STATISTICALLY MEANINGLESS”
//   6.11  M B      He didn't just say it.
//         > die Zitatzeile bleibt, ein Stift setzt an
//   6.12  M N      He tested it on himself.
//         > seine Figur mit einem Probenröhrchen
//   6.13  E B      On the same day, he sent his own sample to several test makers.
//         > eine Probe teilt sich in mehrere Umschläge an mehrere Testfirmen: SAME DAY · SAME BODY
//   C14   C -      [CLIP C14]
//         > ORIGINALCLIP Kaeberlein bildfüllend, Bauchbinde ORIGINAL FOOTAGE · MATT KAEBERLEIN · CEO, OPTISPAN · OPTISPAN · 11 MAR 2025; raus per Pull in die Einzelfigur von 6.14
//   6.14  E N      One body.
//         > eine Figur: ONE BODY
//   6.15  E B      One day.
//         > ein Kalenderblatt: ONE DAY
//   6.16  E N *    A spread of almost twenty years.
//         > neun Messwerte fallen auf ein Lineal 43 · 45 · 48 · 56 · 57 · 57 · 60 · 61 · 61, sein Alter 53½ markiert, Klammer ≈ 20 YEARS
//   6.17  E N      So if a company offers to tell you your biological age from a mail-in kit, treat the numbe
//         > die Zahl aus dem Kit wird zur Sprechblase RUMOR, das Wort DIAGNOSIS bleibt leer
//   6.18  M B      His point goes deeper than sloppy kits.
//         > die Kits rücken zur Seite: DEEPER THAN SLOPPY KITS
//   6.19  E N      A test like that, he says, measures something that only tracks something else that only tr
//         > Kette TEST → tracks → SOMETHING → tracks → HEALTH, jedes Glied gestrichelt
//   6.20  M B      And he's right about something important.
//         > die Kette bleibt, ein Haken an seiner Karte: HE'S RIGHT
//   6.21  E N      A clock can be fooled.
//         > ein Finger schiebt den Marker eines Lineals: A CLOCK CAN BE FOOLED
//   6.22  E B      You could build a drug that makes the clock read younger without making a single person he
//         > eine Tablette lässt den Marker jung springen, der Körperumriss bleibt grau: NOT ONE PERSON HEALTHIER
//   6.23  E N      A field that chases the reading instead of the life behind it will fool itself.
//         > eine Menge rennt dem Marker hinterher statt dem Menschen dahinter
//   6.24  E N      His worry isn't that reverse aging is a false dream.
//         > FALSE DREAM wird gestrichen
//   6.25  E B      It's that a fake number sold today could poison trust in the real one later.
//         > eine falsche Zahl von heute zieht einen Sprung durch das Glas der echten Zahl von morgen: POISONED TRUST
//   S.01  M N      So the verdict is this.
//         > THE VERDICT
//   S.02  E B      The skeptics are right about the clocks, and wrong about what that means.
//         > zwei Spalten: RIGHT ABOUT THE CLOCKS ✓ · WRONG ABOUT WHAT IT MEANS ✗
//   S.03  E B      The clocks were never supposed to be the proof.
//         > NOT THE PROOF
//   S.04  E N *    They're the compass that tells the machines where to search.
//         > das Lineal schwingt zu einer Kompassnadel und zeigt den Maschinen, wo sie suchen: A COMPASS (Wow S2)
//   S.05  E N      The proof is a road you can see at night, a winter you get through, a suitcase you lift.
//         > drei Bilder nebeneinander: Straße bei Nacht klar zu sehen · ein Winter · ein Koffer oben: THE PROOF
//   S.06  E B      Every treatment should have to clear that bar, not just move a number.
//         > eine Schwelle PROOF, ein bloßer Zahlensprung kommt nicht darüber
import * as K from '../lib/f117_kit.mjs';

const ROWS = ["6.01", "6.02", "6.03", "6.04", "6.05", "6.06", "6.07", "6.08", "6.09", "6.10", "6.11", "6.12", "6.13", "C14", "6.14", "6.15", "6.16", "6.17", "6.18", "6.19", "6.20", "6.21", "6.22", "6.23", "6.24", "6.25", "S.01", "S.02", "S.03", "S.04", "S.05", "S.06"];
export default async function c15(Tm, R) {
  // 6.01: the mid-roll hard cut lands on the studio time: pre = R[id] − T.MR(5)
  const MRS = { '2.01': 1, '3.01': 2, '4.01': 3, '5.01': 4, '6.01': 5 };
  return ROWS.map((id) => K.stubShot(id, 'c15', { dawn: 0, pre: MRS[id] ? (R2, T) => R2[id] - T.MR(MRS[id]) : 0 }));
}
