// Film 117 · c06 · Builder B1 · CH 2 · the second window: the eye photo, the optician, Zhavoronkov → C7, aging clocks as rulers
// rows 2.28–2.40 · 14 rows · ~3:18.3–4:30.2 (times of audio/timing.json 23.12., placeholder clips C7 C3 C14 still estimated: anchor on row ids / s.w(phrase) only)
// STATUS: STUB – every row shows a storyboard card (K.stubShot). Replace with real shots (docs/MOTION.md, docs/shots.md); keep this header
// up to date (shots, carriers, wow). Load the four motion skills first (README).
// IN : continuous from c05
// OUT: C7 portal in (2.34 name card frame), C7 pulls back into 2.35; MR2 HARD CUT at T.MR(2): 2.40 the gold marker bar → 3.01 the rusted bolt
// Rows (id · type · mark · what the picture shows, from docs/shots.md):
//   2.28  M N      And blood isn't the only window.
//         > das Röhrchenlicht sinkt, daneben öffnet sich ein zweites, rundes Fenster: ANOTHER WINDOW
//   2.29  E N      The back of your eye is the one place a doctor can see your blood vessels and nerves direc
//         > Augenhintergrund: runde Amber-Scheibe, Gefäßbaum wächst Ast für Ast, Sehnervscheibe: VESSELS + NERVES · NO CUTTING
//   2.30  M B      Show artificial intelligence a single photo of it, and it will estimate your age.
//         > das Bild wird zum Foto im Rahmen, eine Cyan-Scheibe liest es, eine Zahl rollt: ESTIMATED AGE 63
//   2.31  E N      When its guess runs well ahead of the calendar, that gap tends to follow your health.
//         > zwei Zahlen nebeneinander: CALENDAR 60 · EYE 66, eine Klammer GAP, daran hängt eine Gesundheitslinie: THE GAP FOLLOWS YOUR HEALTH
//   2.32  S N      Imagine that at the optician one day.
//         > beim Optiker an einem Morgen: du am Augengerät, Schaufenster, warmes Licht
//   2.33  M B      A flash of light, a few seconds of waiting, and next to your new prescription, a second nu
//         > ein Blitz (Weißgold), drei Punkte warten, dann der Zettel: neue Sehstärke −1.25 und daneben eine zweite Zahl EYE AGE 58
//   2.34  E N      Alex Zhavoronkov builds machines like these, and he makes a claim that sounds almost rude 
//         > Namenskarte ALEX ZHAVORONKOV · INSILICO MEDICINE, dahinter seine Maschinen als Cyan-Scheiben; die Denkblase einer Ärztin mit Fragezeichen platzt
//   C7    C -      [CLIP C7]
//         > ORIGINALCLIP Zhavoronkov bildfüllend, rein per Portal durch den Fotorahmen, Bauchbinde ORIGINAL FOOTAGE · ALEX ZHAVORONKOV · FOUNDER & CEO, INSILICO MEDICINE · BIOCENTURY · 18 DEC 2026; raus per Pull in die Karte von 2.35
//   2.35  E N      If he's right, the most revealing medical test of your life might not need a needle at all
//         > Karte: eine Spritze wird durchgestrichen, ein Kamerablitz bleibt: NO NEEDLE
//   2.36  E N      So your age isn't one number.
//         > der Alters-Stempel 60 zerfällt in viele kleine Zahlen: NOT ONE NUMBER
//   2.37  E B      It's a set of readings.
//         > die kleinen Zahlen ordnen sich zu den elf Zeilen des Ausdrucks: A SET OF READINGS
//   2.38  E B      Scientists call them aging clocks.
//         > über den Linealen das Wort AGING CLOCKS (keine Zifferblätter, nur Lineale)
//   2.39  E N      And unlike the date on your birth certificate, a clock can move.
//         > links eine Geburtsurkunde mit festem Datum, rechts ein Lineal, dessen Marker in beide Richtungen gleitet: A CLOCK CAN MOVE
//   2.40  E B MR   But what is actually moving, while one of those clocks runs ahead?
//         > ein Marker rast nach vorn, Kamera fährt auf den goldenen Markerbalken: WHAT IS MOVING? (MR: der Balken reimt auf den rostigen Bolzen in 3.01)
import * as K from '../lib/f117_kit.mjs';

const ROWS = ["2.28", "2.29", "2.30", "2.31", "2.32", "2.33", "2.34", "C7", "2.35", "2.36", "2.37", "2.38", "2.39", "2.40"];
export default async function c06(Tm, R) {
  const MRS = { '2.01': 1, '3.01': 2, '4.01': 3, '5.01': 4, '6.01': 5 };
  return ROWS.map((id) => K.stubShot(id, 'c06', { dawn: 0, pre: MRS[id] ? (R2, T) => R2[id] - T.MR(MRS[id]) : 0 }));
}
