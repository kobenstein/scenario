// Film 117 · c09 · Builder B2 · CH 3 · Kyoto 2006: Yamanaka's four switches → C3, machines search, LEITBILD anchor 2 (3.47)
// rows 3.32–3.53 · 23 rows · ~6:23.5–8:00.0 (times of audio/timing.json 23.12., placeholder clips C7 C3 C14 still estimated: anchor on row ids / s.w(phrase) only)
// STATUS: STUB – every row shows a storyboard card (K.stubShot). Replace with real shots (docs/MOTION.md, docs/shots.md); keep this header
// up to date (shots, carriers, wow). Load the four motion skills first (README).
// IN : continuous from c08
// OUT: C3 portal in (3.37 the folded promise note), back into 3.38; MR3 HARD CUT at T.MR(3): 3.53 the tablet turned to its thin side profile → 4.01 the horizontal window strip
// Rows (id · type · mark · what the picture shows, from docs/shots.md):
//   3.32  E N      But habits can only nudge.
//         > die Pfeile der Gewohnheiten sind kurz: ONLY A NUDGE
//   3.33  E N      To truly rewind, someone has to reach inside the cell and change which pages are open.
//         > eine Hand greift in die Zelle und blättert die Seiten um: TO TRULY REWIND · CHANGE WHICH PAGES ARE OPEN
//   3.34  M N      The way in was found twenty years ago, in Kyoto.
//         > Kyoto bei Nacht, ein Laborfenster, Hügel dahinter; Stempel KYOTO · 2006
//   3.35  M B      Shinya Yamanaka had become a doctor at his father's urging, then left the clinic because h
//         > Namenskarte SHINYA YAMANAKA; eine Klinikfigur geht von einer Tür weg: DOCTOR → LEFT THE CLINIC
//   3.36  E N      He went looking for the switches that keep an embryo young.
//         > vier Lichtschalter in einer Reihe, dahinter eine junge Embryonalzelle, die leuchtet: SWITCHES THAT KEEP AN EMBRYO YOUNG
//   3.37  M N      The project was so risky that he made a young colleague an unusual promise.
//         > zwischen zwei Figuren ein kleiner gefalteter Zettel: A PROMISE (Portal hinein für den Clip)
//   C3    C -      [CLIP C3]
//         > ORIGINALCLIP Yamanaka bildfüllend, rein durch den Zettel, Bauchbinde ORIGINAL FOOTAGE · SHINYA YAMANAKA · NOBEL PRIZE 2012 · NOBEL PRIZE INTERVIEW · 2017; raus per Pull in den zugefalteten Zettel von 3.38
//   3.38  M B      The colleague never needed that job.
//         > der Zettel faltet sich zu und gleitet weg: NEVER NEEDED
//   3.39  E B      The switches were real.
//         > die vier Schalter klicken an, Licht fließt: REAL · NOBEL PRIZE 2012
//   3.40  E N      And for almost two decades after that, every new version of them was tuned by hand.
//         > ein langer Zeitstrahl 2006 → 2026, eine Hand dreht einen Schalter von Hand: TUNED BY HAND
//   3.41  E B      One careful guess.
//         > ein einzelner Punkt auf dem Strahl: ONE GUESS
//   3.42  E B      One experiment.
//         > ein Kolben: ONE EXPERIMENT
//   3.43  E B      Often one year at a time.
//         > der Strahl rückt Jahr für Jahr vor: ONE YEAR AT A TIME
//   3.44  E N      Machines don't search like that.
//         > am Ende des Strahls erscheint eine Cyan-Scheibe: MACHINES DON'T SEARCH LIKE THAT
//   3.45  E B      Some artificial intelligence models have learned the shapes of proteins the way a chatbot 
//         > Proteinbänder fließen in die Scheibe wie Wörter in ein Chatfenster: PROTEIN SHAPES · LEARNED LIKE WORDS
//   3.46  E B      One of them, built at OpenAI, was handed two of those switches and asked to redesign them.
//         > Label OPENAI; zwei der vier Schalter wandern in die Scheibe und verwandeln ihre Form: REDESIGN
//   3.47  W N A *  Its versions sent a reprogramming signal more than fifty times stronger than the originals
//         > LEITBILD-Anker 2: die neuen Schalter werden zur Rückspul-Taste, du mit der Hand daran; die Dreiecke flammen weit heller auf als zuvor, Balken ORIGINAL vs NEW: > 50× STRONGER (Wow Kapitel 3)
//   3.48  W B      Only in cells in a lab so far.
//         > kleine Schale im Eck des Leitbilds: ONLY IN CELLS IN A LAB
//   3.49  E N      But a twenty-year habit of guessing had just been beaten.
//         > der Zeitstrahl der Handarbeit (20 Jahre) schrumpft zu einem Punkt: A 20-YEAR HABIT · BEATEN
//   3.50  E N      Still, a cell in a lab isn't a body.
//         > eine Zelle in der Schale neben einem ganzen Körperumriss: A CELL ISN'T A BODY
//   3.51  E B      Even a perfect switch would have to reach every organ you own.
//         > vom Schalter laufen Linien zu elf Organpunkten im Körper, viele erreichen ihr Ziel nicht: EVERY ORGAN YOU OWN
//   3.52  M B      Which raises a bolder idea.
//         > eine Seite schlägt um: A BOLDER IDEA
//   3.53  E N MR   What if a machine skipped the switches altogether, and went straight for something you cou
//         > die Schalter verblassen, eine flache runde Tablette liegt in einer Hand: SOMETHING YOU COULD SWALLOW (MR: Tablette im Profil reimt auf das Fensterband in 4.01)
import * as K from '../lib/f117_kit.mjs';

const ROWS = ["3.32", "3.33", "3.34", "3.35", "3.36", "3.37", "C3", "3.38", "3.39", "3.40", "3.41", "3.42", "3.43", "3.44", "3.45", "3.46", "3.47", "3.48", "3.49", "3.50", "3.51", "3.52", "3.53"];
export default async function c09(Tm, R) {
  const MRS = { '2.01': 1, '3.01': 2, '4.01': 3, '5.01': 4, '6.01': 5 };
  return ROWS.map((id) => K.stubShot(id, 'c09', { dawn: 0, pre: MRS[id] ? (R2, T) => R2[id] - T.MR(MRS[id]) : 0 }));
}
