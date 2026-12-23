// Film 117 · c02 · Builder B1 · HOOK · the bathroom at 60, the three notes, into the mirror
// rows H.04–H.11 · 8 rows · ~0:08.4–0:33.7 (times of audio/timing.json 23.12., placeholder clips C7 C3 C14 still estimated: anchor on row ids / s.w(phrase) only)
// STATUS: S2 (H.04–H.08) = REFERENCE SHOT by the Bild-Lead; H.09–H.11 still stubs. B1 owns all of it: refine S2, build the dive into the
// glass (H.09) and the cells; 5-second test + motion critic per station (README §Bau-Ablauf); keep this header up to date.
// IN : iris from the press light (c01)
// OUT: H.09 the camera dives into the mirror glass: oval → round microscope disc; c03 continues inside the disc
// Rows (id · type · mark · what the picture shows, from docs/shots.md):
//   H.04  S N      Picture the morning you turn sixty.
//         > Badezimmer im ersten Morgenlicht: ovaler Spiegel, Lampe darüber (Heldenlicht), dunkle Kacheln, du von hinten vor dem Waschbecken; der Alters-Stempel rollt groß auf 60 und schrumpft nach oben links: AGE 60
//   H.05  S B      You're at the bathroom mirror, and your body has been leaving you notes.
//         > drei Papierzettel flattern an den Spiegelrahmen und bleiben kleben, noch leer; du beugst dich nicht, du siehst hin
//   H.06  M N      A cut on the back of your hand, weeks old, still open.
//         > Push auf Zettel 1: Handrücken mit einem goldenen Schnitt, der offen bleibt; Stempel WEEKS OLD · STILL OPEN
//   H.07  M N      A December cold you can still hear in your chest.
//         > Zettel 2: Brustkorb mit Atemwölkchen, die nicht abreißen; Kalenderblatt DEC; HEARD IN YOUR CHEST
//   H.08  M N      The suitcase you couldn't lift into the overhead bin.
//         > Zettel 3: Koffer unter einer Gepäckablage, er rutscht zurück nach unten; COULDN'T LIFT IT
//   H.09  S N      Here is what the mirror doesn't show.
//         > Kamera gleitet an den Zetteln vorbei ins Spiegelglas: das Spiegelbild wird unscharf, das Glas wird zur runden Mikroskopscheibe (Träger: Spiegel-Oval → Scheibe)
//   H.10  E N      Everything your cells knew when you were young is still written inside them.
//         > in der Scheibe: Hautzellen, in jedem Zellkern ein winziges Buch, alle Seiten beschrieben; EVERYTHING YOUR CELLS KNEW · STILL WRITTEN
//   H.11  E B      They simply stopped reading most of it.
//         > die meisten Seiten dimmen, nur wenige bleiben hell (gelesen = hell, ungelesen = dunkel); STOPPED READING
import * as K from '../lib/f117_kit.mjs';
const { P, rgba, clamp, lerp, span, sineIO, quartIO, big, caps, GOLD, AMBER, BATH } = K;

export default async function c02(Tm, R) {
  // ================================================================ S2 THE MORNING AT 60 (H.04–H.08): one fixed bathroom, the camera moves
  // H.04 wide: first light in the window, the lamp, you from behind; AGE rolls up to 60 big on the left and settles small top left.
  // H.05 three blank notes stick to the mirror frame (one after another). H.06/H.07/H.08 the camera glides to each note in turn, the drawing
  // appears on it, the line of the VO stands left as a caption. (H.09: B1 dives into the glass from here.)
  const t4 = R['H.04'], t5 = R['H.05'], t6 = R['H.06'], t7 = R['H.07'], t8 = R['H.08'];
  const N = BATH.notes, KEYS = [   // camera keys: z, world point (cx, cy) brought to screen point (sx, sy)
    [t4 - .5, 1.0, 960, 540, 960, 540], [t5 + 3.2, 1.07, 1120, 480, 1010, 520],
    [t6 - .2, 1.07, 1120, 480, 1010, 520], [t6 + .9, 1.55, N.cut[0], N.cut[1], 1280, 400],
    [t7 - .3, 1.55, N.cut[0], N.cut[1], 1280, 400], [t7 + .7, 1.55, N.cold[0], N.cold[1], 1280, 440],
    [t8 - .3, 1.55, N.cold[0], N.cold[1], 1280, 440], [t8 + .8, 1.55, N.case[0], N.case[1], 1280, 470]];
  const camAt = (t) => { let i = 0; while (i < KEYS.length - 2 && t >= KEYS[i + 1][0]) i++; const A = KEYS[i], B = KEYS[i + 1], e = quartIO(span(t, A[0], B[0]));
    return { z: lerp(A[1], B[1], e), cx: lerp(A[2], B[2], e), cy: lerp(A[3], B[3], e), sx: lerp(A[4], B[4], e), sy: lerp(A[5], B[5], e) }; };
  const S2 = { id: 'H.04', pre: .2, out: { k: 'cut' },
    draw(ctx, t, s) {
      const tN = s.w('notes', 0, t5 + 2.5), c = camAt(t);
      const stick = (i) => span(t, tN - .1 + i * .28, tN + .5 + i * .28);
      ctx.save(); ctx.translate(c.sx, c.sy); ctx.scale(c.z, c.z); ctx.translate(-c.cx, -c.cy);
      K.bathroom(ctx, t, { dawn: .18 + .25 * span(t, t4 - .5, t8 + 3), lamp: 1, notes: {
        cut: { u: stick(0), ink: span(t, t6 + .2, t6 + 1), heal: 0, label: 'WEEKS OLD' },
        cold: { u: stick(1), ink: span(t, t7 + .1, t7 + .9), label: 'SINCE DEC' },
        case: { u: stick(2), ink: span(t, t8 + .1, t8 + .9), label: 'TOO HEAVY' } } });
      ctx.restore();
      // AGE 60: rolls up big, then settles small at the top left (screen space, it stays while the camera moves)
      const ru = span(t, t4 + .1, t4 + .5), mv = sineIO(span(t, t4 + 2.2, t4 + 3.2));
      K.ageStamp(ctx, t, lerp(130, 110, mv), lerp(560, 236, mv), { u: ru, from: 41, to: 60, k: span(t, t4 + .1, t4 + 1.5), size: lerp(230, 92, mv) });
      // the line of each note, left
      const line = (t0, t1, a, b) => { const u = span(t, t0 - .1, t0 + .5) * (1 - span(t, t1 - .5, t1 - .1)); if (u <= 0) return; big(ctx, a, 110, 560, 92, u, { glow: false }); caps(ctx, b, 114, 624, span(u, .3, 1), { size: 26, col: GOLD.lit, spacing: .2 }); };
      line(t6 + .3, t7, 'A cut', 'WEEKS OLD · STILL OPEN');
      line(t7 + .3, t8, 'A cold', 'SINCE DECEMBER · STILL IN YOUR CHEST');
      line(t8 + .3, s.b + .6, 'A suitcase', "YOU COULDN'T LIFT IT");
    } };
  const STUBS = ['H.09', 'H.10', 'H.11'].map((id) => K.stubShot(id, 'c02', { dawn: .25 }));
  return [S2, ...STUBS];
}
