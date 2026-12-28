// You with one ear on the ground: on the road in 1.05 and on the back of the whale in 1.06.
import {
  blob, form, limb, mix, mixHex, rgba, scaled, sh, shading,
} from '../../../../bausatz/index.mjs';
import { headF } from '../../../../bausatz/person-parts.mjs';

/**
 * You lie on your belly, seen from the side, head to the left, one cheek down, the face towards us. x, y = the ground under your middle, long = your length in px.
 * hush 0..1 = the arm with the raised finger: quiet now · t = you breathe · tip = rotation of the ground · l 0..1 = light from the left, top 0..1 = from above, shade 0..1 = how dark the side near the ground is
 */
export function lying(ctx, x, y, long, { look, hair = 'short', t = 0, hush = 0, tip = 0, l = 1, top = 0.8, shade = 0.7 }) {
  scaled(ctx, x, y, long / 1000, (c) => {
    const [coat, coatLit, coatDark] = look.coat;
    const [cloth, clothLit, clothDark] = look.legs;
    const [skin, skinLit, skinDark] = look.skin;
    const rise = 5 * Math.sin(t * 1.85);
    const lit = (...steps) => shading(look, ...steps);

    // legs and shoes, the far leg first
    for (const [dx, dy, colour] of [[-26, -16, clothDark], [0, 0, cloth]]) {
      form(c, limb([[170 + dx, -58 + dy], [310 + dx, -40 + dy], [440 + dx, -34 + dy]], [50, 38, 27]), colour, ...lit(sh(300, -90, 300, -46, clothLit, top * 0.6), sh(300, 6, 300, -30, '#070a22', 0.7)));
      form(c, (q) => blob(q, [[424 + dx, -60 + dy, 1], [462 + dx, -60 + dy], [500 + dx, -36 + dy], [508 + dx, -4 + dy], [488 + dx, 3 + dy], [462 + dx, -8 + dy], [424 + dx, -12 + dy, 1]]), look.shoe, ...lit(sh(470, -66, 470, -34, clothLit, top * 0.5)));
    }

    // the coat: hem at the hips, a round back that rises and falls
    form(c, (q) => blob(q, [[-250, -24], [-266, -74], [-226, -112], [-120, -140 - rise], [20, -136 - rise], [130, -122], [206, -128, 1], [226, -58], [232, 0, 1], [40, 0], [-150, 0], [-240, 0]]), coat,
      ...lit(sh(0, 14, 0, -84, coatDark, shade), sh(-60, -156, -40, -92, coatLit, top), sh(-280, -60, -190, -50, coatLit, 0.6 * l)));
    form(c, limb([[100, -118], [120, -70], [112, -6]], [3, 4, 3], 14), rgba(coatDark, 0.7));

    // the far arm: the hand flat on the ground beyond the head, then up with one finger. It passes behind the head, so the face stays free
    const palm = [mix(-430, -286, hush), mix(-22, -296, hush) - 40 * Math.sin(Math.PI * hush)];
    const elbow = [mix(-330, -236, hush), mix(-60, -186, hush)];
    form(c, limb([[-176, -84], elbow, [palm[0] + mix(34, 6, hush), palm[1] + mix(-4, 42, hush)]], [40, 34, 25]), mixHex(coat, coatDark, 0.18), ...lit(sh(-190, 0, -230, -110, coatDark, shade), sh(-290, -150, -240, -130, coatLit, top)));
    const inHand = [sh(palm[0] + 22, palm[1] + 40, palm[0], palm[1], skinDark, 0.6), sh(palm[0] - 34, palm[1] - 30, palm[0] - 4, palm[1], skinLit, 0.75)];
    form(c, limb([[palm[0], palm[1] - 6], [palm[0] - mix(40, 2, hush), palm[1] - mix(-6, 46, hush)], [palm[0] - mix(58, -3, hush), palm[1] - mix(-8, 74, hush)]], [12, 10, 8], 14), skin, ...lit(...inHand));
    form(c, limb([[palm[0] + 8, palm[1] + 22], [palm[0], palm[1] - 2]], [22, 21], 12), skin, ...lit(...inHand));
    form(c, limb([[palm[0] + 16, palm[1] + 6], [palm[0] - 16, palm[1] + 9]], [9, 8], 8), skin, ...lit(...inHand));

    // the hood lies in the neck, the head rests on its ear
    c.save();
    c.translate(-344, -58);
    c.rotate(-Math.PI / 2 + 0.05 * Math.sin(t * 0.8));
    headF(c, look, hair, 0.16, 0, { l: top, r: 0.05 });
    c.restore();
    form(c, limb([[-222, -100], [-256, -70], [-250, -26]], [30, 34, 26], 18), coat, ...lit(sh(-240, 0, -250, -66, coatDark, 0.8), sh(-262, -130, -256, -84, coatLit, top)));

  }, tip);
}

/** The dark patch under you: `push` units longer on the side away from the light */
export const lyingShade = (ctx, x, y, long, push, colour, a = 0.6, tip = 0) => scaled(ctx, x, y, long / 1000, (c) => {
  form(c, (q) => blob(q, [[-440, -4], [-330, -16], [200, -16], [500, -12], [520, 8], [470 + push, 34], [180 + push, 46], [-220 + push, 48], [-380 + push, 34]]), rgba(colour, a));
}, tip);
