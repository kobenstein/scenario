// Film 117 · c05 · Builder B1 · CH 2 · the dark lab bench: one tube, proteins, eleven organ ages (wow 2.09)
// rows 2.01–2.27 · 27 rows · ~1:51.4–3:18.3 (times of audio/timing.json 23.12., placeholder clips C7 C3 C14 still estimated: anchor on row ids / s.w(phrase) only)
// STATUS: S5 (2.06–2.09, the printout = wow of ch. 2) = REFERENCE SHOT by the Bild-Lead; all other rows still stubs. B1 owns all of it:
// refine S5 and build the rest around it (5-second test + motion critic per station, README §Bau-Ablauf); keep this header up to date.
// IN : MR1 hard cut (tube on the line of 1.16)
// OUT: continuous into c06 (2.28: the tube light sinks, a second round window opens)
// Rows (id · type · mark · what the picture shows, from docs/shots.md):
//   2.01  S N      Take a single tube of your blood.
//         > HARTER SCHNITT (Werbepause 1): ein einzelnes Blutröhrchen steht senkrecht an der Stelle der Linie, leuchtet amber (dein Blut = Mensch); dunkle Laborbank (Kapitel-Welt 2); ONE TUBE
//   2.02  E N      Floating in it are thousands of proteins, tiny messages your organs release as they work.
//         > Push ins Röhrchen: tausende Proteine schweben als kleine gefaltete Bänder; THOUSANDS OF PROTEINS · MESSAGES FROM YOUR ORGANS
//   2.03  E B      Each organ leaves its own handwriting.
//         > jedes Protein trägt einen Schriftzug; die Schriftzüge sortieren sich in Handschriften, jede an ein Organ-Icon am Rand: EACH ORGAN · ITS OWN HANDWRITING
//   2.04  E N      A learning algorithm, trained on blood from a huge number of people, has learned to tell t
//         > eine Cyan-Scheibe vor einer Wand aus tausenden Röhrchen (viele Menschen); Linien verbinden Handschriften mit Organen: TRAINED ON BLOOD FROM A HUGE NUMBER OF PEOPLE
//   2.05  E B      Then it judges how old each one looks.
//         > die Scheibe legt unter jede Handschrift ein Alters-Lineal: HOW OLD EACH ONE LOOKS
//   2.06  M N      Your heart.
//         > Zeile HEART: Herz-Icon + Lineal, der Marker landet
//   2.07  M B      Your liver.
//         > Zeile LIVER
//   2.08  M B      Your brain.
//         > Zeile BRAIN
//   2.09  E N *    Eleven separate readings from one sample.
//         > die Zeilen vervielfachen sich zum Ausdruck: elf Zeilen untereinander auf cremefarbenem Papier, je Organ-Icon + Lineal: 11 READINGS · 1 SAMPLE (Wow Kapitel 2)
//   2.10  M N      No doctor could do that by eye.
//         > eine Lupe gleitet über den Ausdruck, darunter bleibt alles gleich grau: NOT BY EYE
//   2.11  E N      The pattern is spread across too many proteins, each one shifting by a hair.
//         > Zoom in eine Zeile: hunderte feine Balken, jeder zittert um ein Haar; erst zusammen ergeben sie ein Muster; SPREAD ACROSS TOO MANY PROTEINS
//   2.12  E N      A machine doesn't need to understand why they shift.
//         > neben der Scheibe ein Kästchen WHY?, es bleibt zu und wird weggeschoben: DOESN'T NEED TO KNOW WHY
//   2.13  M N      It only needs to have seen enough bodies to know what a younger one looks like.
//         > ein Raster aus tausenden Körper-Silhouetten fließt in die Scheibe, eine junge leuchtet gold: SEEN ENOUGH BODIES
//   2.14  M B      And it keeps turning up something unsettling.
//         > zurück auf den Ausdruck: eine Zeile beginnt zu flackern
//   2.15  E N      Nearly one in five people carries one organ that has quietly run far ahead of the rest.
//         > fünf Figuren, bei einer läuft in einer Organzeile der Marker weit nach rechts: ≈ 1 IN 5 · ONE ORGAN RACING AHEAD
//   2.16  M N      You can feel perfectly fine and still have one part of you racing.
//         > du, aufrecht und entspannt; in deiner Silhouette glimmt ein Organ, sein Marker rast: FEEL FINE · ONE PART RACING
//   2.17  M B      Nothing hurts.
//         > NOTHING HURTS (keine Schmerzlinien, die Figur atmet ruhig)
//   2.18  M B      Nothing shows.
//         > NOTHING SHOWS (der Spiegel neben dir zeigt eine ganz normale Silhouette)
//   2.19  M N      Imagine learning at forty-five that the problem is your kidneys, not your heart.
//         > Stempel AGE 45; der Ausdruck: Zeile KIDNEYS markiert (Marker weit rechts), HEART normal: YOUR KIDNEYS, NOT YOUR HEART
//   2.20  E N      Every choice about food, sleep and checkups suddenly has a target.
//         > drei Icons Teller · Mond · Kalender, je ein Pfeil biegt zur Niere: A TARGET
//   2.21  M B      Now flip it.
//         > der Ausdruck dreht sich um wie eine Karte: FLIP IT
//   2.22  E N      Some people carry organs that read young.
//         > Zeilen, deren Marker links vom Kalenderalter stehen, leuchten gold: ORGANS THAT READ YOUNG
//   2.23  E N      When the brain and the immune system both came out young, the risk of dying during the stu
//         > Gehirn- und Immunzeile jung → zwei Balken RISK OF DYING IN THE STUDY, der zweite halb so hoch: LESS THAN HALF (Quelle im Tag)
//   2.24  E N      So a racing organ isn't a sentence.
//         > ein Stempel SENTENCE über dem rasenden Marker, er wird durchgestrichen
//   2.25  E B      It's an address.
//         > die markierte Zeile wird zum Adressanhänger mit Pin: AN ADDRESS
//   2.26  M B      It tells you where to look first.
//         > der Pin sticht in einen Körperumriss an die Niere: WHERE TO LOOK FIRST
//   2.27  M N      For now, these blood readings live mostly in research labs, not in your doctor's office.
//         > der Ausdruck gleitet in ein Laborfenster; daneben die Praxis deiner Ärztin, noch dunkel: RESEARCH LABS · NOT YET AT YOUR DOCTOR'S
import * as K from '../lib/f117_kit.mjs';
const { P, rgba, clamp, lerp, span, sineIO, expoOut, big, caps, GOLD, AMBER, CY } = K;

const ROWS = ["2.01","2.02","2.03","2.04","2.05","2.10","2.11","2.12","2.13","2.14","2.15","2.16","2.17","2.18","2.19","2.20","2.21","2.22","2.23","2.24","2.25","2.26","2.27"];
// the reading of one 60-year-old (illustration, not data): most organs near 60, the kidneys well ahead (2.19), the immune system young
export const READING = [['heart', 57], ['liver', 63], ['brain', 55], ['lung', 61], ['kidney', 68], ['intestine', 59], ['pancreas', 60], ['artery', 64], ['immune', 51], ['muscle', 62], ['fat', 58]];
export default async function c05(Tm, R) {
  // ================================================================ S5 HEART · LIVER · BRAIN → ELEVEN READINGS FROM ONE SAMPLE (2.06–2.09)
  // the dark lab bench of ch. 2: your tube stands left and feeds a thin amber line into the paper; the paper unrolls row by row on
  // "Your heart / liver / brain", then on "Eleven" the remaining eight rows run out in one breath (wow 2.09). Cyan line = your calendar age.
  const t6 = R['2.06'], t7 = R['2.07'], t8 = R['2.08'], t9 = R['2.09'];
  const S5 = { id: '2.06', pre: .15, out: { k: 'cut' },
    draw(ctx, t, s) {
      K.night(ctx, t, { glow: [900, 430, 1000, .42], stars: 30, seed: 22 });
      ctx.fillStyle = K.lin(ctx, 0, 840, 0, 1080, [[0, '#121a50'], [1, '#060a24']]); ctx.fillRect(-200, 840, 2400, 400);   // the bench
      ctx.fillStyle = rgba(AMBER.lit, .18); ctx.fillRect(-200, 840, 2400, 2);
      K.tube(ctx, t, 360, 846, 340, { fill: .6, glow: .8, label: 'YOU · 60' });
      const tE = s.w('Eleven', 0, t9), rowT = [t6, t7, t8];
      const rowU = (i) => (i < 3 ? span(t, rowT[i] - .15, rowT[i] + .55) : span(t, tE + .1 + (i - 3) * .11, tE + .7 + (i - 3) * .11));
      const nShown = t < tE ? (t >= t8 ? 3 : t >= t7 ? 2 : 1) : 3 + 8 * expoOut(span(t, tE, tE + 1.4));
      const RH = 56, full = 74 + 11 * RH + 30, frac = (74 + nShown * RH + 18) / full;
      const x = 760, y = 104, w = 900;
      // the amber feed line from the tube's cap to the paper's slot
      const fu = span(t, s.a, s.a + .6); ctx.strokeStyle = rgba(AMBER.base, .55 * fu); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(360, 506); ctx.bezierCurveTo(360, 300, 560, y + 6, x - 10, y + 6); ctx.stroke();
      ctx.fillStyle = K.lin(ctx, 0, 0, 0, 1, [[0, '#1d2a6e'], [1, '#0d1440']]); ctx.fillRect(x - 24, y - 16, w + 48, 18);   // the slot
      K.printout(ctx, t, { x, y, w, frac, head: 'ONE BLOOD SAMPLE · ORGAN AGES', ref: 60, rows: READING.map(([organ, v]) => ({ organ, v })), rowU, rowH: RH });
      ctx.fillStyle = CY.base; ctx.fillRect(x - 24, y - 16, w + 48, 2);
      // left: the count
      const cu = span(t, tE - .1, tE + .5);
      big(ctx, [['11', .7]], 110, 300, 190, cu, { glow: false, col: GOLD.lit });
      caps(ctx, 'READINGS', 120, 366, span(t, tE + .2, tE + .7), { size: 30, col: P.cream, spacing: .24 });
      caps(ctx, '1 SAMPLE', 120, 414, span(t, s.w('one sample', 0, tE + 1.4) - .1, s.w('one sample', 0, tE + 1.4) + .4), { size: 30, col: AMBER.lit, spacing: .24 });
    } };
  const pre = (id) => ({ '2.01': (R2, T) => R2['2.01'] - T.MR(1) }[id]);
  return [...ROWS.map((id) => K.stubShot(id, 'c05', { pre: pre(id) })), S5];
}
