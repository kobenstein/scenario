// Film 117 · c10 · Builder B2 · CH 4 · the hall of machines: two cyan discs, TNIK, the molecule, rentosertib, four rulers move, the loop as a PCB trace
// rows 4.01–4.23 · 23 rows · ~8:00.0–9:27.9 (times of audio/timing.json 23.12., placeholder clips C7 C3 C14 still estimated: anchor on row ids / s.w(phrase) only)
// STATUS: STUB – every row shows a storyboard card (K.stubShot). Replace with real shots (docs/MOTION.md, docs/shots.md); keep this header
// up to date (shots, carriers, wow). Load the four motion skills first (README).
// IN : MR3 hard cut (window strip on the tablet profile of 3.53)
// OUT: continuous into c11 (4.24: the light of the trace reaches rows of small figures)
// Rows (id · type · mark · what the picture shows, from docs/shots.md):
//   4.01  M N      That idea has already been tried, at Zhavoronkov's own company, Insilico Medicine.
//         > HARTER SCHNITT (Werbepause 3): ein Gebäude bei Nacht, ein waagrechtes Fensterband leuchtet an der Stelle der Tablette: INSILICO MEDICINE · ZHAVORONKOV'S COMPANY
//   4.02  M B      There, the software does something stranger than reading.
//         > drinnen eine Halle mit Maschinenscheiben (Kapitel-Welt 4): STRANGER THAN READING
//   4.03  E N      It invents.
//         > eine Scheibe zeichnet eine neue Form ins Leere: IT INVENTS
//   4.04  E N      One artificial intelligence system combed through mountains of biological data, looking fo
//         > System 1 (Scheibe A) kämmt Berge aus Datenblättern, ein Protein leuchtet gold auf: ONE PROTEIN · DRIVES SCARRING · LINKED TO AGING
//   4.05  E N      A second system then drew molecules that might block it, candidate after candidate, design
//         > System 2 (Scheibe B) zeichnet Molekül um Molekül (Strichzeichnungen), viele fallen weg, das beste bleibt: DESIGNS NO CHEMIST HAD SKETCHED
//   4.06  E N      From a blank page to a finished molecule took about a year and a half.
//         > leeres Blatt → fertiges Molekül, darunter ein Balken ≈ 18 MONTHS
//   4.07  E B      That step usually swallows two and a half to four years.
//         > daneben der übliche Balken USUALLY 2.5–4 YEARS
//   4.08  E N      The drug is called rentosertib.
//         > das Molekül wird zur runden Tablette mit dem Namen RENTOSERTIB
//   4.09  E N      It was built for a lung disease in which tissue stiffens like an old scar.
//         > Lungen als flache Formen, ein Teil versteift wie altes Narbengewebe: LUNG DISEASE · TISSUE STIFFENS LIKE AN OLD SCAR
//   4.10  E B      Nobody designed it as a reverse aging drug.
//         > ein Etikett REVERSE AGING DRUG wird durchgestrichen: NOT DESIGNED FOR THAT
//   4.11  E N      But when researchers ran the patients' blood through four different aging clocks, all four
//         > Blut der Patienten läuft durch vier Alters-Lineale, alle vier Marker gleiten nach links: 4 AGING CLOCKS · SAME WAY
//   4.12  E B      After just four weeks, the people on the highest dose read around three years younger than
//         > zwei Gruppen HIGHEST DOSE · DUMMY PILL, Abstand der Marker: ≈ 3 YEARS YOUNGER · AFTER 4 WEEKS (Quelle im Tag)
//   4.13  M N      Stay with that for a moment.
//         > Halt: die Tablette dreht sich langsam im Licht
//   4.14  M B      A pill.
//         > A PILL
//   4.15  M B      Swallowed.
//         > sie fällt: SWALLOWED
//   4.16  M B      Shaped largely by software.
//         > feine Platinenlinien zeichnen sich in die Tablette: SHAPED BY SOFTWARE
//   4.17  E N      Not aimed at one organ, but carried by the blood to everything.
//         > Körperumriss: die Tablette löst sich, goldenes Licht läuft durchs Blut zu allen elf Organpunkten: CARRIED TO EVERYTHING
//   4.18  M N      And look at how it was found.
//         > Rückzug: die beiden Scheiben stehen wieder in der Halle: HOW IT WAS FOUND
//   4.19  M B      One machine reads how old your organs are.
//         > Scheibe A liest den Ausdruck mit elf Zeilen: READS
//   4.20  M B      Another designs a molecule.
//         > Scheibe B zeichnet ein Molekül: DESIGNS
//   4.21  E B *    Then the first reads again, to see what moved.
//         > eine Platinenspur führt von B zurück zu A, A liest erneut, ein Marker rückt: READS AGAIN (Wow Kapitel 4)
//   4.22  E N      A human team can test a few ideas a year.
//         > Jahresbalken mit drei Punkten: A HUMAN TEAM · A FEW IDEAS A YEAR
//   4.23  E B      Software can rank thousands before lunch, and it never falls in love with its own first gu
//         > eine Säule aus tausenden Kandidaten sortiert sich im Nu, die erste Idee rutscht nach unten: THOUSANDS · BEFORE LUNCH
import * as K from '../lib/f117_kit.mjs';

const ROWS = ["4.01", "4.02", "4.03", "4.04", "4.05", "4.06", "4.07", "4.08", "4.09", "4.10", "4.11", "4.12", "4.13", "4.14", "4.15", "4.16", "4.17", "4.18", "4.19", "4.20", "4.21", "4.22", "4.23"];
export default async function c10(Tm, R) {
  // 4.01: the mid-roll hard cut lands on the studio time: pre = R[id] − T.MR(3)
  const MRS = { '2.01': 1, '3.01': 2, '4.01': 3, '5.01': 4, '6.01': 5 };
  return ROWS.map((id) => K.stubShot(id, 'c10', { dawn: 0, pre: MRS[id] ? (R2, T) => R2[id] - T.MR(MRS[id]) : 0 }));
}
