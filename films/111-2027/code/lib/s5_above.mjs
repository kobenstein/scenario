// Somebody big, seen from exactly above (5.01): hair with its whorl, ears, collar, the back of a jacket, and arms that reach to where they are needed.
// Units: 100 = from the neck to the outside of a shoulder. In a body x points ahead and y to its right hand.
import { blob, circlePts, form, limb, mix, mixHex, prng, rgba, scaled, sh } from '../../../../bausatz/index.mjs';
import { once } from './s5_teile.mjs';

const TURN = 2 * Math.PI;

/** Strands of hair that run from the whorl to the edge of the head: [[x, y], bend, how far, share of the light] */
const strands = (name, count, whorl) => once(`strands ${name}`, () => {
  const random = prng(name.length * 977 + count * 31);
  return Array.from({ length: count }, (_, i) => {
    const angle = ((i + 0.7 * random()) / count) * TURN;
    const from = 5 + 9 * random();
    return { angle, from, to: 0.74 + 0.2 * random(), bend: (random() < 0.8 ? 1 : -0.4) * (0.35 + 0.3 * random()), thick: 0.8 + 1.3 * random(), bright: random() < 0.42, whorl };
  });
});
const HEAD = { long: 51, wide: 43 };
/**
 * The head, its middle at 0, 0, the face towards +x. sun = the direction the light comes from, as a unit [x, y] in the measures of the head
 * hair: 'short' | 'bun' | 'thin' (a bald crown)
 */
export function headAbove(c, look, hair, sun, name) {
  const [skin, bright, deep] = look.skin;
  const [hx, hy] = sun;
  const lit = mixHex(look.hair, bright, 0.5);
  const dark = mixHex(look.hair, '#05051e', 0.62);
  const across = (from, to, colour, a) => sh(from * hx, from * hy, to * hx, to * hy, colour, a);
  form(c, (q) => blob(q, [[53, -5], [60, 0], [53, 5], [44, 7], [44, -7]]), skin, across(70, 40, bright, 0.9)); // the tip of the nose
  form(c, (q) => q.ellipse(9, 0, HEAD.long - 7, HEAD.wide - 7, 0, 0, TURN), skin, across(60, 24, bright, 0.95), across(-10, 40, deep, 0.6)); // forehead
  for (const side of [-1, 1]) form(c, (q) => q.ellipse(3, side * 41.5, 9, 5.5, side * 0.25, 0, TURN), skin, across(52, 0, bright, 0.9), across(-50, 6, deep, 0.9));
  if (hair === 'bun') { // the hair runs back into a knot
    const knot = [-54, 0];
    form(c, circlePts(...knot, 23, 40), look.hair, sh(knot[0] + 26 * hx, 26 * hy, knot[0], 0, lit, 0.9), sh(knot[0] - 24 * hx, -24 * hy, knot[0], 0, dark, 0.95));
    for (const [r, from, to] of [[15, 0.4, 3.9], [8, 2.6, 6.2]]) form(c, limb(Array.from({ length: 12 }, (_, i) => { const a = mix(from, to, i / 11); return [knot[0] + r * Math.cos(a), r * Math.sin(a)]; }), [0.6, 1.8, 0.6], 24), rgba(dark, 0.7));
    form(c, (q) => blob(q, [[43, 0], [36, -22], [14, -40], [-14, -41], [-36, -27], [-45, -9], [-45, 9], [-36, 27], [-14, 41], [14, 40], [36, 22]]), look.hair, across(56, 4, lit, 0.95), across(-52, -2, dark, 0.95), (q) => {
      for (let i = -6; i <= 6; i++) form(q, limb([[42 - 0.35 * i * i, i * 5.6], [4, i * 7], [-42, i * 1.6]], [0.4, 1.3, 0.7], 18), i % 3 ? rgba(dark, 0.55) : rgba(lit, 0.55));
      form(q, limb([[44, 3], [18, 4], [-6, 3]], [1.4, 1, 0.3], 14), rgba(skin, 0.8)); // the parting
    });
    return;
  }
  const edge = once(`edge of ${name}`, () => { // cut short, a little uneven
    const random = prng(name.length * 131 + 7);
    return Array.from({ length: 22 }, (_, i) => { const a = (i / 22) * TURN; const r = 1 + 0.035 * (random() - 0.4); return [-3 + (HEAD.long - 5) * Math.cos(a) * r * (Math.abs(a - Math.PI) > 2.6 ? 0.93 : 1), (HEAD.wide - 1) * Math.sin(a) * r]; });
  });
  form(c, (q) => blob(q, edge), look.hair, across(54, 0, lit, 0.9), across(-54, 4, dark, 0.95), (q) => {
    for (const { angle, from, to, bend, thick, bright: light, whorl: [wx, wy] } of strands(name, 34, [-14, -5])) {
      const reach = to * (46 + 10 * Math.cos(angle));
      const at = (share) => { const a = angle + bend * share; const r = mix(from, reach, share); return [wx + r * Math.cos(a), wy + r * Math.sin(a)]; };
      form(q, limb([at(0), at(0.5), at(1)], [0.3, thick, 0.3], 12), light ? rgba(lit, 0.5) : rgba(dark, 0.5));
    }
    if (hair === 'thin') form(q, (z) => z.ellipse(-8, 0, 25, 21, 0, 0, TURN), skin, across(26, -4, bright, 0.9), across(-34, -4, deep, 0.8));
  });
}

/**
 * The body without its arms: shoulders, collar and as much of the back as one sees. (x, y) = the middle of the shoulders, k = px per unit, way = where the chest points (radians)
 * light = direction in which the lamp is (radians) · back = how far the back shows behind the shoulders: 40 = upright, 230 = bent over something · head = { ahead, aside, turn } of the head · coat 'jacket' | 'gown'
 */
export function bodyAbove(ctx, x, y, k, way, look, { light = way, back = 40, head = {}, hair = 'short', name = 'somebody', coat = 'jacket' } = {}) {
  const [cloth, lit, dark] = look.coat;
  const local = light - way;
  const sun = [Math.cos(local), Math.sin(local)];
  const across = (from, to, colour, a) => sh(from * sun[0], from * sun[1], to * sun[0], to * sun[1], colour, a);
  const { ahead = 34, aside = 0, turn = 0 } = head;
  scaled(ctx, x, y, k, (c) => {
    const hip = back > 100 ? 80 : 92;
    const side = (s) => [[26, s * 24], [25, s * 58], [12, s * 86], [-12, s * 100], [-44, s * 101], [-0.6 * back - 16, s * mix(100, hip, 0.6)], [-back, s * hip]];
    const outline = [[24, 0], ...side(1), ...(back > 100 ? [[-back - 9, 40], [-back - 12, 0], [-back - 9, -40]] : [[-back - 8, 0]]), ...side(-1).reverse()];
    form(c, (q) => blob(q, outline), cloth, across(-150, 6, dark, 0.95), across(48, -26, lit, 0.9), (q) => {
      if (back > 100) { // the yoke, the spine and folds that pull from the shoulders to the middle
        form(q, limb([[-58, -104], [-70, -40], [-72, 0], [-70, 40], [-58, 104]], [1.4, 1.9, 1.9, 1.4], 40), rgba(dark, 0.75));
        form(q, limb([[-74, 0], [-150, 3], [-back - 8, 0]], [1.4, 2.6, 1.8], 20), rgba(dark, 0.6));
        for (const [s, a, b, far] of [[1, 40, 16, -128], [-1, 46, 20, -118], [1, 74, 44, -176], [-1, 78, 50, -168]]) form(q, limb([[-50, s * (a + 24)], [-88, s * a], [far, s * b]], [0.6, 2.8, 0.4], 18), rgba(dark, 0.55));
      } else form(q, limb([[-16, -100], [-24, -40], [-26, 0], [-24, 40], [-16, 100]], [1, 1.6, 1.6, 1], 30), rgba(dark, 0.5)); // the seam over the shoulders
      for (const s of [-1, 1]) form(q, limb([[22, s * 66], [2, s * 74], [-26, s * 72], [-50, s * 80]], [0.6, 2, 2, 0.6], 20), rgba(dark, 0.45)); // where the sleeves begin
    });
    if (coat === 'gown') form(c, (q) => blob(q, [[4, -27], [-14, -24], [-20, 0], [-14, 24], [4, 27], [34, 12], [40, 0], [34, -12]]), mixHex(cloth, dark, 0.45), across(48, 0, lit, 0.6));
    else form(c, (q) => blob(q, [[-24, 0], [-20, -28], [0, -37], [24, -28], [32, 0], [24, 28], [0, 37], [-20, 28]]), mixHex(cloth, dark, 0.35), across(-40, 0, dark, 0.95), across(40, 6, lit, 0.7)); // collar
    // the head throws its shadow on its own back
    form(c, (q) => q.ellipse(ahead - 20 * sun[0] - 6, aside - 20 * sun[1], 50, 42, turn, 0, TURN), rgba(mixHex(dark, '#05051e', 0.5), 0.55));
    c.translate(ahead, aside);
    c.rotate(turn);
    const own = local - turn;
    headAbove(c, look, hair, [Math.cos(own), Math.sin(own)], name);
  }, way);
}
/** Where a place of the body lies in the picture */
export const onAbove = (x, y, k, way) => ([ahead, right]) => [x + k * (ahead * Math.cos(way) - right * Math.sin(way)), y + k * (ahead * Math.sin(way) + right * Math.cos(way))];
