// The flat stone of film 110 with its scratched lines: rows 1.25 to 1.28, again in S.06.
//   stone(ctx, 960, 480, 1200)                                    from straight above, 1200 px wide, all lines in it
//   stone(ctx, 620, 860, 900, { up: 22, lines: 0 })               lying in front of us, the lens 22 degrees above the ground, no lines yet
//   stone(ctx, x, y, wide, { worn: 1, gold: 1 })                  with the polished places, and those in gold
//   stoneShadow(ctx, x, y, wide, { up, sun, colour, a })          what it throws on the ground. Draw it first
//   const put = onStone(x, y, wide, { up, turn }); put(NODES.a)   where a point of the board lies on the screen
// Units of the stone: 1000 = its width, 0, 0 = its middle, y towards us.
import { art, circlePts, clamp, even, form, limb, mix, plate, prng, resample, rgba, sh, trace } from '../../../../bausatz/index.mjs';
import { GOLD } from './look.mjs';

export const THICK = 96;
const RIM = [[-470, -60], [-452, -210], [-360, -292], [-150, -318], [90, -306], [310, -322], [440, -250], [492, -90], [478, 90], [430, 236], [300, 306], [80, 318], [-160, 300], [-350, 316], [-456, 226], [-490, 80]];
const outline = even(RIM, 160);
/** The points of the board, in units of the stone */
export const NODES = { l: [-330, 6], a: [-206, -176], b: [208, -170], r: [334, -2], c: [212, 176], d: [-214, 170], p: [-74, 2], q: [78, 0] };
/** Its lines in the order in which they are scratched, as pairs of points */
export const LINES = [['a', 'b'], ['b', 'r'], ['r', 'c'], ['c', 'd'], ['d', 'l'], ['l', 'a'], ['l', 'p'], ['p', 'q'], ['q', 'r'], ['a', 'p'], ['d', 'p'], ['b', 'q'], ['c', 'q']];
/** The lines along which the stone is polished by use */
export const WORN = [1, 8, 11, 12, 2];
const along = LINES.map(([from, to], i) => {
  const random = prng(500 + i * 7);
  const [a, b] = [NODES[from], NODES[to]];
  return Array.from({ length: 14 }, (_, k) => { const u = k / 13; return [mix(a[0], b[0], mix(-0.02, 1.02, u)) + mix(-2.6, 2.6, random()), mix(a[1], b[1], mix(-0.02, 1.02, u)) + mix(-2.6, 2.6, random())]; });
});
/** Points along a line, from its beginning to the share u */
export const linePart = (i, u = 1) => { const pts = resample([...along[i], ...along[i].toReversed()], 81).slice(0, 41); return pts.slice(0, Math.max(2, Math.ceil(41 * clamp(u)))); };

export const onStone = (x, y, wide, { up = 90, turn = 0 } = {}) => {
  const [k, sin] = [wide / 1000, Math.sin((up * Math.PI) / 180)];
  const [c, s] = [Math.cos(turn), Math.sin(turn)];
  return ([px, py]) => [x + (px * c - py * s) * k, y + (px * s + py * c) * k * sin];
};

/** The upper side without lines: pale limestone, pitted and full of tiny shells */
const face = () => art('stone face', 1040, 700, (c) => {
  c.translate(520, 350);
  c.save();
  c.beginPath();
  trace(c, outline);
  c.clip();
  c.drawImage(plate(1040, 700, (x, y) => clamp(0.68 - 0.24 * ((x - 120) / 1040) - 0.12 * ((y - 60) / 700) + 0.07 * Math.sin(x * 0.012 + 2 * Math.sin(y * 0.009)) + 0.06 * Math.sin(y * 0.021 + 1.6 * Math.sin(x * 0.014))), [[0, '#8b7f78'], [0.35, '#bcae99'], [0.65, '#dfd2b4'], [1, '#fbf2d6']], { grain: 0.22, step: 4, seed: 26 }), -520, -350);
  const random = prng(2026);
  for (let i = 0; i < 420; i++) {
    const [x, y, r, kind] = [random() * 1000 - 500, random() * 660 - 330, mix(1.2, 7.5, random() ** 3), random()];
    form(c, circlePts(x, y, r, 12), kind > 0.3 ? 'rgba(96,82,82,0.42)' : 'rgba(255,248,224,0.6)');
    if (r > 3 && kind > 0.3) form(c, circlePts(x + r * 0.35, y + r * 0.35, r * 0.72, 12), 'rgba(248,238,210,0.55)');
  }
  for (let i = 0; i < 26; i++) { const [x, y, a] = [random() * 940 - 470, random() * 600 - 300, random() * 6.3]; form(c, limb([[x, y], [x + 14 * Math.cos(a), y + 14 * Math.sin(a)], [x + 22 * Math.cos(a + 0.6), y + 22 * Math.sin(a + 0.6)]], [1, 2.6, 0.8], 14), 'rgba(110,96,92,0.5)'); }
  c.restore();
  // its rounded edge: light on the side of the sun, darkness on the other
  form(c, outline, null, sh(-560, -300, -330, -150, '#fffbe6', 0.65), sh(560, 330, 330, 170, '#6d5f68', 0.7));
}, 1.4);

/** The shadow it throws. sun = direction towards the light on the ground, [−1, −0.4] = from the left and a little behind */
export function stoneShadow(ctx, x, y, wide, { up = 90, turn = 0, sun = [-1, -0.45], long = 120, colour = '#12160f', a = 0.55 } = {}) {
  const put = onStone(x, y, wide, { up, turn });
  const low = (THICK * Math.cos((up * Math.PI) / 180) * wide) / 1000;
  for (const [reach, part] of [[1, 0.6], [0.5, 0.55]]) form(ctx, outline.map((p) => { const [px, py] = put(p); return [px - sun[0] * long * reach * (wide / 1000), py + low - sun[1] * long * reach * (wide / 1000) * mix(0.45, 1, up / 90)]; }), rgba(colour, a * part));
}

/**
 * x, y = middle of its upper side, wide = its width in px
 * up 0..90 = how far the lens stands above the ground (90 = straight from above) · turn = lies rotated, radians
 * lines 0..13 = how many lines are scratched, a broken number is a line half done · carve(c) draws more into the surface, in units of the stone
 * worn 0..1 = the polished places shine · gold 0..1 = they are gold
 */
export function stone(ctx, x, y, wide, { up = 90, turn = 0, lines = LINES.length, worn = 0, gold = 0, carve = null } = {}) {
  const k = wide / 1000;
  const [sin, cos] = [Math.sin((up * Math.PI) / 180), Math.cos((up * Math.PI) / 180)];
  const low = THICK * cos * k;
  if (low > 0.5) { // the side we see: a second outline further down
    const put = onStone(x, y, wide, { up, turn });
    const top = outline.map(put);
    const steps = Math.max(2, Math.ceil(low / 7));
    for (let i = steps; i > 0; i--) form(ctx, top.map(([px, py]) => [px, py + (low * i) / steps]), i === steps ? '#6e625f' : '#9a8b7c');
    form(ctx, [...top, ...top.map(([px, py]) => [px, py + low]).toReversed()], null, sh(x - wide * 0.55, y, x + wide * 0.1, y, '#fff2cc', 0.55), sh(x + wide * 0.55, y, x + wide * 0.05, y, '#3f363f', 0.6));
  }
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, sin);
  ctx.rotate(turn);
  ctx.scale(k, k);
  ctx.drawImage(face(), -520, -350, 1040, 700);
  if (worn > 0) for (const i of WORN) {
    const pts = linePart(i);
    for (const [r, a] of [[27, 0.3], [18, 0.45], [10, 0.6]]) form(ctx, limb(pts, [r * 0.6, r, r * 0.7], 40), rgba('#fffdf4', a * worn));
  }
  if (gold > 0) for (const i of WORN) {
    const pts = linePart(i);
    for (const [r, a, colour] of [[34, 0.24, GOLD.base], [23, 0.4, GOLD.base], [14, 0.85, GOLD.base], [6, 1, GOLD.light]]) form(ctx, limb(pts, [r * 0.7, r, r * 0.75], 40), rgba(colour, a * gold));
  }
  for (let i = 0; i < Math.min(LINES.length, Math.ceil(lines)); i++) {
    const pts = linePart(i, lines - i);
    const wide2 = [2.4, 4.6, 5.2, 4.2, 2.2];
    form(ctx, limb(pts.map(([px, py]) => [px + 2.6, py + 3]), wide2, 50), 'rgba(255,250,228,0.85)'); // the lit edge of the groove
    form(ctx, limb(pts, wide2, 50), '#5a4c50');
  }
  carve?.(ctx);
  ctx.restore();
}
/** Its outline on the screen, 160 points from the top clockwise */
export const outlineOfStone = (x, y, wide, options) => outline.map(onStone(x, y, wide, options));
