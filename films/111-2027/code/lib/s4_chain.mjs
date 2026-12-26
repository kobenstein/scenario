// 4.28 and 4.29 · The camera flies along the planes that wait, and one after the other they become the links of a chain across the sky. It runs fast, until the golden link comes: YOU. Behind you they all push up against each other. From the right a pair of pincers comes. Snap, you fall, and the chain runs on without a gap.
// Same world as the taxiway (s4_crossing.mjs, metres): link i hangs where plane i stood. The links themselves: s4_links.mjs.
import { blob, circlePts, clamp, form, glide, H, halo, lin, mix, orb, orbIn, P, prng, ring, s2, sh, spring, W } from '../../../../bausatz/index.mjs';
import { eye } from './eye.mjs';
import { turbine } from './machine.mjs';
import { timesOf } from './passage.mjs';
import { turned } from './s1_teile.mjs';
import { farPlane, SUN_AT, wayAt } from './s4_crossing.mjs';
import { chain, chainShadow, goldLink, hang, openingLink, PITCH } from './s4_links.mjs';
import { andDown, riseCamera, risePlan } from './s4_rise.mjs';
import { snapshot } from './s4_tiles.mjs';

const [FIRST, GOLD, LAST] = [4, 8, 20]; // the planes 0 to 3 stay planes, they are out of the picture by then. The last plane of the queue is you
const PLACE = { at: [-184, 14, 157], cy: 800, f: 830 }; // where the camera hangs in the end
const HANG = 30; // metres above the ground
const SHADOW = [-0.4, -0.75]; // where the shadow falls, for every metre of height

export function chainPlan(s) {
  const start = s.r('4.28');
  const snap = s.w('plan') - 0.05;
  return { fly: start - 0.41, there: start + 0.56, turn: start - 0.22, run: start + 0.42, slow: s.w('slow') + 0.2, pincers: s.w('why') - 0.12, round: s.w('out of the chain') + 0.25, snap, rise: risePlan(timesOf(s, '4.25', '4.28')) };
}
export function chainCamera(t, p) {
  const from = riseCamera(t, p.rise);
  const [high, x, z, cy] = glide(t, [
    [p.fly, [Math.log(from.at[1]), from.at[0], from.at[2], from.cy]],
    [p.fly + 0.27, [Math.log(2.7), -4.4, -4.6, 792]], // first up and back, so that you and the ducks stay below
    [p.there, [Math.log(PLACE.at[1]), PLACE.at[0], PLACE.at[2], PLACE.cy]],
  ]);
  return Object.assign(eye({ at: [x, Math.exp(high), z], f: PLACE.f, cy, near: 0.05 }), { cy });
}

/** From 0 to 1: plane i (or a new link) becomes a link of the chain */
const becomes = (t, p, i) => lin(0, 0.36, t - p.turn - 0.062 * (i - FIRST));
/** Everything about the way of the chain at the moment t */
function chainAt(t, p) {
  const pulled = turned(t, [[p.run, 0], [p.run + 0.22, 118], [p.slow - 0.02, 118], [p.slow + 0.3, 7], [p.snap, 7], [p.snap + 0.3, 105]]);
  const closing = spring(t - p.snap - 0.03, 2.6, 13); // the hole that you leave
  const links = [];
  for (let i = LAST; i >= FIRST; i--) {
    const behind = i - GOLD;
    // behind the golden link they push up against each other, one after the other, and after the snap they are pulled apart again
    const wave = t < p.snap ? spring(t - p.slow - 0.06 * behind, 3.1, 9) : 1 - s2(lin(0.02 * behind, 0.16 + 0.02 * behind, t - p.snap));
    const jam = behind > 0 ? wave : 0;
    let m = 20 + PITCH * i - pulled - (behind > 0 ? jam * (5.5 * behind - 3.5) : 0);
    if (i > GOLD) m -= PITCH * closing;
    const q = becomes(t, p, i);
    const taut = 0.9 * ring(t - p.run - 0.04 * (i - FIRST), 4.6, 6) + (i < GOLD && t > p.slow && t < p.snap ? 0.12 * Math.sin(61 * t + i) : 0); // pulled tight it trembles
    const tilt = (i % 2 ? 1 : -1) * 0.055 * jam * Math.min(1, behind / 2) + 0.05 * ring(t - p.slow - 0.06 * behind, 4, 7) * (behind > 0) + 0.02 * Math.sin(2.1 * t + i) * (i === GOLD);
    const high = mix(5.5, HANG, s2(lin(0.25, 1.3, (t - p.turn - 0.062 * (i - FIRST)) / 0.36))) + taut + (i % 2 ? 1.6 : -1.6) * jam;
    // when you are gone, two lying links would meet: the whole part behind you turns round by a quarter
    const twist = i > GOLD ? lin(p.snap + 0.02, p.snap + 0.17, t) : 0;
    const lyingFirst = i % 2 === 1;
    links.push({ i, m, q, high, tilt, gold: i === GOLD, lying: twist < 0.5 ? lyingFirst : !lyingFirst, flat: twist > 0 && twist < 1 && (twist < 0.5) !== lyingFirst ? mix(0.45, 1, Math.abs(2 * twist - 1)) : 1 });
  }
  return { links, spin: turned(t, [[p.turn, 0], [p.run + 0.2, 13], [p.slow, 13], [p.slow + 0.5, 0.7], [p.snap, 0.7], [p.snap + 0.35, 15]]), speed: clamp((t < p.slow + 0.2 || t > p.snap ? 1 : 0.15)) };
}

/** The pincers in their own px, the bolt at (0, 0), closed towards the left. open = how far each jaw is turned up, in radians */
const JAW = {
  outer: [[-468, 0, 1], [-476, -34], [-430, -128], [-330, -205], [-190, -222], [-70, -170], [10, -96], [96, -40], [330, 30], [1000, 196, 1], [1000, 318, 1], [330, 150], [90, 84], [-40, 74], [-100, 20], [-168, -66], [-262, -112], [-352, -96], [-420, -44]],
  edge: [[-468, 0, 1], [-420, -44], [-352, -96], [-262, -112], [-190, -84, 1], [-256, -128], [-340, -122], [-420, -74], [-470, -12, 1]],
};
function jaw(ctx, side, open) {
  ctx.save();
  ctx.scale(1, side);
  ctx.rotate(open);
  const upper = side > 0;
  form(ctx, (c) => blob(c, JAW.outer), '#2b2a80',
    sh(20, 60, 0, -170, '#100d40', 1),
    upper ? sh(-250, -330, -130, -66, '#8a96f4', 1, 1.5) : sh(-250, -300, -170, -120, '#8f7fe0', 0.9, 1.5), // every light begins outside of the shape: no line where it ends. The lower jaw stays dark, so it stands clear of the warm ground
    sh(900, 420, 860, 190, upper ? '#a0668a' : '#4a52b8', 1));
  form(ctx, (c) => blob(c, JAW.edge), '#b9c6fa', upper ? sh(-300, -140, -400, -60, '#666ed0', 1) : sh(-468, 0, -330, -100, '#ffe0ba', 1));
  ctx.restore();
}
function pincers(ctx, t, p) {
  const come = glide(t, [[p.pincers, 1], [p.round - 0.35, 0.12], [p.round + 0.1, 0]]);
  if (come >= 1) return;
  const gone = s2(lin(p.snap + 0.24, p.snap + 1.15, t));
  const bite = lin(p.snap - 0.075, p.snap, t) ** 2;
  const open = mix(glide(t, [[p.pincers, 0.2], [p.pincers + 0.7, 0.24], [p.round - 0.1, 0.62], [p.round + 0.25, 0.56], [p.snap - 0.075, 0.43]]), 0, bite) + 0.36 * s2(lin(p.snap + 0.16, p.snap + 0.5, t));
  const shock = 9 * ring(t - p.snap, 9, 9);
  const hum = 1.6 * Math.sin(23 * t) * lin(p.round, p.snap - 0.1, t);
  const [x, y] = [1826 + 900 * come + 1050 * gone ** 1.4 + shock, 604 + 120 * come + 160 * gone + 0.5 * shock + hum];
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.06 + 0.05 * come);
  ctx.scale(1.16, 1.16);
  jaw(ctx, -1, open);
  jaw(ctx, 1, open);
  form(ctx, circlePts(0, 0, 66, 48), '#3b3a9c', orb(-20, -26, 74, '#a9b4ff', 0.9), orbIn(0, 0, 68, '#120e42', 0.8));
  form(ctx, circlePts(0, 0, 30, 6), '#18134e', sh(24, 24, -8, -8, '#ff9c66', 0.6));
  ctx.restore();
}
/** Golden splinters where the pincers bit */
const SPLINTERS = (() => { const random = prng(4290); return Array.from({ length: 9 }, () => ({ angle: -2.4 + 3.6 * random(), fast: 420 + 620 * random(), size: 9 + 15 * random(), turn: 14 * (random() - 0.5) })); })();
function splinters(ctx, x, y, own) {
  if (own <= 0 || own > 0.75) return;
  for (const { angle, fast, size, turn } of SPLINTERS) {
    const [px, py] = [x + Math.cos(angle) * fast * own, y + Math.sin(angle) * fast * own + 900 * own * own];
    const r = size * (1 - s2(lin(0.4, 0.75, own)));
    form(ctx, [[px + r * Math.cos(turn * own), py + r * Math.sin(turn * own)], [px + 0.5 * r * Math.cos(turn * own + 2.2), py + 0.5 * r * Math.sin(turn * own + 2.2)], [px + 0.6 * r * Math.cos(turn * own + 4), py + 0.6 * r * Math.sin(turn * own + 4)]], P.g1);
  }
}

/** Where the golden link hangs and how it falls after the bite: first its cut end drops, then it lets go on the left too. Same values as a link of the chain */
export function goldAt(t, p) {
  const link = chainAt(Math.min(t, p.snap), p).links.find(({ gold }) => gold);
  const own = Math.max(0, t - p.snap);
  const loose = Math.max(0, own - 0.1);
  return { ...link, tilt: link.tilt - 0.42 * s2(own / 0.4) - 0.9 * loose, high: link.high - 6 * s2(own / 0.2) - 95 * loose * loose, m: link.m - 7 * own };
}
/** The whole picture. gold(ctx, see) draws the golden link while it falls, somebody else may do it at the same place among the other things */
export function chainPicture(ctx, t, p, { gold = (c, see) => hang(c, see, goldLink(true), goldAt(t, p), wayAt) } = {}) {
  const see = chainCamera(t, p);
  const { links: whole, spin, speed } = chainAt(t, p);
  const sunX = W / 2 + SUN_AT * see.f;
  const loose = t - p.snap > 0.1; // until then it still hangs on the link to its left
  const links = whole.map((link) => (link.gold && t > p.snap ? { ...goldAt(t, p), cut: true } : link)).filter((link) => !(loose && link.gold));
  const drawChain = (c) => {
    const all = links.filter((link) => link.q > 0);
    for (const { i } of all) if (i <= 8 && becomes(t, p, i) < 0.62) farPlane(c, see, t, p.rise.next, i, s2(lin(0.25, 0.62, becomes(t, p, i))));
    for (const link of all) if (link.q < 1) openingLink(c, see, link, wayAt, link.q, { gold: link.gold, lying: link.lying, fresh: link.i > 8 });
    const done = all.filter((link) => { const [x, z] = wayAt(link.m - 36); return link.q >= 1 && see([x, 0, z])[3] > 6; }); // its right end is still in front of the lens
    chain(c, see, done.map((link) => ({ ...link, disc: link.gold ? null : (q, x, y, r) => turbine(q, x, y, r, { turn: spin + link.i, blur: mix(0.08, 0.3, speed), squash: 0.92, glow: 0.35 }) })), wayAt);
  };
  const trees = 1 - s2(lin(p.fly + 0.1, p.there - 0.2, t)); // from this height they would only be dots on the ground
  andDown(ctx, see, t, p.rise, t < p.there ? { keep: (i) => i < FIRST || becomes(t, p, i) <= 0, instead: drawChain, trees } : { gone: true, trees });
  if (t < p.there) return;
  // the sky above goes dark, the light stays at the horizon
  const dark = s2(lin(p.there, p.there + 0.8, t));
  form(ctx, (c) => c.rect(-60, -60, W + 120, H + 120), null, (c) => { c.globalCompositeOperation = 'multiply'; sh(0, -40, 0, 760, '#3f3c9a', 0.75 * dark)(c); });
  // 9 m in front of the lens the ground ends for a shadow: on the way there it fades, so that none of them goes out in one frame
  const seenOf = (link) => { const [x, z] = wayAt(link.m - 36); return s2(lin(9, 24, see([x, 0, z + SHADOW[1] * (HANG + 20)])[3])); };
  const shade = snapshot('shadow of the chain', (c) => {
    for (const link of links) {
      const seen = seenOf(link);
      if (seen <= 0) continue;
      const one = seen < 1 ? snapshot(`shadow of link ${link.i}`, (q) => chainShadow(q, see, [link], wayAt, SHADOW)) : null;
      if (!one) chainShadow(c, see, [link], wayAt, SHADOW);
      else { c.save(); c.globalAlpha *= seen; c.drawImage(one, 0, 0, W, H); c.restore(); }
    }
  });
  ctx.save();
  ctx.globalAlpha *= 0.55 * dark;
  ctx.drawImage(shade, 0, 0, W, H);
  ctx.restore();
  const page = snapshot('the chain', (c) => {
    drawChain(c);
    c.globalCompositeOperation = 'source-atop';
    form(c, (q) => q.rect(0, 0, W, H), null, sh(-300, 0, 900, 0, '#8b5a9e', 0.62 * dark), orb(sunX, see.cy - 30, 640, '#ff8f55', 0.4 * dark)); // far away it stands in the warm air
    c.globalCompositeOperation = 'source-over';
  });
  ctx.drawImage(page, 0, 0, W, H);
  if (loose) gold(ctx, see);
  pincers(ctx, t, p);
  const [x, z] = wayAt(goldAt(p.snap, p).m - 27);
  const [sx, sy] = see([x, HANG, z]);
  halo(ctx, sx, sy, 360, P.g1, 0.8 * Math.sin(Math.PI * clamp(lin(p.snap - 0.03, p.snap + 0.3, t)) ** 0.6), { grain: 0.4 });
  splinters(ctx, sx, sy, t - p.snap);
}
export function chainOfPlanes(ctx, t, s) {
  chainPicture(ctx, t, chainPlan(s));
}
