// Film 117 · c02 · Builder B1 · HOOK · the bathroom at 60, the three notes, into the mirror, the skin cells that stopped reading
// rows H.04–H.11 · 8 rows · ~0:08.4–0:33.7 (anchor on row ids / s.w(phrase) only)
// STATUS (B1, 23.12.): built. ONE shot S2 (H.04–H.11) in one world: the bathroom with the camera gliding note to note, then THROUGH the
//   glass: the mirror oval moves to the microscope disc K.MICRO and opens to a circle (carrier: mirror oval → round lens), the room goes
//   dark round it (K.microRim), the skin cells with a tiny book in every nucleus fill the lens. c03 continues in the same lens (same state).
//   Done from the self-critique of the reference: your reflection shows (you stand at the mirror's left edge, kit BATH.you), the wall has
//   tiles + lamp fall-off, the notes are DRAWN ON (K.note o.draw), the camera keeps the mirror frame right of the text column.
// Wow: none here (hook wow = H.01–H.03 and H.14). Onsets: H.04 AGE rolls → H.05 three notes stick (staggered) → H.06–H.08 camera to the note,
//   the drawing is drawn on, then the echo → H.09 the glide into the glass → H.10 the cells grow from the centre → H.11 the pages dim outward.
// IN : iris from the press light (c01)  ·  OUT: cut on identical state into c03 (inside the lens, books dim)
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
const { P, rgba, clamp, lerp, span, sineIO, quartIO, expoOut, big, caps, GOLD, AMBER, BATH, MICRO } = K;

// the lens state shared with c03 at the boundary H.12: field scale + all books dim
export const LENS_S = 230;
// Motion critic 24.12. (independent round): the glass was an empty dark oval in the middle of the frame for the whole note push (H.05–H.09).
// Now the mirror holds a room: the lamp pool, a slanted shaft of first light, and YOUR reflection (front, faceless) big enough that head and
// shoulders sit in the glass at every note position of the camera. It fades with rf (the dive at H.09), as the kit's reflection did.
function mirrorIn(g, t, [x, y, w, h], rf) {
  const [mx, my, mrx, mry] = BATH.mirror, [yx] = BATH.you;
  g.fillStyle = K.lin(g, 0, y, 0, y + h, [[0, '#26306e'], [.55, '#1a2360'], [1, '#0e1546']]); g.fillRect(x, y, w, h);
  g.fillStyle = K.rad(g, mx, my - mry * .95, mry * 1.15, [[0, rgba(AMBER.lit, .3)], [.5, rgba(AMBER.base, .1)], [1, rgba(AMBER.base, 0)]]); g.fillRect(x, y, w, h);
  // first light from the window behind you, reflected as a soft slanted shaft (moves a touch with the dawn)
  g.save(); g.globalCompositeOperation = 'lighter'; const sx = mx + 60 + 14 * Math.sin(t * .21);
  g.fillStyle = K.lin(g, sx - 140, 0, sx + 140, 0, [[0, rgba(K.DAWN.sun, 0)], [.5, rgba(K.DAWN.sun, .09)], [1, rgba(K.DAWN.sun, 0)]]);
  g.beginPath(); g.moveTo(sx - 40, y); g.lineTo(sx + 120, y); g.lineTo(sx - 60, y + h); g.lineTo(sx - 260, y + h); g.closePath(); g.fill(); g.restore();
  if (rf > 0) {   // you, seen from the front in the glass: head and shoulders in the middle of the oval, lit from the lamp above
    g.save(); g.globalAlpha *= .7 * rf; K.du(g, lerp(yx, mx, .55), my + 610, 640, { view: 'front', hood: false, look: .08 + .03 * Math.sin(t * .4), light: -1, back: .3, rim: AMBER.lit }); g.restore();
    g.fillStyle = rgba(K.ROOM.glass, .24 * rf); g.fillRect(x, y, w, h);
  }
  g.save(); g.globalCompositeOperation = 'lighter';
  g.fillStyle = K.lin(g, mx - mrx, my - mry, mx + mrx * .2, my + mry * .3, [[0, rgba('#cfe0ff', .12)], [.45, rgba('#cfe0ff', 0)]]); g.fillRect(x, y, w, h);
  g.restore();
}
export default async function c02(Tm, R) {
  const t4 = R['H.04'], t5 = R['H.05'], t6 = R['H.06'], t7 = R['H.07'], t8 = R['H.08'], t9 = R['H.09'], t10 = R['H.10'], t11 = R['H.11'], t12 = R['H.12'];
  const N = BATH.notes, [mx, my, mrx, mry] = BATH.mirror, zL = MICRO.r / mry;
  const KEYS = [   // camera keys: t, z, world point (cx, cy) brought to screen point (sx, sy)
    [t4 - .5, 1.0, 960, 540, 960, 540], [t5 + 3.2, 1.07, 1120, 480, 1010, 520],
    [t6 - .2, 1.07, 1120, 480, 1010, 520], [t6 + .9, 1.8, N.cut[0], N.cut[1], 1540, 420],
    [t7 - .3, 1.8, N.cut[0], N.cut[1], 1540, 420], [t7 + .7, 1.8, N.cold[0], N.cold[1], 1540, 460],
    [t8 - .3, 1.8, N.cold[0], N.cold[1], 1540, 460], [t8 + .8, 1.8, N.case[0], N.case[1], 1540, 500],
    [t9 - .3, 1.8, N.case[0], N.case[1], 1540, 500], [t9 + 1.3, zL, mx, my, MICRO.x, MICRO.y], [t12 + 5, zL * 1.01, mx, my, MICRO.x, MICRO.y]];
  const camAt = (t) => { let i = 0; while (i < KEYS.length - 2 && t >= KEYS[i + 1][0]) i++; const A = KEYS[i], B = KEYS[i + 1], e = quartIO(span(t, A[0], B[0]));
    return { z: lerp(A[1], B[1], e), cx: lerp(A[2], B[2], e), cy: lerp(A[3], B[3], e), sx: lerp(A[4], B[4], e), sy: lerp(A[5], B[5], e) }; };
  // ================================================================ S2 THE MORNING AT 60 → THROUGH THE GLASS → THE CELLS (H.04–H.11)
  const S2 = { id: 'H.04', pre: .2, out: { k: 'cut' },
    draw(ctx, t, s) {
      const tN = s.w('notes', 0, t5 + 2.5), c = camAt(t), stick = (i) => span(t, tN - .1 + i * .22, tN + .5 + i * .22);
      const tW = s.w('written', 0, t10 + 2.6), tStop = s.w('stopped', 0, t11 + .4);
      const dive = span(t, t9 - .3, t9 + 1.3), m = sineIO(span(t, t9 + .65, t10 + .35));   // m: the oval opens to the round lens, the room goes dark
      const inside = span(t, t9 + .45, t9 + 1.5);
      // the cells inside the glass (screen space): grow from the centre, push in slowly, books readable, then the pages dim outward on "stopped"
      const field = (cx) => K.skinField(cx, t, { x: MICRO.x, y: MICRO.y, s: lerp(104, LENS_S, sineIO(span(t, t9 + .5, t11 + .6))), u: span(t, t9 + .5, t10 + 1.1),
        read: (i) => 1 - span(t, tStop - .15 + K.SKIN[i].d * .09, tStop + .55 + K.SKIN[i].d * .09), books: span(t, t10 - .1, t10 + .9) });
      if (m < 1) {
        ctx.save(); ctx.translate(c.sx, c.sy); ctx.scale(c.z, c.z); ctx.translate(-c.cx, -c.cy);
        const rf = 1 - span(t, t9, t9 + .9);
        K.bathroom(ctx, t, { dawn: .18 + .25 * span(t, t4 - .5, t8 + 3), lamp: 1, reflect: rf, inMirror: (g, rect) => mirrorIn(g, t, rect, rf), notes: {
          cut: { u: stick(0), draw: span(t, t6 + .15, t6 + 1.3), label: 'WEEKS OLD', lit: .5 * K.bump(t, t6 + .9, 1.6) },
          cold: { u: stick(1), draw: span(t, t7 + .05, t7 + 1.1), label: 'SINCE DEC', lit: .5 * K.bump(t, t7 + .8, 1.6) },
          case: { u: stick(2), draw: span(t, t8 + .05, t8 + 1.1), label: 'TOO HEAVY', lit: .5 * K.bump(t, t8 + .8, 1.6) } } });
        ctx.restore();
      }
      // the glass as a screen-space ellipse that opens to the lens circle; inside it the cells fade up while the reflection fades away
      const gx = c.sx + (mx - c.cx) * c.z, gy = c.sy + (my - c.cy) * c.z, rx = lerp(mrx * c.z, MICRO.r, m), ry = lerp(mry * c.z, MICRO.r, m);
      const cx0 = lerp(gx, MICRO.x, m), cy0 = lerp(gy, MICRO.y, m);
      if (inside > 0) { ctx.save(); ctx.beginPath(); ctx.ellipse(cx0, cy0, rx, ry, 0, 0, 7); ctx.clip(); ctx.globalAlpha *= sineIO(inside); field(ctx); ctx.restore(); }
      K.microRim(ctx, cx0, cy0, rx, ry, { a: m, rim: m });
      if (inside > 0 && m < 1) { ctx.save(); ctx.globalAlpha *= sineIO(inside) * (1 - m); ctx.strokeStyle = rgba(GOLD.lit, .6); ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(cx0, cy0, rx + 2, ry + 2, 0, 0, 7); ctx.stroke(); ctx.restore(); }
      // AGE 60: rolls up big, then settles small at the top left (it leaves when the camera goes into the glass)
      const ru = span(t, t4 + .1, t4 + .5) * (1 - span(t, t9 - .2, t9 + .4)), mv = sineIO(span(t, t4 + 2.2, t4 + 3.2));
      K.ageStamp(ctx, t, lerp(130, 110, mv), lerp(560, 236, mv), { u: ru, from: 41, to: 60, k: span(t, t4 + .1, t4 + 1.5), size: lerp(230, 92, mv) });
      // the echo of each sentence, left
      K.say(ctx, t, { a: t6 + .9, b: t7 + .1, big: 'A cut', caps: 'WEEKS OLD · STILL OPEN' });
      K.say(ctx, t, { a: t7 + .7, b: t8 + .1, big: 'A cold', caps: 'SINCE DECEMBER · STILL THERE' });
      K.say(ctx, t, { a: t8 + .7, b: t9 + .35, big: 'A suitcase', caps: "YOU COULDN'T LIFT IT" });
      K.say(ctx, t, { a: s.w("mirror doesn't", 0, t9 + .8) + .1, big: 'What the mirror', big2: "doesn't show", size: 80, y: 500, b: Math.min(t10 + .2, s.w('Everything', 0, t10) - .1) });
      K.say(ctx, t, { a: s.w('Everything', 0, t10) + .05, a2: tW - .05, ca: tW + .25, b: t11 + .1, big: 'Everything they knew,', big2: [['still ', null], ['written', K.GOLDT]], caps: 'INSIDE EVERY CELL', size: 72, y: 470 });
      K.say(ctx, t, { a: tStop, b: t12 + .25, big: 'Stopped reading', caps: 'MOST OF IT', y: 520 });
    } };
  return [S2];
}
