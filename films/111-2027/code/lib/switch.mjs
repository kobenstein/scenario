// The large copper lever that somebody has to throw: up is YES, down is NO. It stands free on a stone foot and feeds the lamps of the people.
import { circlePts, clamp, form, halo, limb, mix, mixHex, orb, P, rgba, sh, trace, type } from '../../../../bausatz/index.mjs';
import { place } from './eye.mjs';
import { box, onFace } from './solid.mjs';

/** Metres: height of the hinge, length of the blade, length of its handle, and where the jaws stand on the board */
export const HINGE = 1.98;
const BLADE = 1.02;
const HANDLE = 0.62;
const JAWS = -0.72;
const BOARD = { up: [0.42, 3.72], wide: [-1.3, 1.6], thick: [-0.2, 0] };
const WORDS = 0.58; // where the middle of the words is
/** The dark gap between the jaws of YES: its middle in the measures of the lever, half its length, and how wide it is compared to that */
export const GAP = { middle: [0.36, HINGE + BLADE - 0.12, JAWS], half: 0.24, slim: 0.075 / 0.24, rim: 0.07 / 0.24 };
const [TOP, BOTTOM] = [HINGE + BLADE - 0.12, HINGE - BLADE + 0.12]; // the jaws of YES and of NO
const COPPER = { base: '#e08a4e', light: '#ffd9a0', dark: '#8a3f2c', deep: '#4a1f28' };

/** The lever in the world: at = [x, z] of its foot, turn = how far the board looks to our left. put([out, up, right]) and local() as in place() */
export function leverAt([x, z], turn = 0.6) {
  const where = place({ at: [x, 0, z], heading: -(Math.PI / 2 + turn) });
  return { put: ([out, up, right]) => where.put([out, up, -right]), local: (point) => { const [out, up, right] = where.local(point); return [out, up, -right]; } };
}
/** Where the grip of the handle is, in the measures of the lever. angle −1 = NO, 0 = undecided, 1 = YES */
export function gripAt(angle) {
  const turn = angle * Math.PI / 2;
  const reach = BLADE + HANDLE * 0.62;
  return [0.2 + Math.cos(turn) * reach, HINGE + Math.sin(turn) * reach, JAWS];
}

/**
 * angle −1 … 1 = the blade (−1 NO, 1 YES) · yes, no 0..1 = light in the two words · date 0..1 = light on the plate between them, dateText = what stands on it
 * filled 0..1 = how far the dark has risen between the jaws of YES, from the bottom (0) to their front edge (1) · between(ctx) is drawn after the board and before the blade
 */
export function lever(ctx, see, where, { angle = 0, yes = 0, no = 0, date = 1, dateText = ['BY', 'JUNE 28'], t = 0, filled = 0, between = null } = {}) {
  const to = (point) => see(where.put(point));
  const from = where.local(see.at);
  const down = (hex, alpha = 0.9, share = 1) => (q) => sh(q[3][0], q[3][1], mix(q[3][0], q[0][0], share), mix(q[3][1], q[0][1], share), hex, alpha);
  const across = (hex, alpha = 0.8, share = 1) => (q) => sh(q[1][0], q[1][1], mix(q[1][0], q[0][0], share), mix(q[1][1], q[0][1], share), hex, alpha);
  const [fx, fy, k] = to([0, 0, 0]);

  // its shadow on the snow, then foot and board
  form(ctx, [[1, -1.75], [1, 2], [-1.5, 2.9], [-1.5, -0.9]].map(([out, right]) => to([out, 0, right])), rgba('#141a5c', 0.5));
  box(ctx, to, from, [[-0.75, 0.75], [0, 0.34], [-1.62, 1.92]], { out: ['#6d76d0', down('#2a3088', 0.9, 0.9)], right: ['#3b4199', down('#1b2068')], left: ['#3b4199', down('#1b2068')], top: '#cfd5ff' });
  box(ctx, to, from, [[-0.6, 0.5], [0.34, 0.42], [-1.45, 1.75]], { out: '#aab2f0', right: '#4a51ac', left: '#4a51ac', top: '#e6e9ff' }); // snow on it
  const lit = Math.max(yes, no);
  box(ctx, to, from, [BOARD.thick, BOARD.up, BOARD.wide], {
    out: ['#252b80', down('#12164e', 0.95, 0.7), across('#12164e', 0.6, 0.5)], right: ['#4148a6', down('#171c5c', 0.9)], left: ['#161a58', down('#0e1246')], top: '#e6e9ff',
  });
  const [low, high] = BOARD.up;
  const rim = (inset, share) => [[high - inset, BOARD.wide[0] + inset], [high - inset, BOARD.wide[1] - inset], [low + inset, BOARD.wide[1] - inset], [low + inset, BOARD.wide[0] + inset]].map(([up, right]) => to([share, up, right]));
  form(ctx, (c) => { trace(c, rim(0.08, 0)); trace(c, rim(0.105, 0).reverse()); }, rgba('#7f88e6', 0.75)); // a groove along the edge
  for (const [up, right] of [[high - 0.2, BOARD.wide[0] + 0.2], [high - 0.2, BOARD.wide[1] - 0.2], [low + 0.2, BOARD.wide[0] + 0.2], [low + 0.2, BOARD.wide[1] - 0.2]]) {
    onFace(ctx, to, [0, up, right], (c) => form(c, circlePts(0, 0, 6, 20), '#a9b1f2', sh(5, 5, -3, -3, '#3b41a4', 0.9)));
  }
  const word = (text, up, on) => onFace(ctx, to, [0, up, WORDS], (c) => {
    const share = Math.round(clamp(on) * 10) / 10;
    if (share > 0) halo(c, 0, 0, 150, P.amber, 0.75 * share, { grain: 0.2, flat: 0.62 });
    type(c, text, 0, 33, { size: 92, font: 'sans', weight: 800, sp: 0.03, color: mixHex('#6067c0', '#fff1c4', share), align: 'center' });
  });
  word('YES', high - 0.62, yes);
  word('NO', low + 0.62, no);
  if (date > 0) {
    onFace(ctx, to, [0, (high + low) / 2, WORDS], (c) => { // the plate with the day
      c.scale(1, clamp(date));
      form(c, (q) => q.roundRect(-81, -45, 162, 90, 7), P.cream, sh(0, 45, 0, -10, '#c9a98e', 0.7));
      for (const x of [-72, 72]) form(c, circlePts(x, -36, 2.6, 14), '#8f7a78');
      type(c, dateText[0], 0, -17, { size: 23, font: 'sans', weight: 700, sp: 0.08, color: '#4a4fa4', align: 'center' });
      type(c, dateText[1], 0, 26, { size: 36, font: 'sans', weight: 800, sp: 0, color: '#141a5c', align: 'center' });
    });
  }

  // the jaws: two copper cheeks each, with a gap for the blade
  const cheek = (up, side) => box(ctx, to, from, [[0, GAP.middle[0]], [up - 0.24, up + 0.24], side > 0 ? [JAWS + 0.075, JAWS + 0.145] : [JAWS - 0.145, JAWS - 0.075]], {
    out: mixHex(COPPER.light, P.g3, side > 0 ? 0.42 * filled : 0), right: [COPPER.base, down(COPPER.dark, 0.9), (q) => sh(q[0][0], q[0][1], mix(q[0][0], q[2][0], 0.5), mix(q[0][1], q[2][1], 0.5), COPPER.light, 0.8)], left: [COPPER.dark, down(COPPER.deep)], top: COPPER.light, bottom: COPPER.deep,
  });
  const plateOf = (up) => box(ctx, to, from, [[0, 0.06], [up - 0.34, up + 0.34], [JAWS - 0.27, JAWS + 0.27]], { out: ['#b5683e', down(COPPER.deep, 0.9)], right: COPPER.dark, left: COPPER.deep, top: COPPER.light });
  const dark = (up, level = 0.07) => box(ctx, to, from, [[0.05, level], [up - 0.24, up + 0.24], [JAWS - 0.076, JAWS + 0.076]], { out: '#0b0e34', top: '#0b0e34', bottom: '#0b0e34' }); // no light reaches the bottom of the gap
  const near = from[2] > JAWS ? 1 : -1;
  const spark = (up, on) => on > 0 && halo(ctx, ...to([0.3, up, JAWS]).slice(0, 2), 0.95 * k, P.amber, 0.7 * on, { grain: 0.25 });
  const jaws = [TOP, HINGE, BOTTOM];
  for (const up of jaws) {
    plateOf(up);
    cheek(up, -near);
  }
  spark(jaws[0], yes * (1 - filled)); // its light goes out as we come close
  spark(jaws[2], no);
  jaws.forEach((up, i) => dark(up, i === 0 ? mix(0.07, GAP.middle[0], filled) : undefined));
  between?.(ctx);

  // the blade: its broad side looks to the right, its narrow side is its edge
  const turn = angle * Math.PI / 2;
  const [dir, normal] = [[Math.cos(turn), Math.sin(turn)], [-Math.sin(turn), Math.cos(turn)]];
  const on = (length, off, side) => to([0.2 + dir[0] * length + normal[0] * off, HINGE + dir[1] * length + normal[1] * off, JAWS + side]);
  const flank = [on(-0.12, 0.085, 0.06 * near), on(BLADE + 0.06, 0.085, 0.06 * near), on(BLADE + 0.06, -0.085, 0.06 * near), on(-0.12, -0.085, 0.06 * near)];
  const edgeSide = from[1] > HINGE + Math.sin(turn) ? 1 : -1;
  const edge = [on(-0.12, 0.085 * edgeSide, -0.06), on(BLADE + 0.06, 0.085 * edgeSide, -0.06), on(BLADE + 0.06, 0.085 * edgeSide, 0.06), on(-0.12, 0.085 * edgeSide, 0.06)];
  form(ctx, edge, edgeSide > 0 ? COPPER.light : COPPER.dark);
  form(ctx, flank, COPPER.base, sh(...flank[3].slice(0, 2), ...flank[0].slice(0, 2), COPPER.dark, 0.9), sh(...flank[1].slice(0, 2), mix(flank[1][0], flank[0][0], 0.4), mix(flank[1][1], flank[0][1], 0.4), COPPER.light, 0.7));
  // brass ring, wooden handle, knob
  const tip = (length) => { const [x, y, px] = on(length, 0, 0); return [x, y, px]; };
  const [a, b, c, d] = [tip(BLADE - 0.02), tip(BLADE + 0.1), tip(BLADE + HANDLE), tip(BLADE + HANDLE + 0.04)];
  const [mx, my] = [mix(b[0], c[0], 0.5), mix(b[1], c[1], 0.5)];
  form(ctx, limb([b, [mx, my], c], [0.075 * b[2], 0.1 * b[2], 0.085 * c[2]], 18), '#232a86', sh(mx, my + 0.13 * b[2], mx, my - 0.04 * b[2], '#0c1040', 0.95), sh(mx, my - 0.12 * b[2], mx, my - 0.01 * b[2], '#8a92e8', 0.8));
  form(ctx, circlePts(d[0], d[1], 0.125 * d[2], 30), '#2f379c', sh(d[0] + 0.1 * d[2], d[1] + 0.1 * d[2], d[0] - 0.05 * d[2], d[1] - 0.05 * d[2], '#0c1040', 0.95), orb(d[0] - 0.05 * d[2], d[1] - 0.06 * d[2], 0.08 * d[2], '#c3c9ff', 0.9));
  form(ctx, limb([a, b], [0.12 * a[2], 0.12 * b[2]], 8), P.g2, sh(a[0], a[1] + 0.12 * a[2], a[0], a[1] - 0.05 * a[2], P.g4, 0.9));

  for (const up of [TOP, BOTTOM]) cheek(up, near);
  if (filled > 0) { // what we see of the dark through the mouth of the gap
    const slice = (out) => [[0.24, -0.075], [0.24, 0.075], [-0.24, 0.075], [-0.24, -0.075]].map(([up, right]) => to([out, TOP + up, JAWS + right]));
    ctx.save();
    ctx.beginPath();
    trace(ctx, slice(GAP.middle[0]));
    ctx.clip();
    form(ctx, slice(mix(0.07, GAP.middle[0], filled)), '#0b0e34');
    ctx.restore();
  }
  cheek(HINGE, near);
  const bolt = to([0.2, HINGE, JAWS + 0.15 * near]);
  form(ctx, circlePts(bolt[0], bolt[1], 0.075 * bolt[2], 24), P.g2, sh(bolt[0] + 0.06 * bolt[2], bolt[1] + 0.06 * bolt[2], bolt[0] - 0.04 * bolt[2], bolt[1] - 0.04 * bolt[2], P.g4, 0.9));
  if (lit > 0) halo(ctx, fx, fy, 3 * k, P.amber, 0.35 * lit, { flat: 0.2, grain: 0.3 });
}

/** The cable from the foot of the lever to a point on the ground, lying in loose bends */
export function cable(ctx, see, where, [x, z]) {
  const [sx, , sz] = where.put([0.3, 0, -1.62]);
  const points = Array.from({ length: 22 }, (_, i) => {
    const share = i / 21;
    const bend = Math.sin(share * Math.PI) * (0.5 * Math.sin(share * 9));
    return see([mix(sx, x, share) + bend * 0.6, 0.03, mix(sz, z, share) + bend]);
  }).filter((point) => point[3] > 0.4);
  if (points.length > 2) form(ctx, limb(points, points.map((point) => 0.045 * point[2]), 60), '#12164e');
}
