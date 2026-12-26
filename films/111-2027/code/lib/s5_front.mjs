// The plane of 5.12 exactly from the front, from a low camera on the middle of the runway. lib/plane.mjs always draws one of its two sides last, which shows as soon as we look it in the face.
// Here both halves are the same: metres, [ahead, up, right], the origin in the middle of the cabin, like there. It comes towards us, so its right side is on the left of the screen, where the cyan row stands.
import { circlePts, form, halo, lin, limb, mix, orb, P, rgba, sh, trace } from '../../../../bausatz/index.mjs';
import { outline, together } from './eye.mjs';
import { turbineInto } from './machine.mjs';

const TURN = 2 * Math.PI;
/** Tail to nose: [ahead, radius, up] */
const TUBE = [
  ...Array.from({ length: 8 }, (_, i) => { const back = 1 - i / 7; return [-11 - 10 * back, 3 * (1 - 0.9 * back ** 1.5), 2.2 * back ** 1.5]; }),
  ...Array.from({ length: 7 }, (_, i) => [-7.5 + 3.4 * i, 3, 0]),
  ...Array.from({ length: 15 }, (_, i) => { const q = ((i + 1) / 15) * (Math.PI / 2); return [13.2 + 6.8 * Math.sin(q), Math.max(0.03, 3 * Math.cos(q)), -0.6 * Math.sin(q) ** 2]; }),
];
const NACELLE = [[2.9, 0.8], [3.8, 1.2], [5.6, 1.6], [8, 1.68], [8.9, 1.52], [9.2, 1.34]];
export const ENGINE = { up: -2.7, right: 6.5 };
/** Height of its middle above its belly */
export const BELLY = 3;
/** The light of the two rows: its right side flies along the cyan one */
const ROWS = { cyan: '#7be4ff', gold: '#ffb45e' };

const ring = (to, [ahead, radius, up], right = 0, count = 64) => Array.from({ length: count }, (_, i) => { const a = (i / count) * TURN; return to([ahead, up + radius * Math.sin(a), right + radius * Math.cos(a)]); });
const ringsOf = (to, sections, right = 0) => sections.map((section) => ring(to, section, right)).filter((points) => points[0][3] > 0.5);
/** The outline of a tube on the screen */
const hull = (rings) => together(rings.slice(1).map((points, i) => outline([...rings[i], ...points])));
const slab = (to, corners) => outline(corners.flatMap(([a, u, r, thick]) => [to([a, u + thick / 2, r]), to([a, u - thick / 2, r])]));

/**
 * see = a camera from eye.mjs, where = its place from eye.mjs, looking at us.
 * glow 0..1 = how much light comes up from the wet ground · cyan, gold 0..1 = the two rows of lamps on its flanks
 */
export function frontPlane(ctx, see, where, { t = 0, glow = 0.5, cyan = 1, gold = 1 } = {}) {
  const to = (point) => see(where.put(point));
  const middle = to([0, 0, 0]);
  if (middle[3] < 0.5) return;
  const flex = 0.12 * Math.sin(t * 2.3);
  const k = middle[2];
  const own = (side) => (side > 0 ? [ROWS.cyan, cyan] : [ROWS.gold, gold]);

  // fin and stabiliser far behind
  const [foot, top] = [to([-15, 2.6, 0]), to([-20, 9.6, 0])];
  for (const side of [-1, 1]) {
    const s = slab(to, [[-16, 2, 0.6 * side, 0.7], [-19.8, 2.5, 7.4 * side, 0.2], [-21, 2.5, 7.4 * side, 0.16], [-19.6, 2, 0.4 * side, 0.5]]);
    const [root, tip] = [to([-17, 2, 0.5 * side]), to([-20, 2.5, 7.4 * side])];
    form(ctx, s, '#7a81dc', sh(root[0], 0, tip[0], 0, '#2f3592', 0.9), sh(tip[0], tip[1] + 6, tip[0], tip[1] - 4, own(side)[0], 0.5 * own(side)[1]));
  }
  form(ctx, outline([[-13.4, 2.6, 0.34], [-13.4, 2.6, -0.34], [-19, 9.6, 0.13], [-19, 9.6, -0.13], [-21.2, 9.6, 0.1], [-21.2, 9.6, -0.1]].map(to)), P.g2, sh(foot[0], foot[1], mix(foot[0], top[0], 0.8), mix(foot[1], top[1], 0.8), P.g4, 0.8), sh(top[0], top[1], foot[0], mix(top[1], foot[1], 0.5), P.g0, 0.8));

  for (const side of [-1, 1]) wing(ctx, to, side, { flex, k, glow, own: own(side) });
  // the swelling where both wings go into the belly
  const [bx, by, bk] = to([5, -2.2, 0]);
  const swell = [ring(to, [6.6, 1, -2.1], 1.9), ring(to, [6.6, 1, -2.1], -1.9), ring(to, [1, 1.05, -2.3], 2.3), ring(to, [1, 1.05, -2.3], -2.3)];
  form(ctx, outline(swell.flat()), '#5f66c6', sh(bx, by - 1.1 * bk, bx, by + 0.5 * bk, '#272d86', 0.85), orb(bx, by + 1.3 * bk, Math.min(900, 2.6 * bk), '#ffe3b4', 0.3 + 0.4 * glow));

  // the tube: night on its back, the light of the lamps on its cheeks, the wet ground under its belly
  const rings = ringsOf(to, TUBE);
  if (rings.length < 2) return;
  const [x, y, bigK] = to([10, 0, 0]);
  const r = 3 * bigK;
  const [nx, ny, nk] = to([19.6, -0.6, 0]);
  const whole = outline(rings.flat());
  const small = (size) => Math.min(size, 1000);
  form(ctx, hull(rings), '#a3a9ee',
    sh(x, y - 1.06 * r, x, y + 0.2 * r, '#333a9e', 0.95),
    orb(x, y + r - 0.05 * small(r), 1.2 * small(r), '#fff0d2', 0.5 + 0.45 * glow),
    orb(x - r - 0.02 * small(r), y + 0.3 * r, 0.85 * small(r), ROWS.cyan, 0.85 * cyan),
    orb(x + r + 0.02 * small(r), y + 0.3 * r, 0.85 * small(r), ROWS.gold, 0.85 * gold),
    nk > 0 && nk < 500 && orb(nx, ny + 0.25 * nk, 1.9 * nk, '#ffffff', 0.55),
    r > 24 && ((c) => { // the line of its back against the sky
      const line = c.createLinearGradient(0, y - r, 0, y + 0.15 * r);
      line.addColorStop(0, rgba('#cfd2ff', 0.9));
      line.addColorStop(1, rgba('#cfd2ff', 0));
      c.strokeStyle = line;
      c.lineWidth = Math.min(9, 0.045 * r);
      c.beginPath();
      trace(c, whole);
      c.stroke();
    }));
  if (r > 20) face(ctx, to, r);
  for (const side of [-1, 1]) engine(ctx, to, side, { t, glow, own: own(side) });
  for (const side of [-1, 1]) { // the two lamps at the tips
    const [lx, ly, lk, deep] = to([-5.4, 0.1 + flex, 19.9 * side]);
    if (deep < 1) continue;
    halo(ctx, lx, ly, Math.max(6, 1.5 * lk), side > 0 ? '#8dffd6' : P.amber, 0.95);
    form(ctx, circlePts(lx, ly, Math.max(1.4, 0.2 * lk), 14), P.g0);
  }
}

/** Skin of the nose at a place ahead and an angle (0 = right, a quarter turn = top) */
function nose(ahead, degrees) {
  const s = Math.min(1, (ahead - 13.2) / 6.8);
  const [radius, a] = [3 * Math.sqrt(1 - s * s), (degrees * Math.PI) / 180];
  return [ahead, -0.6 * s * s + radius * Math.sin(a), radius * Math.cos(a)];
}
function face(ctx, to, r) {
  if (to(nose(19.8, 0))[3] < 1) return;
  // the cap of the nose is a part of its own
  const cap = Array.from({ length: 49 }, (_, i) => to(nose(19.35, i * 7.5))).map(([x, y]) => [x, y]);
  const thin = Math.max(1, 0.014 * r);
  form(ctx, limb(cap, [thin / 2, thin / 2], 120), rgba('#4a50b4', 0.5));
  // four panes, and warm instruments behind them
  for (const [a, b] of [[16, 47], [52, 87.5], [92.5, 128], [133, 164]]) {
    const along = (ahead, from, till) => Array.from({ length: 7 }, (_, i) => { const at = mix(from, till, i / 6); return to(nose(ahead - 0.009 * Math.abs(90 - at), at)); });
    const pane = [...along(19.02, a, b), ...along(17.7, b, a)].map(([x, y]) => [x, y]);
    const [low, high] = [pane[3], pane[10]];
    form(ctx, pane, '#1a1f62', sh(low[0], low[1] + 0.02 * r, mix(low[0], high[0], 0.7), mix(low[1], high[1], 0.7), '#ffb35c', 0.9), sh(high[0], high[1], mix(high[0], low[0], 0.45), mix(high[1], low[1], 0.45), '#8fd8f4', 0.7));
  }
}

function wing(ctx, to, side, { flex, k, glow, own: [colour, light] }) {
  const [rootFront, tipFront, tipBack, rootBack] = [[6.6, -1.5, 2.2 * side], [-4.4, -0.1 + flex, 19.6 * side], [-6.6, -0.1 + flex, 19.6 * side], [-4.4, -1.6, 2.2 * side]];
  const [a, b, c, d] = [rootFront, tipFront, tipBack, rootBack].map(to);
  if (a[3] < 0.8) return;
  const soft = side > 0 ? '#9fe4ff' : '#ffc2a6';
  // the flaps hang down behind it
  const along = (share, more) => rootBack.map((value, i) => mix(value, tipBack[i], share) + (i === 1 ? more : 0));
  const flap = [along(0.03, 0), along(0.62, 0), along(0.62, -0.62), along(0.03, -0.85)].map(to);
  form(ctx, flap, '#3f469f', sh(flap[2][0], flap[2][1], flap[1][0], flap[1][1], '#141a58', 0.7), sh(flap[3][0], flap[3][1] + 8, flap[0][0], flap[0][1], colour, 0.45 * light));
  form(ctx, slab(to, [[...rootFront, 0.9], [...tipFront, 0.2], [...tipBack, 0.16], [...rootBack, 0.5]]), '#6f77d4',
    sh(a[0], a[1], mix(a[0], b[0], 0.75), mix(a[1], b[1], 0.75), '#20267a', 0.9),
    sh(b[0], b[1], mix(b[0], a[0], 0.55), mix(b[1], a[1], 0.55), soft, 0.5 * light),
    sh(mix(c[0], d[0], 0.5), mix(c[1], d[1], 0.5) + 5, mix(a[0], b[0], 0.5), mix(a[1], b[1], 0.5), soft, (0.2 + 0.3 * glow) * light));
  form(ctx, limb([a, [mix(a[0], b[0], 0.5), mix(a[1], b[1], 0.5)], b], [0.3 * k, 0.19 * k, 0.08 * k], 24), '#dfe0ff', sh(a[0], a[1], mix(a[0], b[0], 0.5), mix(a[1], b[1], 0.5), '#8f96e6', 0.8));
  form(ctx, slab(to, [[-4.6, -0.1 + flex, 19.5 * side, 0.2], [-6.6, -0.1 + flex, 19.5 * side, 0.16], [-7.9, 2 + flex, 20.4 * side, 0.1], [-7.1, 2 + flex, 20.4 * side, 0.1]]), '#dfe1ff');
}

function engine(ctx, to, side, { t, glow, own: [colour, light] }) {
  const middle = [ENGINE.up, ENGINE.right * side];
  const screen = side > 0 ? -1 : 1;
  const [x, y, k, deep] = to([8.4, ...middle]);
  if (deep < 1.6) return;
  form(ctx, slab(to, [[8, -1.5, middle[1], 0.5], [4, -1.2, middle[1] - 0.28, 0.4], [4, -1.2, middle[1] + 0.28, 0.4], [6.6, -2.2, middle[1], 0.6]]), '#4b52b4');
  const r = 1.7 * k;
  form(ctx, hull(ringsOf(to, NACELLE.map(([a, radius]) => [a, radius, middle[0]]), middle[1])), '#a3a9ee',
    sh(x, y - 1.1 * r, x, y + 0.1 * r, '#333a9e', 0.95), orb(x, y + 1.15 * r, Math.min(900, 1.2 * r), '#fff0d2', 0.35 + 0.45 * glow), orb(x + screen * 1.05 * r, y + 0.3 * r, Math.min(900, 0.95 * r), colour, 0.8 * light));
  const c = to([9.2, ...middle]);
  if (c[3] < 1.6) return;
  const [ax, ay] = [to([9.2, middle[0], middle[1] - 1.45]), to([9.2, middle[0] - 1.45, middle[1]])];
  turbineInto(ctx, c, [ax[0] - c[0], ax[1] - c[1]], [ay[0] - c[0], ay[1] - c[1]], { turn: t * 7, blur: 0.65, lit: 0.55 });
}

/** The seams on its belly, once it is a ceiling above us */
export function bellyMarks(ctx, see, where, a) {
  if (a <= 0) return;
  const to = (point) => see(where.put(point));
  const under = (ahead, degrees) => { const q = ((-90 + degrees) * Math.PI) / 180; return to([ahead, 3 * Math.sin(q) - 0.01, 3 * Math.cos(q)]); };
  const seams = [];
  for (const ahead of [12, 9, 3, 0, -3, -6]) {
    const one = Array.from({ length: 15 }, (_, i) => under(ahead, -63 + 9 * i));
    if (one.some((point) => point[3] < 0.7)) continue;
    const wide = Math.min(5, 0.03 * one[7][2]) * lin(0.7, 1.6, one[7][3]);
    if (wide > 0.2) seams.push(limb(one.map(([x, y]) => [x, y]), [wide / 2, wide / 2], 30));
  }
  form(ctx, (c) => seams.forEach((points) => trace(c, points)), rgba('#454bb0', 0.55 * a));
}
