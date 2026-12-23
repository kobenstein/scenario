// Film 117 · c12 · Builder B3 · CH 5 · dawn: the body map, eyes, skin, the cut closes, the thymus fills back, winter
// rows 5.01–5.20 · 20 rows · ~10:13.9–11:27.3 (times of audio/timing.json 23.12., placeholder clips C7 C3 C14 still estimated: anchor on row ids / s.w(phrase) only)
// STATUS: STUB – every row shows a storyboard card (K.stubShot). Replace with real shots (docs/MOTION.md, docs/shots.md); keep this header
// up to date (shots, carriers, wow). Load the four motion skills first (README).
// IN : MR4 hard cut (body outline in the mirror oval of 4.39)
// OUT: 5.20 ends with a PORTAL into your coat sleeve (your upper arm in the winter street) → 5.21 muscle fibres fill the frame (c13)
// Rows (id · type · mark · what the picture shows, from docs/shots.md):
//   5.01  M N      The map would come from your blood.
//         > HARTER SCHNITT (Werbepause 4): ein Körperumriss an der Stelle des Spiegels, Morgenpalette (Kapitel-Welt 5); die Zeilen des Ausdrucks fliegen als Punkte an ihre Organe: THE MAP
//   5.02  M B      Wherever your organs run furthest ahead is where a treatment would aim.
//         > das am weitesten vorgelaufene Organ glüht, eine Ziellinie richtet sich darauf: A TREATMENT AIMS HERE
//   5.03  E B R    The same test, months later, would show whether it worked.
//         > MONTHS LATER: derselbe Test, der Marker ist zurückgerückt: DID IT WORK?
//   5.04  S N      And every likely target ends at that bathroom mirror.
//         > die Linien der Karte laufen in den Badezimmerspiegel, jetzt im Morgenlicht: EVERY TARGET ENDS AT THE MIRROR
//   5.05  E N      Your eyes are already in line: in twenty twenty-six, the first people received a rejuvenat
//         > Ziel 1 Auge: ein Auge als flache Form, Stempel 2026 · FIRST PEOPLE · REJUVENATION THERAPY IN THE EYE, ein kleiner Pfeil zeigt in die richtige Richtung
//   5.06  M N      Then your skin, because skin is where the thirty-year rewind began.
//         > Ziel 2 Haut: die Schale aus dem Hook, Label WHERE THE 30-YEAR REWIND BEGAN
//   5.07  M B      The change that matters isn't vanity.
//         > ein Kosmetiktiegel wird durchgestrichen: NOT VANITY
//   5.08  M B R    It's that cut on your hand closing in days, the way it did when you fell off your bike as 
//         > Zettel 1: der Schnitt am Handrücken schließt sich in Tagen; kleines Bild daneben: ein Kind kippt vom Fahrrad und steht auf
//   5.09  M N      Then something you've probably never thought about.
//         > die Kamera gleitet vom Handrücken zur Brust
//   5.10  E N      Behind your breastbone sits a small organ called the thymus.
//         > Körperumriss, hinter dem Brustbein ein kleines zweilappiges Organ leuchtet: THE THYMUS
//   5.11  E B      It trains your immune cells, and it starts shrinking while you're still young.
//         > Immunzellen ziehen hindurch und leuchten auf; daneben ein Balken, der von 20 bis 60 schrumpft: TRAINS YOUR IMMUNE CELLS
//   5.12  E B      By sixty, much of it has turned to fat.
//         > bei 60 ist das Gold größtenteils durch fahles Fett ersetzt: BY 60 · MUCH OF IT FAT
//   5.13  M N      That's part of why a cold can sit in your chest for weeks.
//         > Zettel 2 (Atemwölkchen) hängt sich an den Thymus: WHY A COLD SITS IN YOUR CHEST
//   5.14  M B      And it may not be permanent.
//         > ein Fragezeichen kippt: MAY NOT BE PERMANENT
//   5.15  E N      In one small study, nine men in their fifties and sixties took a mix of drugs for a year.
//         > neun Männer-Figuren (50er und 60er), Streifen 1 YEAR, drei kleine Tabletten-Icons: 9 MEN · A MIX OF DRUGS
//   5.16  E B * R  On most of their scans, the fat in the thymus began giving way to working tissue again.
//         > Scans: das Fett weicht, goldenes Gewebe füllt sich zurück (Wow Kapitel 5a)
//   5.17  E B      Nine men, no comparison group.
//         > ehrliches Etikett: 9 MEN · NO COMPARISON GROUP
//   5.18  E B      But a shrunken organ, filling back in.
//         > das geschrumpfte Organ füllt sich weiter, ruhiger Halt
//   5.19  M N      The feeling would be simple.
//         > du trittst vor die Haustür, Winterluft
//   5.20  S B      Winter comes, and you stay well.
//         > Winterstraße im Morgenlicht, Schnee, du gehst ruhig und gesund: WINTER COMES · YOU STAY WELL
import * as K from '../lib/f117_kit.mjs';

const ROWS = ["5.01", "5.02", "5.03", "5.04", "5.05", "5.06", "5.07", "5.08", "5.09", "5.10", "5.11", "5.12", "5.13", "5.14", "5.15", "5.16", "5.17", "5.18", "5.19", "5.20"];
export default async function c12(Tm, R) {
  // 5.01: the mid-roll hard cut lands on the studio time: pre = R[id] − T.MR(4)
  const MRS = { '2.01': 1, '3.01': 2, '4.01': 3, '5.01': 4, '6.01': 5 };
  return ROWS.map((id) => K.stubShot(id, 'c12', { dawn: 0.85, pre: MRS[id] ? (R2, T) => R2[id] - T.MR(MRS[id]) : 0 }));
}
