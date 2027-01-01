// The last picture of the film: in the bright door two people fold a towel, you and your mother. Only soft shadows, all in cm of the hall floor they stand on.
import { blob, flatLook, form, lin, limb, mix, orb, personS, s2, scaled, sh, spline } from '../../../../bausatz/index.mjs';
import { joint } from '../../../../bausatz/person-parts.mjs';
import { pat } from './hands.mjs';
import { onItsPage } from './s2b_parts.mjs';

const DARK = '#3d2352';
const CLOTH = { base: '#f6e3b4', lit: '#fffbe6', dark: '#b98d62', stripe: '#4a5aa8' };
/** Seconds before the first pat touches: her and your end are held, [from, to] of each fold, and the towel is laid on her arm */
const STEPS = { half: [-10.1, -8.3], over: [-6.8, -4.9], back: [-4.75, -4.0], quarter: [-3.1, -1.7], lay: [-1.35, -0.6] };
/** How big the towel is and how high they hold it */
const SPREAD = { wide: 50, high: 60, top: -121 };
const MUM = { x: -42, h: 160 };
const YOU = { x: 43, h: 176 };
const between = (p, q, u) => [mix(p[0], q[0], u), mix(p[1], q[1], u)];

/** One layer of cloth: a soft four-sided piece whose edges hang. corners = top left, top right, bottom right, bottom left */
function layer(c, [a, b, d, e], { sag = 2, tone = 0, stripes = [0.8, 0.86, 0.9] } = {}) {
  const edge = (p, q, hang) => spline([p, [mix(p[0], q[0], 0.5), mix(p[1], q[1], 0.5) + hang], q], 10);
  const low = (share) => edge(between(a, e, share), between(b, d, share), sag * (0.6 + 0.5 * share));
  form(c, [...low(0), ...low(1).reverse()], CLOTH.base, sh(a[0], a[1] - 4, a[0] + 2, mix(a[1], e[1], 0.7), CLOTH.lit, 0.9), sh(e[0], e[1] + 6, e[0], mix(a[1], e[1], 0.45), CLOTH.dark, 0.55 + 0.35 * tone));
  for (let i = 0; i + 1 < stripes.length; i += 2) form(c, [...low(stripes[i]), ...low(stripes[i + 1]).reverse()], CLOTH.stripe);
}
/** Arm from the shoulder to the hand, a mitten at its end. reach = cm of the two bones, bend = where the elbow goes */
function arm(c, shoulder, at, h, bend) {
  const long = 0.172 * h;
  const elbow = joint(shoulder, at, long, long, bend);
  form(c, limb([shoulder, elbow, at], [0.042 * h, 0.031 * h, 0.02 * h], 24), DARK);
  const way = Math.atan2(at[1] - elbow[1], at[0] - elbow[0]);
  form(c, (q) => q.ellipse(at[0] + 1.6 * Math.cos(way), at[1] + 1.6 * Math.sin(way), 4.6, 3.1, way, 0, 7), DARK);
}
/** What falls on them from the lamp over their heads, at = where it hangs */
function lampFalls(c, [x, y]) {
  c.globalCompositeOperation = 'source-atop';
  form(c, (q) => q.rect(-150, -260, 300, 300), null, orb(x, y, 95, '#f0b45a', 0.95), orb(x, y, 190, '#b9704a', 0.55));
}
/**
 * sec = seconds since the first of the two pats touches (the second one 0.58 later), before that they fold: once in half, over to her, and in half again · lamp = [x, y] of the lamp over them, cm
 */
export function foldTogether(ctx, t, sec, { lamp }) {
  const step = ([from, to]) => s2(lin(from, to, sec));
  const [half, over, back, quarter, lay] = ['half', 'over', 'back', 'quarter', 'lay'].map((name) => step(STEPS[name]));
  const { high: up, dent } = pat(sec + 0.22);
  const high = sec > 0.58 ? 0 : up; // after the second pat your hand stays there
  const { wide, high: tall, top } = SPREAD;
  const sway = 0.5 * Math.sin(1.3 * t);
  const pull = 1.2 * Math.sin(Math.PI * half) + 1.2 * Math.sin(Math.PI * quarter); // each time they lift, they also pull it straight
  const you = YOU.x - 15 * over + 13 * back - 6 * lay; // you go to her and back again
  // your end: first on your side, then over hers, then you take the fold
  const left = -wide / 2 - pull;
  const gone = Math.sin(Math.PI * over);
  const end = mix(wide / 2 + pull, left + 3, over);
  const fold = mix(wide / 2 + pull, 0, over); // the right edge of what hangs there
  const lift = -9 * gone;
  const y = mix(top, -104, lay) + sway * 0.4 + 1.2 * Math.max(0, dent) * lay;
  const h1 = mix(tall, tall / 2, half); // the lower half comes up in front of the upper one
  const h2 = mix(h1, tall / 4, quarter);
  const edges = [y + mix(tall, 2, half), y + mix(h1, 2, quarter)]; // the lower edge on its way up, in the first and in the last fold
  const low = y + h2;
  // hers and yours: the upper hand holds the top corner, the other one brings the lower edge up
  const down = s2(lin(STEPS.back[1], STEPS.quarter[0] - 0.1, sec)); // their lower hands go for the edge once more
  const lifts = mix(mix(mix(tall, 2, half), tall / 2, down), 2, quarter);
  const hers = { high: [left + 1, y + 1], low: [left + 2, y + Math.max(3, lifts) - 2] };
  const rests = [you - 16, -84];
  const hold = between([end - 1, y + lift + 1], [fold - 1, y + 1], back);
  const holdLow = between([end - 2, y + lift + Math.max(4, h1) - 2], [fold - 2, y + Math.max(3, lifts) - 2], back);
  const patting = [-9, y - 4 - 17 * high];
  const free = s2(lin(STEPS.lay[0] - 0.1, STEPS.lay[1], sec));
  const yours = { high: between(hold, patting, free), low: between(holdLow, rests, free) };
  const under = { high: between(hers.high, [left + 14, y + tall / 4 + 1.5], lay), low: between(hers.low, [left + 22, y + tall / 4 + 2], lay) }; // at last it lies on her two hands

  const body = (c, { x, h }, flip, more) => personS(c, x, 0, h, { t: t + (flip ? 1.1 : 0), look: flatLook(DARK), arms: 'none', flip, hair: flip ? 'short' : 'bun', nod: -0.35 - 0.15 * lay, ...more });
  const shoulder = ({ h }, x, side) => [x + side * 0.02 * h, -0.752 * h];
  onItsPage(ctx, (c) => { // behind the towel: the two bodies and the arms on the far side
    body(c, MUM, false, { bow: 0.05 + 0.05 * lay });
    const bow = 0.05 + 0.1 * gone + 0.06 * lay;
    const walking = over > 0 && over < 1 ? over : back;
    body(c, { ...YOU, x: you }, true, { bow, ph: 0.5 * walking, amp: 0.45 * Math.sin(Math.PI * walking) });
    form(c, (q) => blob(q, [[MUM.x - 10, -84], [MUM.x + 9, -84], [MUM.x + 13, -48], [MUM.x + 14, -29, 1], [MUM.x - 2, -26.5], [MUM.x - 19, -29, 1], [MUM.x - 18, -48]]), DARK); // her skirt
    arm(c, shoulder(MUM, MUM.x, 1), under.high, MUM.h, -1);
    arm(c, shoulder(YOU, you, -1), yours.low, YOU.h, 1);
    lampFalls(c, lamp);
  });
  // the towel. A layer that has been folded up lies in front
  onItsPage(ctx, (c) => {
    const loose = 2.4 + 5 * gone;
    layer(c, [[left, y], [fold, y + 0.5 * lift], [fold, low + 0.5 * lift], [left, low]], { sag: loose });
    if (half > 0) layer(c, [[left + 0.5, Math.min(edges[0], low)], [fold - 0.5, Math.min(edges[0], low) + 0.5 * lift], [fold, low + 0.5 * lift], [left, low]], { sag: loose, tone: 1, stripes: [0.14, 0.2] });
    if (over > 0) layer(c, [[Math.min(end, fold), y + lift * 0.9 + 1], [fold, y + 0.5 * lift], [fold, low + 0.5 * lift], [Math.min(end, fold), low + lift * 0.9 + 1]], { sag: loose, tone: 1, stripes: [0.14, 0.2] });
    if (quarter > 0) layer(c, [[left - 0.6, Math.min(edges[1], low)], [fold + 0.6, Math.min(edges[1], low)], [fold + 0.6, low + 0.6], [left - 0.6, low + 0.6]], { sag: 1.4 + 2 * Math.max(0, dent), tone: 1, stripes: [0.3, 0.44, 0.52, 0.58] });
  });
  onItsPage(ctx, (c) => { // before it: the arms on our side
    arm(c, shoulder(MUM, MUM.x, 1), under.low, MUM.h, -1);
    arm(c, shoulder(YOU, you, -1), yours.high, YOU.h, 1);
    lampFalls(c, lamp);
  });
}
/** Their shadows on the floor, they fall towards us */
export function theirShade(ctx) {
  for (const { x } of [MUM, YOU]) form(ctx, (c) => c.ellipse(x, 1, 25, 3.4, 0, 0, 7), null, orb(x, 1, 25, '#3a1f2e', 0.8));
}
/** Where they stand in the door: cm -> px of the picture. foot = [x, y] between them on the floor, k = px per cm */
export const inTheDoor = (ctx, { foot, k }, draw) => scaled(ctx, ...foot, k, draw);
