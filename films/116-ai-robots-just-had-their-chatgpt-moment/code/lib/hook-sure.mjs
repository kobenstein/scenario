// H.10: he sweeps the popcorn off the table and folds the card ROBOT flat.
import { art, circlePts, clamp, even, form, H, halo, lin, limb, mix, orb, P, personS, plate, prng, rgba, s2, sh, spline, trace, type, W, xi } from '../../../../bausatz/index.mjs';
import { settled } from './hook-parts.mjs';
import { popcorn } from './hook-wave.mjs';
import { card, CAST, elbow, handS, matter, oval, palmOf, part, plank, popped, put, towards } from './signs.mjs';

const EDGE = 604; // the far edge of the table
export const CARD = [606, 838, 480];
const SHOULDER = [1432, 532];
const CLOTH = matter('#7a6bb8', '#e6cdd8', '#2a2468', '#ffffff');
const COAT = matter('#1a2566', '#ffd98a', '#0a0f36', '#ffe6b0');
const HIS = palmOf('#d9a67e', '#ffe6c4', '#7a4a48', COAT);
export const lampAt = (t) => [890 + 16 * Math.sin(t * 1.3), 84];

/** A dining room at night: wooden panels, empty chairs, one lamp that sways a little */
function room(ctx, t) {
  const lamp = lampAt(t);
  ctx.drawImage(art('sure room', W + 180, 800, (c) => {
    c.translate(90, 90);
    c.drawImage(plate(W + 180, 800, (x, y) => clamp(1.02 - Math.hypot((x - 980) / 900, (y - 330) / 600)), [[0, '#070a26'], [0.4, '#111a55'], [0.72, '#3b2f6e'], [1, '#a0605c']], { grain: 0.22 }), -90, -90);
    const wood = matter('#2b2560', '#b56a5c', '#0e0f38', '#ffb978');
    for (let x = -60; x < 1980; x += 252) part(c, plank(x, 330, 214, 330, 4), wood, [890, 200], { s: 0.55, edge: 0.03 });
    part(c, plank(-90, 296, 2100, 18, 2), wood, [890, 100], { edge: 0.2 });
    for (const x of [74, 420, 766]) { // empty chairs on the far side
      for (const dx of [0, 178]) part(c, plank(x + dx, 410, 22, 260, 10), wood, [890, 100], { edge: 0.2 });
      for (const y of [428, 494, 560]) part(c, plank(x + 10, y, 180, 30, 8), wood, [890, 100], { edge: 0.12 });
    }
  }), -90, -90);
  form(ctx, [[888, -80], [892, -80], [lamp[0] + 2, 12], [lamp[0] - 2, 12]], '#060922');
  halo(ctx, lamp[0], 90, 360, P.g1, 0.85, { flat: 0.8, grain: 0.3 });
  part(ctx, even([[lamp[0] - 30, 0, 1], [lamp[0] + 30, 0, 1], [lamp[0] + 158, 82, 1], [lamp[0] - 158, 82, 1]], 50), matter('#7a4a5c', '#ffcf94', '#2a1a4c', '#ffe9bd'), [lamp[0], 300]);
}
function cloth(ctx, t) {
  const [x] = lampAt(t);
  ctx.drawImage(art('sure cloth', W + 180, 600, (c) => {
    c.translate(90, 40 - EDGE);
    form(c, plank(-90, EDGE, 2100, 600), CLOTH.ground, sh(1180, 700, 1980, 1000, CLOTH.dark, 0), sh(1990, 900, 1200, 760, CLOTH.dark, 1), sh(-80, 960, 380, 760, CLOTH.dark, 1), sh(960, 1130, 960, 860, CLOTH.dark, 0.85));
    for (const [x0, x1] of [[-140, 330], [2060, 1590]]) form(c, even([[x0, 1140, 1], [mix(x0, x1, 0.5), 860], [x1, EDGE + 4, 1], [mix(x0, x1, 0.5) + 14, 868], [x0 + 34, 1140, 1]], 60), rgba(CLOTH.dark, 0.6));
  }), -90, EDGE - 40);
  ctx.save(); // the pool of light lies on the table: a circle seen from the side
  ctx.beginPath();
  ctx.rect(-90, EDGE, 2100, 600);
  ctx.clip();
  ctx.translate(x - 130, 800);
  ctx.scale(1, 0.4);
  form(ctx, circlePts(0, 0, 900, 60), null, orb(0, 0, 880, CLOTH.lit, 1, 0.95));
  ctx.restore();
  form(ctx, plank(-90, EDGE - 4, 2100, 7), '#f6dfd6');
}
const sweep = (s) => [s.a + 0.14, s.a + 0.92]; // his forearm goes over the table
/** Where his wrist is, which way the fingers point, how far the arm has turned over the table (radians) */
function reach(t, s) {
  const [from, to] = sweep(s);
  const turn = mix(-0.75, Math.PI - 0.13, s2(lin(from, to, t)));
  const out = turn < 0.6 ? mix(620, 440, s2(lin(-0.75, 0.6, turn))) : mix(440, 600, s2(lin(0.6, 1.6, turn)) * Math.sin(turn));
  const wiping = [SHOULDER[0] + Math.cos(turn) * out, SHOULDER[1] + 40 + Math.sin(turn) * out * 0.62];
  const [that, never, come] = [s.w('that'), s.w('never'), s.w('come')];
  const rest = s2(lin(to + 0.12, to + 0.75, t));
  const over = s2(lin(that - 0.35, never - 0.24, t));
  const down = xi(lin(never - 0.13, never + 0.03, t));
  const again = Math.sin(Math.PI * lin(come - 0.1, come + 0.2, t));
  const drum = t > to + 0.8 && t < that - 0.3 ? Math.max(0, Math.sin((t - to) * 11)) : 0;
  const lying = [1244, 776];
  const high = [CARD[0] + 392, CARD[1] - CARD[2] * 0.56 - 78];
  const low = [CARD[0] + 392, CARD[1] - 108 - 22 * again];
  let spot = [mix(wiping[0], lying[0], rest), mix(wiping[1], lying[1], rest) - 150 * Math.sin(Math.PI * rest)];
  spot = [mix(spot[0], high[0], over), mix(spot[1], high[1], over) - 40 * Math.sin(Math.PI * over)];
  spot = [spot[0], mix(spot[1], low[1], down)];
  return { spot, turn, drum, angle: mix(mix(turn - Math.PI, 0, rest), 0.05 * (1 - down), over), down, over };
}
/** The man at the end of the table, large, seen from the side. Draws him behind the cloth */
function man(ctx, t, s) {
  const [from, to] = sweep(s);
  const push = Math.sin(Math.PI * lin(from - 0.1, to + 0.5, t));
  const press = s2(lin(s.w('that'), s.w('never') + 0.04, t));
  personS(ctx, 1662 + 10 * push, 2060 + 3 * Math.sin(t * 1.5) + 16 * press, 1900, { ...CAST.wozniak, t, flip: true, arms: 'none', lean: 2.3 + 1.5 * push + 1.3 * press, nod: -0.25 - 0.35 * press, l: 1, r: 0.15 });
}
export function arm(ctx, t, s) {
  const { spot, angle, drum, down } = reach(t, s);
  const lamp = lampAt(t);
  const [from, to] = sweep(s);
  const push = Math.sin(Math.PI * lin(from - 0.1, to + 0.5, t));
  const shoulder = [SHOULDER[0] - 24 * push, SHOULDER[1] + 10 * down];
  const joint = elbow(shoulder, spot, 320, 320, 1);
  // its shadow on the cloth
  const near = lin(EDGE - 200, EDGE + 60, spot[1]);
  if (near > 0) form(ctx, limb(spline([[joint[0] - 60, joint[1] + 56], [spot[0] - 30, Math.max(spot[1] + 60, EDGE + 60)], [spot[0] - 330 * Math.cos(angle), Math.max(spot[1] + 60 - 330 * Math.sin(angle), EDGE + 40)]], 20), [52, 44, 18], 50), null, sh(joint[0], joint[1], spot[0] - 380, spot[1] + 80, '#2b2470', 0.6 * near, 1.4));
  // the sleeve ends in a straight cuff, wherever the wrist bends
  const way = Math.atan2(spot[1] - joint[1], spot[0] - joint[0]);
  ctx.save();
  ctx.beginPath();
  trace(ctx, put(plank(-1200, -700, 1210, 1400), spot, way));
  ctx.clip();
  part(ctx, limb(spline([shoulder, joint, towards(spot, way, 60)], 30), [82, 68, 56], 90), COAT, lamp, { edge: 0.06, wrap: 0.44 });
  ctx.restore();
  form(ctx, oval(towards(spot, way, 9), 13, 57, way), COAT.dark);
  const tap = (i) => -0.34 * Math.max(0, Math.sin(drum * 9 - i * 0.8)) * lin(0, 0.05, drum);
  handS(ctx, ...spot, 1.62, { who: HIS, pose: { f: [0, 0, 0], fan: 0, th: [0.3, -0.1], each: Object.fromEntries([0, 1, 2, 3].map((i) => [i, [0.02 + tap(i), 0.06 - tap(i) * 0.8, 0.05]])) }, angle, flip: true, lamp, arm: 0 });
}
/** The shadow of the card on the cloth, flap 0..1 = how flat it is folded */
export function cardShade(ctx, t, flap, a = 1) {
  if (a <= 0) return;
  const [x, y, w] = CARD;
  const high = w * 0.56 * (1 - flap);
  const fall = high * 0.5;
  const aside = ((x - lampAt(t)[0]) / 700) * high * 0.9;
  form(ctx, [[x - w / 2, y + 2], [x + w / 2, y + 2], [x + w * 0.52 + aside, y + fall + 10], [x - w * 0.52 + aside, y + fall + 10]], null, sh(x, y - 10, x + aside * 0.7, y + fall + 26, '#2b2470', 0.8 * a, 1.4));
}
/** ROBOT: it stands up as soon as the table is clean, and he folds it flat */
function robotCard(ctx, t, s) {
  const [, to] = sweep(s);
  const up = lin(to - 0.06, to + 0.3, t);
  if (up <= 0) return;
  const { down } = reach(t, s);
  const flap = clamp(1 - s2(up) * (1 + 0.16 * Math.sin(Math.PI * lin(0.4, 1, up)) * (1 - up))) * (1 - down) + 0.68 * down;
  const [x, y, w] = CARD;
  cardShade(ctx, t, flap);
  card(ctx, x, y, w, { text: 'ROBOT', flap, lamp: lampAt(t) });
}
/** popcorn(ctx) = what still lies on the table · folded false = without the card, for the way into the next picture */
export const sure = {
  id: 'H.10',
  draw(ctx, t, s, { popcorn: heap = null, folded = true } = {}) {
    const before = reach(t, s).turn < 0; // his arm is still behind the edge of the table
    room(ctx, t);
    man(ctx, t, s);
    if (before) arm(ctx, t, s);
    cloth(ctx, t);
    heap?.(ctx);
    if (folded) robotCard(ctx, t, s);
    if (!before) arm(ctx, t, s);
    const show = s2(lin(s.w('steve') - 0.3, s.w('steve') + 0.15, t)) * (1 - lin(s.b - 0.6, s.b - 0.3, t));
    if (show <= 0) return;
    type(ctx, 'Steve Wozniak', 110, 208 + 24 * (1 - show), { size: 128, color: P.cream, a: show });
    type(ctx, 'APPLE CO-FOUNDER · 2007', 116, 268 + 24 * (1 - show), { size: 34, font: 'sans', weight: 600, sp: 3, color: P.g2, a: show });
  },
};
const loose = (() => { // the pieces he pushes along: how far out they lie, how far ahead of the arm, size, shape
  const random = prng(1010);
  return Array.from({ length: 46 }, (_, i) => ({ out: 150 + 36 * i + 30 * random(), ahead: 20 + 90 * random() ** 1.4, w: 74 + 66 * random(), seed: i % 12, roll: random() * 6 }));
})();
const crumb = (seed) => art(`sure crumb ${seed}`, 180, 180, (c) => popped(c, 90, 90, 150, { seed, lamp: [90, -600] }));
/** All of the popcorn at rest, kept as one picture */
const lies = (t, s) => art('sure popcorn', W + 180, H + 180, (c) => {
  c.translate(90, 90);
  popcorn.draw(c, t, s, { word: 0 });
});
/** H.09 to H.10: the popcorn lies down flat on his table, and he sweeps it off with his forearm */
const swept = (next) => settled({ k: 'fn', lead: 0.42, dur: 1.42, fn(ctx, u, before, after, t, s) {
  const down = s2(lin(0, 0.44, u));
  const { turn } = reach(t, next.s);
  const top = mix(-60, EDGE, down);
  const flat = mix(1, (H - EDGE) / H, down);
  const flung = lin(0.8, 1, u) ** 1.5; // what is still ahead of his arm slides off the end of the table
  const heap = (c) => {
    c.save();
    c.translate(-1600 * flung, 0);
    // what still lies there: everything ahead of the arm
    const rays = Array.from({ length: 12 }, (_, i) => mix(turn, Math.PI + 0.5, i / 11));
    c.beginPath();
    c.moveTo(...SHOULDER);
    for (const angle of rays) c.lineTo(SHOULDER[0] + Math.cos(angle) * 2600, SHOULDER[1] + 40 + Math.sin(angle) * 1612);
    c.closePath();
    if (turn > 0) c.clip();
    c.beginPath();
    c.rect(-90, top, W + 180, H + 200);
    c.clip();
    c.translate(0, H * (1 - flat));
    c.scale(1, flat);
    if (u < 0.44 || t < s.w('everywhere') + 0.95) popcorn.draw(c, t, s, { word: 1 - lin(0.26, 0.44, u) });
    else c.drawImage(lies(t, s), -90, -90);
    c.restore();
    const come = lin(0, 0.5, turn);
    if (come <= 0) return;
    for (const { out, ahead, w, seed, roll } of loose) {
      const angle = turn + (ahead / (out + 60)) * come;
      const spot = [SHOULDER[0] + Math.cos(angle) * out, SHOULDER[1] + 40 + Math.sin(angle) * out * 0.62];
      if (spot[1] <= EDGE - 14) continue;
      const size = 1.2 * w * (0.6 + spot[1] / 2200);
      c.save();
      c.translate(spot[0] - 1500 * flung, spot[1]);
      c.rotate(roll + turn * 5);
      c.drawImage(crumb(seed), -size / 2, -size / 2, size, size);
      c.restore();
    }
  };
  sure.draw(ctx, t, next.s, { popcorn: heap });
} });

export default [{ ...popcorn, out: swept }, sure];
