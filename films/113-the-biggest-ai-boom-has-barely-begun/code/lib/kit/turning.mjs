// lib/kit/turning.mjs · personT(ctx, x, y, h, options): a person who turns round on the spot, arms hanging. u 0 = from the side (side 1 faces right, −1 left) … 1 = from the front, with back: 1 from behind.
// Both ends are exactly personS and personF with arms: 'down', so he can stop, turn and walk on without a cut. The head turns first. sit 0 … 1 lets him sink onto a chair meanwhile
import { lin, mix } from '../../engine.mjs';
import { CUT, LOOK, hand, head, mirrored, neck, onlyKnown, painter, seams, toeCap } from './figure.mjs';
import { mixHex, orb, scaled, sh } from './grain.mjs';
import { even, limb, morph } from './shape.mjs';
import { s2 } from './time.mjs';

export function personT(ctx, x, y, h, options = {}) {
  const { t = 0, u = 0, side = 1, back = 0, sit = 0, nod = 0, look = LOOK.coat, hair = 'short', l = 1, r = .4, shade = .55, short = look.short ?? 0, ...rest } = options;
  onlyKnown('personT', rest);
  scaled(ctx, x, y, h / 1000, (c) => {
    const e = s2(u), into = (profile, facing) => mix(profile, facing, e), seated = (standing, sitting) => mix(standing, sitting, sit), cropped = (long, jacket) => mix(long, jacket, short);
    const become = (profile, facing, n) => morph(even(mirrored(profile, side), n), even(facing, n), e);      // a pattern piece on its way from the side view to the front view
    const [cloth, lit, dark] = look.coat, sleeve = look.arms || look.coat, { part, round, light, edge, edges } = painter(c, look, l, r), sink = 214 * sit - 1.5 * Math.sin(1.85 * t), hem = mix(seated(-290, back ? -484 : -452), -444, short);
    const NEAR = { s: back ? side : -side, foot: -46, root: -10, elbow: -12, wrist: 8, palm: 12, widths: [50, 46], turned: 1 }, FAR = { s: -NEAR.s, foot: 32, root: 0, elbow: -6, wrist: 22, palm: 26, widths: [42, 38], turned: e };      // s = the side of the screen on which this arm and leg end up

    for (const { s, foot } of [FAR, NEAR]) {
      const goal = s * seated(45, 74), hip = [into(0, s * seated(46, 60)), into(-482, seated(-470, -300)) + .5 * sink * (1 - e)], knee = [into(4 * side, s * seated(49, 84)), into(-256, seated(-262, -226))], ankle = [into(foot * side, goal), into(-46, -40)];
      part(limb([hip, knee, ankle], [into(66, 58), into(47, 45), 31]), look.legs[0], ...edges(look.legs[1], .7 * e, 48, 26, 0, 0, ankle[0]), sh(0, -400, 0, -170, look.legs[2], .9));
      part(become(CUT.shoe.map(([a, b, corner]) => [a + foot, b - 4, corner]), toeCap(goal, 0), 48), look.shoe);
    }
    c.translate(0, sink);

    const lap = back ? e * s2(sit) : 0;      // from behind a seated person has the hands in the lap: they vanish behind the back
    const arm = ({ s, root, elbow, wrist, palm, widths, turned }, a = 1) => {
      const outline = limb([[into(root * side, 98 * s), -766], [into(elbow * side, 138 * s), into(-613, -606)], [into(wrist * side, s * mix(134, 120, lap)), into(-481, mix(-466, -556, lap))]], [into(widths[0], 47), into(widths[1], 45), 31]);
      const across = outline.map(([p]) => p * s), inner = Math.min(...across), outer = Math.max(...across);
      c.save(); c.globalAlpha *= a;
      part(outline, mixHex(sleeve[2], sleeve[0], turned), sh(s * (inner - 20), -640, s * (inner + 80), -640, sleeve[2], .9 * shade), sh(s * (outer + 4), 0, s * (outer - 40), 0, sleeve[1], light(s) * turned));
      if (lap < .98) hand(c, look, into(palm * side, s * mix(134, 118, lap)), into(-456, mix(-440, -540, lap)), Math.PI / 2, s, 1 - lap);
      c.restore();
    };
    if (e < 1) arm(FAR);      // half way round, the far arm comes out from behind the body

    if (!back) {
      round(CUT.neckline.map(([p, q]) => [into(-20 * side, p), q]), dark);
      if (e < 1) round(CUT.hoodSide.map(([p, q]) => [side * p * into(1, .4), q]), cloth, sh(0, -730, 0, -850, dark, .75), edge(-side, lit, 1, 100, 58));
    }
    const flank = (s) => [[44 * s, -842], [108 * s, -806], [124 * s, -716], [118 * s, -572], [s * cropped(140, 114), cropped(seated(-420, -545), -520)], [s * cropped(172, 116), hem, 1], [90 * s, hem + 14]];
    const profile = [[-34, -842], [-80, -790], [-88, -690], [-78, -590], [-96, seated(-460, -520)], [cropped(-126, -94), hem, 1], [-20, hem + 16], [cropped(104, 82), hem + 4, 1], [88, -440 - 30 * short], [78, -590], [76, -700], [58, -790], [26, -842]];
    const coat = become(profile, [...flank(-1), [0, hem + 6], ...flank(1).reverse()], 120), xs = coat.map(([p]) => p), left = Math.min(...xs), right = Math.max(...xs);
    part(coat, cloth, orb(0, -560, 330, dark, shade * e), sh(120 * side, -560, -40 * side, -580, dark, shade * (1 - e)), sh(0, hem + 24, 0, hem - 180, dark, .72 * shade), sh(left - 4, -560, left + 58, -560, lit, l), sh(right + 4, -560, right - 58, -560, lit, r));
    if (!look.flat && e > .7) seams(c, look, { hem, sit, back, short, a: .8 * s2(lin(.7, 1, e)) });
    if (look.over) { c.save(); c.translate(62 * side * (1 - e), 0); c.scale(mix(.34, 1, e), 1); look.over(c, back ? 'B' : 'F', { l, r, hem, sit, flat: look.flat, hl: 0, hr: 0 }); c.restore(); }
    if (e > .5) arm(FAR, s2(lin(.5, 1, e)));

    neck(part, look, [into(-24 * side, -21), into(20 * side, 21), into(-34 * side, -30), into(28 * side, 30)]);
    arm(NEAR);
    const first = s2(lin(0, .82, u));      // the head is there before the shoulders
    c.save(); c.translate(12 * side * (1 - first), -922); c.rotate(.012 * Math.sin(.8 * t)); head(c, look, hair, back ? side : side * (1 - first), nod, { l, r, back: back ? Math.max(.001, first) : 0 }); c.restore();
    if (back) part(become([[-34, -862], [-80, -848], [-98, -800], [-84, -744], [-40, -726], [36, -770], [52, -806], [30, -848]], CUT.hoodBack, 60), cloth, sh(0, -676, 0, -830, dark, .75), ...edges(lit, 1, 98, 50));
    else for (const s of [-1, 1]) part(become(CUT.collar, mirrored(CUT.lapel, s), 40), cloth, sh(0, -760, 0, -850, dark, .6), edge(s, lit, 1, 92, 50, -810, -806));
  });
}
