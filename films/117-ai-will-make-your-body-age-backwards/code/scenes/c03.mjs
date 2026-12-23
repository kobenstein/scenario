// Film 117 · c03 · Builder B1 · HOOK · skin cells in the dish, 30 years back, back to the mirror
// rows H.12–H.18 · 7 rows · ~0:33.7–0:54.1 (times of audio/timing.json 23.12., placeholder clips C7 C3 C14 still estimated: anchor on row ids / s.w(phrase) only)
// STATUS: STUB – every row shows a storyboard card (K.stubShot). Replace with real shots (docs/MOTION.md, docs/shots.md); keep this header
// up to date (shots, carriers, wow). Load the four motion skills first (README).
// IN : inside the microscope disc (c02)
// OUT: H.18 → 1.01: the question mark becomes the neck of a glass flask in a lab window at night (portal/morph)
// Rows (id · type · mark · what the picture shows, from docs/shots.md):
//   H.12  E N      That isn't a hope.
//         > das Wort HOPE in der Scheibe, ein Goldstempel MEASURED legt sich darüber
//   H.13  E N      Researchers took skin cells from middle-aged people, nudged them backwards for a couple of
//         > Schale mit Hautzellen von Menschen mittleren Alters (MIDDLE-AGED DONORS), Streifen 2 WEEKS läuft, darunter ein Alters-Lineal 20–90, Marker steht bei 50
//   H.14  E B * R  About thirty years younger.
//         > der Marker rutscht sichtbar rückwärts um 30 Jahre, die Zahl rollt −30: ABOUT 30 YEARS YOUNGER (Wow des Hooks)
//   H.15  E N      And they were still skin.
//         > Großaufnahme einer Zelle: Form bleibt flach und eckig wie eine Hautzelle; STILL SKIN
//   H.16  E B      They hadn't turned into something else.
//         > Umrisse anderer Zelltypen (Nervenzelle, Muskelfaser) gleiten über die Zelle und fallen ab; NOTHING ELSE
//   H.17  E B R    They had simply remembered.
//         > im Kern schlägt das kleine Buch seine Seiten zurück auf, sie leuchten wieder; REMEMBERED
//   H.18  M N      So if a cell can remember, what would come back first in you?
//         > Rückzug: die Zelle schrumpft auf deinen Handrücken vor dem Spiegel; die drei Zettel glimmen nacheinander auf, ein Fragezeichen über dir: WHAT COMES BACK FIRST?
import * as K from '../lib/f117_kit.mjs';

const ROWS = ["H.12", "H.13", "H.14", "H.15", "H.16", "H.17", "H.18"];
export default async function c03(Tm, R) {
  const MRS = { '2.01': 1, '3.01': 2, '4.01': 3, '5.01': 4, '6.01': 5 };
  return ROWS.map((id) => K.stubShot(id, 'c03', { dawn: 0.25, pre: MRS[id] ? (R2, T) => R2[id] - T.MR(MRS[id]) : 0 }));
}
